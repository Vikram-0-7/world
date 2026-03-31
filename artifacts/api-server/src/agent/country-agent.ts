/**
 * CountryAgent — a proper LLM agent with tool-calling capabilities.
 *
 * The agent uses OpenAI function calling to decide when to invoke specialized
 * tools (getCountryFacts, getFoodInfo, getCulturalTraditions, getLocalPerspective,
 * compareCountries). RAG context is injected into every system prompt.
 *
 * SSE events emitted (via the onEvent callback):
 *   { type: "tool_call", tool: string }        — agent invoked a tool
 *   { type: "rag_context", chunks: number }    — RAG context was retrieved
 *   { type: "tool_result", tool: string }      — tool execution complete
 *   { content: string }                        — streamed text token
 *   { done: true }                             — stream complete
 */

import { openai } from "@workspace/integrations-openai-ai-server";
import type { ChatCompletionMessageParam, ChatCompletionTool } from "openai/resources/chat/completions";
import { getCountryByCode, buildCountrySystemPrompt } from "../data/countries.js";
import { retrieve, formatRagContext } from "./rag.js";

export type AgentEvent =
  | { type: "tool_call"; tool: string }
  | { type: "tool_result"; tool: string }
  | { type: "rag_context"; chunks: number }
  | { content: string }
  | { done: true }
  | { error: string };

// ─── Tool definitions ───────────────────────────────────────────────────────

