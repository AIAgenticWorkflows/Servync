
import React, { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";

interface Suggestion {
  place_name: string;
  center: [number, number];
}

interface LocationSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  mapboxToken?: string;
}

const LocationSearchInput: React.FC<LocationSearchInputProps> = ({
  value,
  onChange,
  mapboxToken,
}) => {
  const [query, setQuery] = useState(value || "");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    if (query.length < 2 || !mapboxToken) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }
    setLoading(true);
    const fetchSuggestions = async () => {
      try {
        const endpoint = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          query
        )}.json?access_token=${mapboxToken}&autocomplete=true&country=MU`;
        const res = await fetch(endpoint);
        const data = await res.json();
        setSuggestions(data.features || []);
        setShowDropdown(true);
        setLoading(false);
      } catch (error) {
        setSuggestions([]);
        setShowDropdown(false);
        setLoading(false);
      }
    };
    const debounce = setTimeout(fetchSuggestions, 250);
    return () => clearTimeout(debounce);
  }, [query, mapboxToken]);

  // Close dropdown when outside clicked
  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    }
    if (showDropdown) {
      document.addEventListener("mousedown", onClick);
      return () => document.removeEventListener("mousedown", onClick);
    }
  }, [showDropdown]);

  return (
    <div className="relative" ref={containerRef}>
      <div className="flex items-center gap-2">
        <MapPin className="w-4 h-4 text-blue-500" />
        <Input
          value={query}
          type="text"
          placeholder="Enter location"
          className="pl-2"
          onChange={e => {
            setQuery(e.target.value);
            onChange(e.target.value);
          }}
          onFocus={() => {
            if (suggestions.length > 0) setShowDropdown(true);
          }}
        />
      </div>
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-1 bg-white z-50 rounded-md shadow-lg border divide-y divide-gray-100 max-h-56 overflow-auto">
          {suggestions.map((feature: any, idx: number) => (
            <div
              key={feature.id || feature.place_name + idx}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
              onClick={() => {
                onChange(feature.place_name);
                setQuery(feature.place_name);
                setShowDropdown(false);
              }}
            >
              {feature.place_name}
            </div>
          ))}
        </div>
      )}
      {!mapboxToken && (
        <div className="text-xs text-red-600 mt-2">
          To use location search, you must provide your Mapbox public token. <br />
          <a
            href="https://account.mapbox.com/access-tokens/"
            className="text-blue-700 underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get your Mapbox token
          </a>
        </div>
      )}
    </div>
  );
};

export default LocationSearchInput;
