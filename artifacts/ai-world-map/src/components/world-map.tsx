import React, { useMemo, useState } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup, Sphere, Graticule, Marker } from "react-simple-maps";
import { Country, OpenaiConversation } from "@workspace/api-client-react";
import { Plus, Minus, LocateFixed } from "lucide-react";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const topCountriesCoordinates: Record<string, [number, number]> = {
  "US": [-95.7129, 37.0902],
  "GB": [-3.4360, 55.3781],
  "FR": [2.2137, 46.2276],
  "JP": [138.2529, 36.2048],
  "IT": [12.5674, 41.8719],
  "BR": [-51.9253, -14.2350],
  "IN": [78.9629, 20.5937],
  "AU": [133.7751, -25.2744],
  "ZA": [22.9375, -30.5595],
  "EG": [30.8025, 26.8206],
  "MX": [-102.5528, 23.6345],
  "CA": [-106.3468, 56.1304],
  "DE": [10.4515, 51.1657],
  "ES": [-3.7492, 40.4637],
  "CN": [104.1954, 35.8617]
};

export function WorldMap({
  countries,
  selectedCountry,
  onSelectCountry,
  conversations
}: {
  countries: Country[];
  selectedCountry: Country | null;
  onSelectCountry: (c: Country) => void;
  conversations: OpenaiConversation[];
}) {
  const [position, setPosition] = useState({ coordinates: [0, 20] as [number, number], zoom: 1.2 });
  const [tooltip, setTooltip] = useState<{content: string, x: number, y: number, flag: string} | null>(null);
  
  const countriesMap = useMemo(() => {
    const map = new Map<string, Country>();
    countries.forEach(c => {
      map.set(c.name.toLowerCase(), c);
      if (c.name === "United States") map.set("united states of america", c);
      if (c.name === "United Kingdom") map.set("united kingdom", c);
      if (c.name === "Russia") map.set("russian federation", c);
    });
    return map;
  }, [countries]);

  return (
    <div className="w-full h-full bg-background relative overflow-hidden">
      <ComposableMap
        projectionConfig={{
          scale: 140,
          rotation: [-11, 0, 0],
        }}
        width={800}
        height={600}
        style={{ width: "100%", height: "100%", outline: "none" }}
      >
        <ZoomableGroup 
          zoom={position.zoom} 
          center={position.coordinates} 
          onMoveEnd={({ coordinates, zoom }) => setPosition({ coordinates, zoom })}
          maxZoom={8}
        >
          <Sphere stroke="hsl(var(--border))" strokeWidth={0.5} fill="transparent" id="sphere" />
          <Graticule stroke="hsl(var(--border)/0.2)" strokeWidth={0.5} />
          
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const geoName = geo.properties.name.toLowerCase();
                const country = countriesMap.get(geoName) || 
                                countries.find(c => geoName.includes(c.name.toLowerCase()) || c.name.toLowerCase().includes(geoName));
                
                const isSelected = selectedCountry?.code === country?.code;
                const hasConversation = country ? conversations.some(c => c.countryCode === country.code) : false;
                
                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => {
                      if (country) onSelectCountry(country);
                    }}
                    onMouseEnter={(e) => {
                      if (country) {
                        setTooltip({
                          content: country.name,
                          flag: country.flag,
                          x: e.clientX,
                          y: e.clientY
                        });
                      }
                    }}
                    onMouseMove={(e) => {
                      if (country) {
                        setTooltip(prev => prev ? { ...prev, x: e.clientX, y: e.clientY } : null);
                      }
                    }}
                    onMouseLeave={() => {
                      setTooltip(null);
                    }}
                    style={{
                      default: {
                        fill: isSelected 
                          ? "hsl(var(--primary))" 
                          : hasConversation 
                            ? "hsl(var(--primary)/0.3)" 
                            : (country ? "hsl(var(--primary)/0.1)" : "hsl(var(--muted)/0.2)"),
                        stroke: isSelected ? "hsl(var(--primary))" : "hsl(var(--border))",
                        strokeWidth: isSelected ? 1 : 0.5,
                        outline: "none",
                        transition: "all 250ms",
                      },
                      hover: {
                        fill: country ? "hsl(var(--primary)/0.6)" : "hsl(var(--muted)/0.4)",
                        stroke: country ? "hsl(var(--primary))" : "hsl(var(--border))",
                        strokeWidth: 1,
                        outline: "none",
                        cursor: country ? "pointer" : "default"
                      },
                      pressed: {
                        fill: "hsl(var(--primary))",
                        outline: "none",
                      }
                    }}
                  />
                );
              })
            }
          </Geographies>

          {/* AI Agent Pins */}
          {countries.filter(c => topCountriesCoordinates[c.code]).map(country => {
            const coords = topCountriesCoordinates[country.code];
            const hasConv = conversations.some(c => c.countryCode === country.code);
            return (
              <Marker key={country.code} coordinates={coords} onClick={() => onSelectCountry(country)}>
                <g 
                  className="cursor-pointer group"
                  onMouseEnter={(e) => {
                    setTooltip({
                      content: `${country.name} Agent`,
                      flag: country.flag,
                      x: e.clientX,
                      y: e.clientY
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                >
                  <circle r={3} fill="hsl(var(--accent))" className="drop-shadow-lg" />
                  {hasConv && (
                    <circle r={7} fill="none" stroke="hsl(var(--accent))" strokeWidth={1.5} className="animate-ping opacity-80 origin-center" />
                  )}
                  <circle r={1.5} fill="hsl(var(--background))" />
                </g>
              </Marker>
            )
          })}
        </ZoomableGroup>
      </ComposableMap>

      {/* Map Controls */}
      <div className="absolute bottom-8 right-8 flex flex-col gap-2 z-10">
        <button 
          className="w-10 h-10 bg-card/80 backdrop-blur-md border border-border/50 rounded-xl flex items-center justify-center hover:bg-card hover:border-primary/50 transition-all text-foreground shadow-lg"
          onClick={() => setPosition(p => ({ ...p, zoom: p.zoom * 1.5 }))}
        >
          <Plus className="w-5 h-5" />
        </button>
        <button 
          className="w-10 h-10 bg-card/80 backdrop-blur-md border border-border/50 rounded-xl flex items-center justify-center hover:bg-card hover:border-primary/50 transition-all text-foreground shadow-lg"
          onClick={() => setPosition(p => ({ ...p, zoom: Math.max(1, p.zoom / 1.5) }))}
        >
          <Minus className="w-5 h-5" />
        </button>
        <button 
          className="w-10 h-10 bg-card/80 backdrop-blur-md border border-border/50 rounded-xl flex items-center justify-center hover:bg-card hover:border-primary/50 transition-all text-foreground shadow-lg mt-2"
          onClick={() => setPosition({ coordinates: [0, 20], zoom: 1.2 })}
        >
          <LocateFixed className="w-5 h-5" />
        </button>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div 
          className="fixed pointer-events-none z-50 bg-card/90 backdrop-blur-md border border-border/50 shadow-2xl px-4 py-2.5 rounded-2xl flex items-center gap-3 animate-in fade-in zoom-in-95 duration-100"
          style={{ 
            left: tooltip.x + 20, 
            top: tooltip.y + 20 
          }}
        >
          <span className="text-2xl drop-shadow-sm leading-none">{tooltip.flag}</span>
          <span className="font-semibold text-sm tracking-tight text-foreground">{tooltip.content}</span>
        </div>
      )}
    </div>
  );
}
