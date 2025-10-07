'use client';

import { useState } from 'react';
import { useTodoStore } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, X } from 'lucide-react';
import { TodoFilters as TodoFiltersType } from '@/lib/types';

export function TodoFilters() {
  const { filters, setFilters, clearFilters } = useTodoStore();
  const [localFilters, setLocalFilters] = useState<TodoFiltersType>(filters);

  const handleApplyFilters = () => {
    setFilters(localFilters);
  };

  const handleClearFilters = () => {
    setLocalFilters({});
    clearFilters();
  };

  const hasActiveFilters = Object.values(filters).some(value => 
    value !== undefined && value !== ''
  );

  return (
    <Card className="bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-gray-900">
          <Filter className="h-5 w-5" />
          Filters
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search todos..."
                value={localFilters.search || ''}
                onChange={(e) => setLocalFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-10 text-gray-900 placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Status</label>
            <Select
              value={localFilters.completed?.toString() || ''}
              onValueChange={(value) => setLocalFilters(prev => ({ 
                ...prev, 
                completed: value === '' ? undefined : value === 'true' 
              }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="All todos" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All todos</SelectItem>
                <SelectItem value="false">Incomplete</SelectItem>
                <SelectItem value="true">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Sort By</label>
            <Select
              value={localFilters.sortBy || ''}
              onValueChange={(value) => setLocalFilters(prev => ({ 
                ...prev, 
                sortBy: value as 'createdAt' | 'title' | undefined 
              }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Default</SelectItem>
                <SelectItem value="createdAt">Created Date</SelectItem>
                <SelectItem value="title">Title</SelectItem>
              </SelectContent>
            </Select>
          </div> */}

          {/* <div className="space-y-2">
            <label className="text-sm font-medium text-gray-900">Order</label>
            <Select
              value={localFilters.sortOrder || ''}
              onValueChange={(value) => setLocalFilters(prev => ({ 
                ...prev, 
                sortOrder: value as 'asc' | 'desc' | undefined 
              }))}
            >
              <SelectTrigger>
                <SelectValue placeholder="Order" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">Default</SelectItem>
                <SelectItem value="asc">Ascending</SelectItem>
                <SelectItem value="desc">Descending</SelectItem>
              </SelectContent>
            </Select>
          </div> */}
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-2">
            <Button onClick={handleApplyFilters} size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
              Apply Filters
            </Button>
            {hasActiveFilters && (
              <Button onClick={handleClearFilters} variant="outline" size="sm" className="bg-secondary text-secondary-foreground hover:bg-secondary/80">
                <X className="h-4 w-4 mr-2" />
                Clear
              </Button>
            )}
          </div>
          {hasActiveFilters && (
            <p className="text-sm text-muted-foreground">
              {Object.values(filters).filter(v => v !== undefined && v !== '').length} filter(s) active
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
