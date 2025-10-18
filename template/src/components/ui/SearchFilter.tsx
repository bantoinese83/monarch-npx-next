'use client';

import { useState, useCallback } from 'react';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: 'select' | 'multiselect' | 'date' | 'daterange' | 'number' | 'boolean';
  options?: FilterOption[];
  placeholder?: string;
}

interface SearchFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
  searchPlaceholder?: string;
  filters: FilterConfig[];
  filterValues: Record<string, any>;
  onFilterChange: (key: string, value: any) => void;
  onClearFilters: () => void;
  showClearButton?: boolean;
  className?: string;
}

export function SearchFilter({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  filters,
  filterValues,
  onFilterChange,
  onClearFilters,
  showClearButton = true,
  className,
}: SearchFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = Object.values(filterValues).some(value => 
    value !== null && value !== undefined && value !== '' && 
    (Array.isArray(value) ? value.length > 0 : true)
  );

  const handleClearFilters = useCallback(() => {
    onClearFilters();
    onSearchChange('');
  }, [onClearFilters, onSearchChange]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Search and Toggle */}
      <div className="flex items-center space-x-4">
        <div className="flex-1 max-w-md">
          <Input
            placeholder={searchPlaceholder}
            value={searchValue}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          Filters
          {hasActiveFilters && (
            <span className="ml-2 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-indigo-600 rounded-full">
              {Object.values(filterValues).filter(value => 
                value !== null && value !== undefined && value !== '' && 
                (Array.isArray(value) ? value.length > 0 : true)
              ).length}
            </span>
          )}
        </Button>

        {showClearButton && hasActiveFilters && (
          <Button
            variant="ghost"
            onClick={handleClearFilters}
          >
            Clear All
          </Button>
        )}
      </div>

      {/* Filters */}
      {isExpanded && (
        <div className="p-4 bg-gray-50 rounded-lg space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filters.map((filter) => (
              <FilterField
                key={filter.key}
                config={filter}
                value={filterValues[filter.key]}
                onChange={(value) => onFilterChange(filter.key, value)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Individual filter field component
interface FilterFieldProps {
  config: FilterConfig;
  value: any;
  onChange: (value: any) => void;
}

function FilterField({ config, value, onChange }: FilterFieldProps) {
  const renderField = () => {
    switch (config.type) {
      case 'select':
        return (
          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value || null)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All {config.label}</option>
            {config.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label} {option.count && `(${option.count})`}
              </option>
            ))}
          </select>
        );

      case 'multiselect':
        return (
          <div className="space-y-2">
            {config.options?.map((option) => (
              <label key={option.value} className="flex items-center">
                <input
                  type="checkbox"
                  checked={Array.isArray(value) ? value.includes(option.value) : false}
                  onChange={(e) => {
                    const currentValues = Array.isArray(value) ? value : [];
                    if (e.target.checked) {
                      onChange([...currentValues, option.value]);
                    } else {
                      onChange(currentValues.filter(v => v !== option.value));
                    }
                  }}
                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <span className="ml-2 text-sm text-gray-700">
                  {option.label} {option.count && `(${option.count})`}
                </span>
              </label>
            ))}
          </div>
        );

      case 'date':
        return (
          <Input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value || null)}
            placeholder={config.placeholder}
          />
        );

      case 'daterange':
        return (
          <div className="space-y-2">
            <Input
              type="date"
              value={value?.start || ''}
              onChange={(e) => onChange({ ...value, start: e.target.value || null })}
              placeholder="Start date"
            />
            <Input
              type="date"
              value={value?.end || ''}
              onChange={(e) => onChange({ ...value, end: e.target.value || null })}
              placeholder="End date"
            />
          </div>
        );

      case 'number':
        return (
          <Input
            type="number"
            value={value || ''}
            onChange={(e) => onChange(e.target.value ? Number(e.target.value) : null)}
            placeholder={config.placeholder}
          />
        );

      case 'boolean':
        return (
          <select
            value={value === null ? '' : value ? 'true' : 'false'}
            onChange={(e) => {
              if (e.target.value === '') onChange(null);
              else onChange(e.target.value === 'true');
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          >
            <option value="">All {config.label}</option>
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {config.label}
      </label>
      {renderField()}
    </div>
  );
}

// Quick filter chips component
interface FilterChipProps {
  label: string;
  value: any;
  onRemove: () => void;
}

export function FilterChip({ label, value, onRemove }: FilterChipProps) {
  const displayValue = Array.isArray(value) 
    ? value.length > 0 ? `${value.length} selected` : ''
    : value;

  if (!displayValue) return null;

  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
      {label}: {displayValue}
      <button
        onClick={onRemove}
        className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full hover:bg-indigo-200 focus:outline-none"
      >
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  );
}

// Filter chips container
interface FilterChipsProps {
  filters: Array<{
    key: string;
    label: string;
    value: any;
    onRemove: () => void;
  }>;
  onClearAll: () => void;
  className?: string;
}

export function FilterChips({ filters, onClearAll, className }: FilterChipsProps) {
  const activeFilters = filters.filter(filter => 
    filter.value !== null && filter.value !== undefined && filter.value !== '' && 
    (Array.isArray(filter.value) ? filter.value.length > 0 : true)
  );

  if (activeFilters.length === 0) return null;

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {activeFilters.map((filter) => (
        <FilterChip
          key={filter.key}
          label={filter.label}
          value={filter.value}
          onRemove={filter.onRemove}
        />
      ))}
      <button
        onClick={onClearAll}
        className="text-sm text-indigo-600 hover:text-indigo-500 font-medium"
      >
        Clear all
      </button>
    </div>
  );
}
