import { useState, useRef, useEffect } from "react";
import { X, Send, RefreshCw, Utensils, MapPin, Sparkles, MessageSquare, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Country, 
  useListOpenaiConversations, 
  useCreateOpenaiConversation, 
  useListOpenaiMessages, 
  useDeleteOpenaiConversation,
  getListOpenaiMessagesQueryKey,
  getListOpenaiConversationsQueryKey,
  useGetCountrySuggestions,
  getGetCountrySuggestionsQueryKey
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { motion } from "framer-motion";

export function ChatPanel({
  country,
  onClose
}: {
  country: Country;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const { data: conversations } = useListOpenaiConversations();
  const conversation = conversations?.find(c => c.countryCode === country.code);
  const { data: historyMessages } = useListOpenaiMessages(conversation?.id!, {
    query: { enabled: !!conversation?.id, queryKey: getListOpenaiMessagesQueryKey(conversation?.id!) }
  });
  
  const { data: suggestionsData, isLoading: isLoadingSuggestions } = useGetCountrySuggestions(country.code, {
    query: { enabled: !!country.code, queryKey: getGetCountrySuggestionsQueryKey(country.code) }
  });
  
  const createConv = useCreateOpenaiConversation();
  const deleteConv = useDeleteOpenaiConversation();
  
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamContent, setStreamContent] = useState("");
  const [agentStatus, setAgentStatus] = useState("");
  const [ragActive, setRagActive] = useState(false);
  
  const [localMessages, setLocalMessages] = useState<{role: string, content: string, ragActive?: boolean}[]>([]);
  
  useEffect(() => {
    setLocalMessages([]);
    setStreamContent("");
    setIsStreaming(false);
    setInput("");
    setAgentStatus("");
    setRagActive(false);
  }, [country.code]);
  
  useEffect(() => {
    if (historyMessages) {
      setLocalMessages(historyMessages.map(m => ({ role: m.role, content: m.content })));
    }
  }, [historyMessages]);

  const scrollRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (scrollRef.current) {
      const el = scrollRef.current;
      el.scrollTop = el.scrollHeight;
    }
  }, [localMessages, streamContent, agentStatus]);

  const handleSend = async () => {
    if (!input.trim() || isStreaming) return;
    
    let convId = conversation?.id;
    const currentInput = input.trim();
    setInput("");
    
    setLocalMessages(prev => [...prev, { role: "user", content: currentInput }]);
    
    if (!convId) {
      const newConv = await createConv.mutateAsync({
        data: { title: `Chat with ${country.name}`, countryCode: country.code }
      });
      convId = newConv.id;
      queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
    }
    
    setIsStreaming(true);
    setStreamContent("");
    setAgentStatus("");
    setRagActive(false);
    let currentRagActive = false;
    
    try {
      const res = await fetch(`/api/openai/conversations/${convId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: currentInput, countryCode: country.code }),
      });
      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let finalContent = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const dataStr = line.slice(6);
            if (dataStr === '[DONE]') continue;
            try {
              const data = JSON.parse(dataStr);
              if (data.type === "tool_call") {
                setAgentStatus(`Using ${data.tool}...`);
              } else if (data.type === "rag_context") {
                currentRagActive = true;
                setRagActive(true);
              } else if (data.content) {
                finalContent += data.content;
                setStreamContent(finalContent);
              } else if (data.done) {
                setAgentStatus("");
              }
            } catch (e) {}
          }
        }
      }
      
      setLocalMessages(prev => [...prev, { role: "assistant", content: finalContent, ragActive: currentRagActive }]);
      setStreamContent("");
      setRagActive(false);
      setAgentStatus("");
      queryClient.invalidateQueries({ queryKey: getListOpenaiMessagesQueryKey(convId) });
    } catch (e) {
      console.error(e);
    } finally {
      setIsStreaming(false);
      setAgentStatus("");
    }
  };

  const handleClear = async () => {
    if (conversation?.id) {
      await deleteConv.mutateAsync({ id: conversation.id });
      queryClient.invalidateQueries({ queryKey: getListOpenaiConversationsQueryKey() });
      setLocalMessages([]);
      setStreamContent("");
      setAgentStatus("");
    }
  };

  return (
    <motion.div 
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed top-0 right-0 w-full md:w-[420px] lg:w-[480px] h-[100dvh] bg-background/90 backdrop-blur-3xl border-l border-border/50 shadow-2xl flex flex-col z-50 overflow-hidden"
    >
      {/* Decorative gradient overlay */}
      <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-primary/10 to-transparent pointer-events-none" />

      {/* Header */}
      <div className="flex-none p-6 border-b border-border/30 bg-transparent relative z-10">
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-4">
            <div className="text-5xl filter drop-shadow-xl select-none leading-none">{country.flag}</div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">{country.name}</h2>
              <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                <MapPin className="w-3.5 h-3.5" /> {country.capital}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 bg-background/50 rounded-full p-1 border border-border/50">
            <Button variant="ghost" size="icon" onClick={handleClear} title="New Chat" className="h-8 w-8 rounded-full">
              <RefreshCw className="w-4 h-4 text-muted-foreground hover:text-foreground transition-colors" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8 rounded-full hover:bg-destructive/10 hover:text-destructive">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="bg-primary/15 text-primary hover:bg-primary/25 border-primary/20 transition-colors">
            <MessageSquare className="w-3 h-3 mr-1.5" /> {country.language}
          </Badge>
          <Badge variant="secondary" className="bg-accent/15 text-accent hover:bg-accent/25 border-accent/20 transition-colors">
            <Utensils className="w-3 h-3 mr-1.5" /> {country.cuisine}
          </Badge>
          <Badge variant="outline" className="border-border/60 text-muted-foreground bg-background/50">
            {country.continent}
          </Badge>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 scroll-smooth space-y-6 relative z-10 custom-scrollbar" ref={scrollRef}>
        {localMessages.length === 0 && !streamContent && !agentStatus && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-8 opacity-0 animate-in fade-in zoom-in duration-500 fill-mode-forwards">
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center shadow-inner border border-primary/10 rotate-3 transition-transform hover:rotate-6">
                <Sparkles className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">Meet your local guide</h3>
                <p className="text-sm text-muted-foreground max-w-[280px] leading-relaxed mx-auto">
                  {country.personality}
                </p>
              </div>
            </div>
            
            <div className="w-full space-y-2 mt-8">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">Start the conversation</p>
              {isLoadingSuggestions ? (
                <div className="space-y-3">
                  <div className="h-14 w-full bg-card/40 rounded-2xl animate-pulse" />
                  <div className="h-14 w-full bg-card/40 rounded-2xl animate-pulse" />
                  <div className="h-14 w-full bg-card/40 rounded-2xl animate-pulse" />
                </div>
              ) : suggestionsData?.suggestions ? (
                suggestionsData.suggestions.map((q, i) => (
                  <button
                    key={i}
                    onClick={() => { setInput(q); handleSend(); }}
                    className="w-full text-left p-4 rounded-2xl border border-border/50 bg-card/40 hover:bg-card hover:border-primary/40 text-sm transition-all text-muted-foreground hover:text-foreground shadow-sm hover:shadow-md"
                  >
                    {q}
                  </button>
                ))
              ) : null}
            </div>
          </div>
        )}
        
        {localMessages.map((msg, i) => (
          <div key={i} className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}>
            <div 
              className={`max-w-[85%] rounded-3xl px-5 py-3.5 shadow-sm relative ${
                msg.role === "user" 
                  ? "bg-primary text-primary-foreground rounded-tr-sm" 
                  : "bg-card/80 backdrop-blur-sm border border-border/60 text-card-foreground rounded-tl-sm"
              }`}
            >
              <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              {msg.ragActive && (
                <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm border border-accent/20">
                  RAG
                </div>
              )}
            </div>
          </div>
        ))}
        
        {(streamContent || agentStatus || isStreaming) && (
          <div className="flex flex-col items-start gap-2">
            {agentStatus && (
              <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground bg-card/40 px-3 py-1.5 rounded-full border border-border/40">
                <Loader2 className="w-3 h-3 animate-spin" />
                {agentStatus}
              </div>
            )}
            
            {streamContent ? (
              <div className="max-w-[85%] rounded-3xl px-5 py-3.5 shadow-sm bg-card/80 backdrop-blur-sm border border-border/60 text-card-foreground rounded-tl-sm relative">
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap">{streamContent}</p>
                {ragActive && (
                  <div className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-sm border border-accent/20">
                    RAG
                  </div>
                )}
              </div>
            ) : isStreaming && !agentStatus ? (
              <div className="flex items-center gap-2.5 p-3 opacity-0 animate-in fade-in fill-mode-forwards">
                <span className="w-2.5 h-2.5 rounded-full bg-primary/40 animate-pulse"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-primary/40 animate-pulse delay-150"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-primary/40 animate-pulse delay-300"></span>
              </div>
            ) : null}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="flex-none p-5 bg-background/80 backdrop-blur-xl border-t border-border/30 relative z-20">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative flex items-end gap-3"
        >
          <Textarea 
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={`Ask about ${country.name}...`}
            className="min-h-[56px] max-h-[160px] resize-none pr-14 py-4 bg-card/60 border-border/60 focus-visible:ring-primary/60 rounded-3xl shadow-inner text-[15px]"
            rows={1}
          />
          <Button 
            type="submit" 
            size="icon"
            disabled={!input.trim() || isStreaming}
            className="absolute right-2 bottom-2 h-10 w-10 rounded-2xl transition-all shadow-md hover:shadow-lg disabled:opacity-50"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
