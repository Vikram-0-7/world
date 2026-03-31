/**
 * RAG Layer — keyword-based BM25-style retriever.
 * Scores knowledge chunks against the user query by term frequency,
 * tag matching, and tag weighting. No embeddings required.
 */

import { type KnowledgeChunk, getChunksForCountry } from "./knowledge-base.js";

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 2);
}

function scoreChunk(chunk: KnowledgeChunk, queryTokens: string[]): number {
  let score = 0;
  const contentTokens = tokenize(chunk.content);
  const contentFreq: Record<string, number> = {};
  for (const t of contentTokens) {
    contentFreq[t] = (contentFreq[t] ?? 0) + 1;
  }

  // Term frequency score from content
  for (const q of queryTokens) {
    if (contentFreq[q]) {
      score += Math.log(1 + contentFreq[q]);
    }
  }

  // Tag bonus — tags are highly discriminative
  for (const tag of chunk.tags) {
    const tagTokens = tokenize(tag);
    for (const q of queryTokens) {
      if (tagTokens.includes(q)) {
        score += 3; // tag match is worth 3x
      }
    }
  }

  // Exact tag match bonus
  const queryStr = queryTokens.join(" ");
  for (const tag of chunk.tags) {
    if (queryStr.includes(tag.toLowerCase())) {
      score += 5;
    }
  }

  return score;
}

export interface RetrievalResult {
  chunks: KnowledgeChunk[];
  query: string;
}

/**
 * Retrieve the top-k most relevant knowledge chunks for a country given a user query.
 */
export function retrieve(
  countryCode: string,
  userQuery: string,
  topK = 3
): RetrievalResult {
  const chunks = getChunksForCountry(countryCode);

  if (chunks.length === 0) {
    return { chunks: [], query: userQuery };
  }

  const queryTokens = tokenize(userQuery);

  const scored = chunks
    .map((chunk) => ({ chunk, score: scoreChunk(chunk, queryTokens) }))
    .sort((a, b) => b.score - a.score);

  // Always include at least 1 chunk even with low score; skip zero-scored after that
  const results = scored
    .filter((s, i) => i === 0 || s.score > 0)
    .slice(0, topK)
    .map((s) => s.chunk);

  return { chunks: results, query: userQuery };
}

export function formatRagContext(result: RetrievalResult): string {
  if (result.chunks.length === 0) return "";
  const parts = result.chunks.map(
    (c) => `[${c.topic.toUpperCase()}]\n${c.content}`
  );
  return `RETRIEVED KNOWLEDGE (use this to enhance your response):\n\n${parts.join("\n\n")}`;
}
