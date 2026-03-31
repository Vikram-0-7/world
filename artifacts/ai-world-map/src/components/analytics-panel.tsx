import { useState } from "react";
import { BarChart2, MessageSquare, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useGetAnalytics } from "@workspace/api-client-react";
import { motion, AnimatePresence } from "framer-motion";

export function AnalyticsPanel() {
  const [expanded, setExpanded] = useState(false);
  const { data } = useGetAnalytics();

  if (!data) return null;

  const maxClicks = Math.max(...(data.popularCountries.map(c => c.clicks) || [1]));

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col items-start gap-4 pointer-events-none">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="w-80 bg-background/80 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl overflow-hidden pointer-events-auto"
          >
            <div className="p-5 border-b border-border/30 bg-primary/5">
              <h3 className="font-semibold text-foreground flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-primary" /> Global Insights
              </h3>
            </div>
            
            <div className="p-5 space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-card/60 rounded-2xl p-4 border border-border/40 shadow-sm">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><Users className="w-3 h-3" /> Chats</div>
                  <div className="text-2xl font-bold text-foreground">{data.totalConversations}</div>
                </div>
                <div className="flex-1 bg-card/60 rounded-2xl p-4 border border-border/40 shadow-sm">
                  <div className="text-xs text-muted-foreground mb-1 flex items-center gap-1.5"><MessageSquare className="w-3 h-3" /> Msgs</div>
                  <div className="text-2xl font-bold text-foreground">{data.totalMessages}</div>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Popular Destinations</p>
                <div className="space-y-3">
                  {data.popularCountries.slice(0, 5).map((country, idx) => (
                    <div key={country.countryCode} className="flex items-center gap-3">
                      <span className="text-xl leading-none w-6 text-center">{country.flag}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-end mb-1">
                          <span className="text-sm font-medium truncate text-foreground/90">{country.countryName}</span>
                          <span className="text-xs text-muted-foreground">{country.clicks}</span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(country.clicks / maxClicks) * 100}%` }}
                            transition={{ duration: 1, ease: "easeOut", delay: idx * 0.1 }}
                            className="h-full bg-primary/80 rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        variant="outline"
        size="icon"
        onClick={() => setExpanded(!expanded)}
        className={`w-12 h-12 rounded-full shadow-xl bg-background/80 backdrop-blur-md border-border/50 hover:bg-card hover:border-primary/50 transition-all pointer-events-auto relative group ${expanded ? "bg-primary/20 border-primary/50" : ""}`}
      >
        <BarChart2 className="w-5 h-5 text-primary" />
        <span className="absolute inset-0 rounded-full bg-primary/10 scale-0 group-hover:scale-100 transition-transform" />
      </Button>
    </div>
  );
}
