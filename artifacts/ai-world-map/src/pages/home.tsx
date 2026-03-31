import { useState } from "react";
import { Header } from "@/components/header";
import { WorldMap } from "@/components/world-map";
import { ChatPanel } from "@/components/chat-panel";
import { AnalyticsPanel } from "@/components/analytics-panel";
import { Country, useListCountries, useListOpenaiConversations, useTrackCountryClick } from "@workspace/api-client-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Home() {
  const { data: countries = [], isLoading } = useListCountries();
  const { data: conversations = [] } = useListOpenaiConversations();
  const trackClick = useTrackCountryClick();
  
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const handleSelectCountry = (c: Country | null) => {
    setSelectedCountry(c);
    if (c) {
      trackClick.mutate({ data: { countryCode: c.code } });
    }
  };

  return (
    <div className="w-full h-[100dvh] overflow-hidden bg-background">
      <Header />
      
      {isLoading ? (
        <div className="w-full h-full flex flex-col items-center justify-center bg-background z-50 relative gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <p className="text-muted-foreground font-medium animate-pulse">Loading the world...</p>
        </div>
      ) : (
        <WorldMap 
          countries={countries}
          selectedCountry={selectedCountry}
          onSelectCountry={handleSelectCountry}
          conversations={conversations}
        />
      )}
      
      <AnalyticsPanel />
      
      <AnimatePresence>
        {selectedCountry && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCountry(null)}
              className="fixed inset-0 bg-background/40 backdrop-blur-[2px] z-40"
            />
            <ChatPanel 
              key="chat-panel"
              country={selectedCountry} 
              onClose={() => setSelectedCountry(null)} 
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
