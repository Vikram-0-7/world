import { Link } from "wouter";
import { Search, Globe2 } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-10 px-6 py-4 flex items-center justify-between pointer-events-none">
      <div className="flex items-center gap-3 pointer-events-auto bg-background/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-border/50 shadow-lg">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <Globe2 className="w-6 h-6 text-primary" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground leading-tight">AI World Map</h1>
          <p className="text-xs text-muted-foreground font-medium">Talk to the world</p>
        </div>
      </div>
      
      <div className="pointer-events-auto w-72 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input 
          className="w-full pl-9 bg-background/80 backdrop-blur-md border-border/50 shadow-lg rounded-full focus-visible:ring-primary/50" 
          placeholder="Search countries..." 
        />
      </div>
    </header>
  );
}