const TOOLS: ChatCompletionTool[] = [
  {
    type: "function",
    function: {
      name: "getCountryFacts",
      description:
        "Retrieve specific factual information about this country (geography, history, government, economy, population, landmarks).",
      parameters: {
        type: "object",
        properties: {
          topic: {
            type: "string",
            description:
              "The topic to look up, e.g. 'history', 'economy', 'government', 'landmarks', 'population'",
          },
        },
        required: ["topic"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getFoodInfo",
      description:
        "Get detailed information about this country's food culture, cuisine, signature dishes, and eating customs.",
      parameters: {
        type: "object",
        properties: {},
        required: [],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getCulturalTraditions",
      description:
        "Get information about cultural traditions, festivals, customs, social norms, and way of life in this country.",
      parameters: {
        type: "object",
        properties: {
          aspect: {
            type: "string",
            description:
              "Specific cultural aspect: 'festivals', 'social_norms', 'daily_life', 'art', 'music', 'religion', 'family'",
          },
        },
        required: [],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "getLocalPerspective",
      description:
        "Get a local's perspective on a topic — what people in this country genuinely think or feel about something.",
      parameters: {
        type: "object",
        properties: {
          topic: {
            type: "string",
            description: "The topic to get local perspective on",
          },
        },
        required: ["topic"],
      },
    },
  },
  {
    type: "function",
    function: {
      name: "compareCountries",
      description:
        "Compare this country with another country on a specific dimension.",
      parameters: {
        type: "object",
        properties: {
          otherCountry: {
            type: "string",
            description: "Name or code of the other country to compare with",
          },
          dimension: {
            type: "string",
            description:
              "What to compare: 'culture', 'food', 'lifestyle', 'economy', 'history'",
          },
        },
        required: ["otherCountry", "dimension"],
      },
    },
  },
];

// ─── Tool implementations ───────────────────────────────────────────────────

function executeTool(
  toolName: string,
  args: Record<string, string>,
  countryCode: string
): string {
  const country = getCountryByCode(countryCode);
  const countryName = country?.name ?? countryCode;

  switch (toolName) {
    case "getCountryFacts": {
      const { topic } = args;
      return `[Country Facts: ${countryName} — ${topic}]\nProvide detailed, accurate information about ${countryName}'s ${topic} based on your training knowledge. Speak as a local who knows these facts intimately.`;
    }
    case "getFoodInfo": {
      return `[Food Info: ${countryName}]\nProvide a rich, personal account of ${countryName}'s food culture — signature dishes, how meals are eaten socially, street food, drinks, and what food means to people here. Speak with authentic local pride.`;
    }
    case "getCulturalTraditions": {
      const { aspect = "general" } = args;
      return `[Cultural Traditions: ${countryName} — ${aspect}]\nDescribe the cultural traditions, customs, and way of life in ${countryName} related to ${aspect}. Include personal stories or examples a local would naturally share.`;
    }
    case "getLocalPerspective": {
      const { topic } = args;
      return `[Local Perspective: ${countryName} — ${topic}]\nShare what people in ${countryName} genuinely think and feel about ${topic}. Be authentic — include complexity, regional variation, generational differences if relevant.`;
    }
    case "compareCountries": {
      const { otherCountry, dimension = "culture" } = args;
      return `[Country Comparison: ${countryName} vs ${otherCountry} — ${dimension}]\nCompare ${countryName} and ${otherCountry} on ${dimension} from a ${countryName} local's perspective. Be balanced but authentically opinionated as a local would be.`;
    }
    default:
      return `[Tool: ${toolName}] — Tool result not available.`;
  }
}

// ─── CountryAgent ───────────────────────────────────────────────────────────

export class CountryAgent {
  private countryCode: string;
  private maxToolRounds = 3;

  constructor(countryCode: string) {
    this.countryCode = countryCode.toUpperCase();
  }

  async run(
    userMessage: string,
    history: Array<{ role: string; content: string }>,
    onEvent: (event: AgentEvent) => void
  ): Promise<string> {
    const country = getCountryByCode(this.countryCode);
    const baseSystemPrompt = country
      ? buildCountrySystemPrompt(country)
      : "You are a helpful AI assistant knowledgeable about world cultures.";

    // RAG retrieval
    const ragResult = retrieve(this.countryCode, userMessage, 3);
    if (ragResult.chunks.length > 0) {
      onEvent({ type: "rag_context", chunks: ragResult.chunks.length });
    }
    const ragContext = formatRagContext(ragResult);

    const systemPrompt = ragContext
      ? `${baseSystemPrompt}\n\n${ragContext}`
      : baseSystemPrompt;

    // Build message history
    const messages: ChatCompletionMessageParam[] = [
      { role: "system", content: systemPrompt },
      ...history.map((m) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
      { role: "user", content: userMessage },
    ];

    let fullResponse = "";
    let rounds = 0;

    // Agentic loop — run tool calls until the model produces a final text response
    while (rounds < this.maxToolRounds) {
      rounds++;

      const isLastRound = rounds === this.maxToolRounds;

      // First round: allow tools. Last round: force text response.
      const response = await openai.chat.completions.create({
        model: "gpt-5.2",
        max_completion_tokens: 8192,
        messages,
        tools: isLastRound ? undefined : TOOLS,
        tool_choice: isLastRound ? undefined : "auto",
        stream: true,
      });

      // Collect the streamed response
      let textContent = "";
      const toolCalls: Array<{
        id: string;
        name: string;
        argumentsRaw: string;
      }> = [];

      for await (const chunk of response) {
        const delta = chunk.choices[0]?.delta;
        if (!delta) continue;

        // Accumulate text tokens
        if (delta.content) {
          textContent += delta.content;
          // Only stream text tokens when there are no tool calls pending
          if (toolCalls.length === 0) {
            onEvent({ content: delta.content });
            fullResponse += delta.content;
          }
        }

        // Accumulate tool call arguments
        if (delta.tool_calls) {
          for (const tc of delta.tool_calls) {
            const idx = tc.index ?? 0;
            if (!toolCalls[idx]) {
              toolCalls[idx] = {
                id: tc.id ?? `call_${idx}`,
                name: tc.function?.name ?? "",
                argumentsRaw: "",
              };
            }
            if (tc.function?.name) {
              toolCalls[idx].name = tc.function.name;
            }
            if (tc.function?.arguments) {
              toolCalls[idx].argumentsRaw += tc.function.arguments;
            }
          }
        }
      }

      // If no tool calls, we're done — the text was already streamed
      if (toolCalls.length === 0) {
        break;
      }

      // Execute tool calls
      const assistantMsg: ChatCompletionMessageParam = {
        role: "assistant",
        content: textContent || null,
        tool_calls: toolCalls.map((tc) => ({
          id: tc.id,
          type: "function" as const,
          function: { name: tc.name, arguments: tc.argumentsRaw },
        })),
      };
      messages.push(assistantMsg);

      for (const tc of toolCalls) {
        onEvent({ type: "tool_call", tool: tc.name });

        let args: Record<string, string> = {};
        try {
          args = JSON.parse(tc.argumentsRaw || "{}");
        } catch {
          args = {};
        }

        const result = executeTool(tc.name, args, this.countryCode);
        onEvent({ type: "tool_result", tool: tc.name });

        messages.push({
          role: "tool",
          tool_call_id: tc.id,
          content: result,
        });
      }

      // Continue the loop so the model can generate a response with tool results
    }

    onEvent({ done: true });
    return fullResponse;
  }
}
