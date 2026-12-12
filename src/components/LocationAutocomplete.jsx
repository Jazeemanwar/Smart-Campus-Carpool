import React, { useState, useRef, useEffect } from 'react';
import { searchCampusLocations, ALL_LOCATIONS } from '../data/campusLocations';

export default function LocationAutocomplete({
  id,
  label,
  value = '',
  onChange,
  onSelect,
  placeholder = 'Type any place, city, airport, or campus hub...',
  locationType = 'any', // 'pickup' | 'destination' | 'any'
  icon = 'location_on',
  iconColor = 'text-secondary',
  required = false,
  className = '',
  inputClassName = '',
  badge = null
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const [externalSuggestions, setExternalSuggestions] = useState([]);
  const [isSearchingExternal, setIsSearchingExternal] = useState(false);
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  // Local database suggestions
  const localSuggestions = searchCampusLocations(value, locationType, 6);

  // Live worldwide geocoding search via public Photon / OpenStreetMap API (debounced)
  useEffect(() => {
    const clean = (value || '').trim();
    if (!clean || clean.length < 3) {
      setExternalSuggestions([]);
      return;
    }

    let isMounted = true;
    const timer = setTimeout(async () => {
      try {
        setIsSearchingExternal(true);
        // Photon geocoding API - free, CORS enabled, worldwide OpenStreetMap data
        const res = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(clean)}&limit=4`
        );
        if (!res.ok) throw new Error('Geocoding request failed');
        const data = await res.json();
        
        if (isMounted && data?.features) {
          const formatted = data.features.map((feat, index) => {
            const props = feat.properties || {};
            const coords = feat.geometry?.coordinates || []; // [lon, lat]
            const nameParts = [props.name, props.street, props.city, props.state].filter(Boolean);
            const title = props.name || [props.street, props.city].filter(Boolean).join(', ') || clean;
            const subtitle = [props.street, props.city, props.state, props.country].filter(Boolean).join(', ');
            
            return {
              id: `ext_${index}_${props.osm_id || Math.random()}`,
              name: subtitle ? `${title} (${subtitle})` : title,
              shortName: title,
              category: 'external',
              categoryLabel: 'Global Map Place',
              subtitle: subtitle || 'Worldwide location via OpenStreetMap',
              icon: 'public',
              badgeColor: 'bg-teal-100 text-teal-800 border-teal-300',
              coords: coords.length === 2 ? [coords[1], coords[0]] : null // [lat, lng]
            };
          });
          setExternalSuggestions(formatted);
        }
      } catch {
        if (isMounted) setExternalSuggestions([]);
      } finally {
        if (isMounted) setIsSearchingExternal(false);
      }
    }, 250);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [value]);

  // Combine custom "Use as typed" option + local suggestions + external live places
  const cleanVal = (value || '').trim();
  const customOption = cleanVal ? {
    id: 'loc_custom_typed',
    name: cleanVal,
    shortName: cleanVal,
    category: 'custom',
    categoryLabel: 'Custom Location',
    subtitle: 'Use this exact address / place anywhere in the world',
    icon: 'place',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    isCustom: true
  } : null;

  // Filter out any duplicates between local and external suggestions
  const combinedSuggestions = [
    ...(customOption ? [customOption] : []),
    ...localSuggestions,
    ...externalSuggestions.filter(ext => 
      !localSuggestions.some(loc => loc.name.toLowerCase() === ext.shortName.toLowerCase())
    )
  ];

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
        setHighlightedIndex(0);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        setIsOpen(true);
        return;
      }
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIndex(prev => 
        prev < combinedSuggestions.length - 1 ? prev + 1 : 0
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIndex(prev => 
        prev > 0 ? prev - 1 : combinedSuggestions.length - 1
      );
    } else if (e.key === 'Enter') {
      if (isOpen && combinedSuggestions[highlightedIndex]) {
        e.preventDefault();
        handleSelectLocation(combinedSuggestions[highlightedIndex]);
      }
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setHighlightedIndex(0);
    }
  };

  const handleSelectLocation = (loc) => {
    if (onChange) {
      onChange(loc.name);
    }
    if (onSelect) {
      onSelect(loc);
    }
    setIsOpen(false);
    setHighlightedIndex(0);
  };

  const handleClear = (e) => {
    e.stopPropagation();
    if (onChange) onChange('');
    if (inputRef.current) inputRef.current.focus();
    setIsOpen(true);
  };

  // Helper to highlight matching text
  const renderHighlightedName = (name, query) => {
    if (!query || !query.trim()) return name;
    const cleanQuery = query.trim();
    const index = name.toLowerCase().indexOf(cleanQuery.toLowerCase());
    if (index === -1) return name;

    const before = name.substring(0, index);
    const match = name.substring(index, index + cleanQuery.length);
    const after = name.substring(index + cleanQuery.length);

    return (
      <span>
        {before}
        <span className="text-primary font-extrabold underline decoration-primary/40 underline-offset-2">
          {match}
        </span>
        {after}
      </span>
    );
  };

  // Quick regional presets based on pickup or destination
  const quickChips = locationType === 'destination'
    ? [
        { label: 'Gate 1 (Main)', val: 'Gate 1 - Main Campus Gate' },
        { label: 'SFO Airport', val: 'San Francisco International Airport (SFO)' },
        { label: 'San Jose Downtown', val: 'San Jose Downtown (San Pedro Square)' },
        { label: 'SF Downtown', val: 'San Francisco Downtown (Market St & Union Square)' },
        { label: 'Gate 2 STEM', val: 'Gate 2 - STEM Quad & Engineering' }
      ]
    : [
        { label: 'Oakwood', val: 'Oakwood Apartments' },
        { label: 'The Verge', val: 'The Verge Apartments (Clubhouse)' },
        { label: 'Palo Alto Caltrain', val: 'Palo Alto Caltrain Station' },
        { label: 'SFO Airport', val: 'San Francisco International Airport (SFO)' },
        { label: 'Westwood', val: 'Westwood Commons' }
      ];

  return (
    <div ref={containerRef} className={`relative flex flex-col gap-1.5 ${className}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label 
            htmlFor={id} 
            className="font-label-sm text-secondary font-semibold uppercase text-[10px] sm:text-[11px] tracking-wider"
          >
            {label}
          </label>
          <span className="text-[10px] text-primary/80 font-medium flex items-center gap-0.5">
            <span className="material-symbols-outlined text-xs">travel_explore</span>
            <span>Any Place / Address</span>
          </span>
        </div>
      )}

      {/* Input Container */}
      <div 
        className={`flex items-center gap-2.5 bg-surface-container-low px-3.5 py-2.5 rounded-xl border border-surface-container focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all ${
          isOpen ? 'ring-2 ring-primary/20 border-primary shadow-xs' : ''
        }`}
      >
        <span className={`material-symbols-outlined ${iconColor} text-lg flex-shrink-0 select-none`}>
          {icon}
        </span>

        <input
          ref={inputRef}
          id={id}
          type="text"
          value={value}
          onChange={(e) => {
            if (onChange) onChange(e.target.value);
            setIsOpen(true);
            setHighlightedIndex(0);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          required={required}
          autoComplete="off"
          className={`bg-transparent border-0 outline-none text-on-surface font-body-md text-xs sm:text-sm w-full font-medium placeholder:text-outline/70 ${inputClassName}`}
        />

        {badge && (
          <span className="font-label-sm bg-primary/10 text-primary px-2 py-0.5 rounded-md font-bold text-[11px] flex-shrink-0 select-none">
            {badge}
          </span>
        )}

        {isSearchingExternal && (
          <span className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin flex-shrink-0"></span>
        )}

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 text-secondary hover:text-on-surface rounded-full hover:bg-surface-container transition-colors flex-shrink-0"
            title="Clear text"
          >
            <span className="material-symbols-outlined text-sm">cancel</span>
          </button>
        )}
      </div>

      {/* Autocomplete Dropdown Menu */}
      {isOpen && (
        <div 
          className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-surface-container-lowest/98 backdrop-blur-xl rounded-2xl shadow-[0_16px_40px_rgba(11,28,48,0.22)] border border-surface-container-high overflow-hidden animate-fadeIn text-left"
          role="listbox"
        >
          {/* Header Info */}
          <div className="px-3.5 py-2 bg-surface-container/50 border-b border-surface-container flex items-center justify-between text-[11px] text-secondary">
            <span className="font-headline font-bold flex items-center gap-1 text-on-surface">
              <span className="material-symbols-outlined text-xs text-primary">explore</span>
              {cleanVal ? `Places & Corridors (${combinedSuggestions.length})` : 'Popular Campus & Regional Locations'}
            </span>
            <span className="text-[10px] uppercase font-semibold tracking-wider text-outline">
              Use ↑↓ or click to select
            </span>
          </div>

          {/* Suggestions List */}
          <div className="max-h-72 overflow-y-auto py-1 divide-y divide-surface-container/40">
            {combinedSuggestions.length > 0 ? (
              combinedSuggestions.map((loc, idx) => {
                const isSelected = highlightedIndex === idx;
                const isCustom = loc.isCustom;

                return (
                  <div
                    key={loc.id}
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => handleSelectLocation(loc)}
                    onMouseEnter={() => setHighlightedIndex(idx)}
                    className={`px-3.5 py-2.5 flex items-center gap-3 cursor-pointer transition-all ${
                      isSelected 
                        ? 'bg-primary/10 text-on-surface' 
                        : isCustom 
                        ? 'bg-emerald-50/70 hover:bg-emerald-100/70 text-on-surface' 
                        : 'hover:bg-surface-container-low text-on-surface'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform ${
                      isSelected 
                        ? 'scale-110 bg-primary text-on-primary shadow-xs' 
                        : isCustom 
                        ? 'bg-emerald-600 text-white shadow-xs' 
                        : 'bg-surface-container text-secondary'
                    }`}>
                      <span className="material-symbols-outlined text-base">
                        {loc.icon}
                      </span>
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-headline font-bold text-xs sm:text-sm truncate">
                          {isCustom ? (
                            <span>
                              Use &ldquo;<strong>{loc.name}</strong>&rdquo;
                            </span>
                          ) : (
                            renderHighlightedName(loc.name, value)
                          )}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider ${loc.badgeColor}`}>
                          {loc.categoryLabel}
                        </span>
                      </div>
                      <p className="text-[11px] text-secondary truncate mt-0.5">
                        {loc.subtitle}
                      </p>
                    </div>

                    <span className="material-symbols-outlined text-sm text-secondary/70 flex-shrink-0">
                      {isCustom ? 'check' : 'north_west'}
                    </span>
                  </div>
                );
              })
            ) : (
              <div className="px-4 py-4 text-center text-xs text-secondary space-y-1">
                <span className="material-symbols-outlined text-2xl text-outline block mx-auto">place</span>
                <span className="font-medium block text-on-surface">Type any street, address, or place</span>
                <span className="text-[11px] text-secondary block">
                  You can enter any location anywhere in the world!
                </span>
              </div>
            )}
          </div>

          {/* Quick Preset Chips Bar */}
          <div className="p-2.5 bg-surface-container-low/70 border-t border-surface-container flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary flex-shrink-0 pl-1">
              Quick:
            </span>
            {quickChips.map(chip => (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  if (onChange) onChange(chip.val);
                  if (onSelect) onSelect({ name: chip.val });
                  setIsOpen(false);
                }}
                className="px-2.5 py-1 bg-surface-container-lowest hover:bg-primary/10 hover:text-primary rounded-lg text-[11px] font-headline font-semibold text-on-surface border border-surface-container whitespace-nowrap shadow-xs transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
