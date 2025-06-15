
import React, { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { MapPin } from "lucide-react";
import { useTranslate } from "@/utils/translate"; // ADDED

interface Suggestion {
  display_name: string;
  lat: string;
  lon: string;
}

interface LocationSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const LocationSearchInput: React.FC<LocationSearchInputProps> = ({
  value,
  onChange,
}) => {
  const [query, setQuery] = useState(value || "");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const t = useTranslate(); // ADDED

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }
    setLoading(true);

    const fetchSuggestions = async () => {
      try {
        const endpoint = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
          query
        )}&format=json&addressdetails=1&limit=8`;
        const res = await fetch(endpoint, {
          headers: {
            "Accept-Language": "en",
            "User-Agent": "ServyncApp/1.0 (test@servync.com)",
          },
        });
        const data = await res.json();
        setSuggestions(data || []);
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
  }, [query]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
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
          placeholder={t("Enter location")}
          className="pl-2"
          onChange={e => {
            setQuery(e.target.value);
            onChange(e.target.value);
          }}
          onFocus={() => {
            if (suggestions.length > 0) setShowDropdown(true);
          }}
          autoComplete="off"
        />
      </div>
      {showDropdown && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 mt-1 bg-white z-50 rounded-md shadow-lg border divide-y divide-gray-100 max-h-56 overflow-auto">
          {suggestions.map((feature, idx) => (
            <div
              key={feature.lat + feature.lon + idx}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
              onClick={() => {
                onChange(feature.display_name);
                setQuery(feature.display_name);
                setShowDropdown(false);
              }}
            >
              {feature.display_name}
            </div>
          ))}
        </div>
      )}
      <div className="text-xs text-gray-400 mt-2">
        {t("Location powered by")}{" "}
        <a
          href="https://www.openstreetmap.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="underline text-blue-600"
        >
          OpenStreetMap
        </a>
        .
      </div>
    </div>
  );
};

export default LocationSearchInput;
