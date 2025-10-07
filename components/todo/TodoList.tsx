'use client';

import { useState } from 'react';
import { useTodos } from '@/lib/hooks';
import { useTodoStore } from '@/lib/store';
import { TodoItem } from './TodoItem';
import { TodoFilters } from './TodoFilters';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Plus } from 'lucide-react';
import { Todo } from '@/lib/types';

interface TodoListProps {
  onAddTodo?: () => void;
  onEditTodo?: (todo: Todo) => void;
}

export function TodoList({ onAddTodo, onEditTodo }: TodoListProps) {
  const { filters } = useTodoStore();
  const { data: todos, isLoading, error, refetch } = useTodos(filters);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-8">
          <RefreshCw className="h-6 w-6 animate-spin" />
          <span className="ml-2">Loading todos...</span>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-8">
          <p className="text-destructive mb-4">Failed to load todos</p>
          <Button onClick={() => refetch()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Try Again
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6 bg-white w-full">
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold text-gray-900">To do</h2>
        <div className="flex items-center space-x-2">
          {onAddTodo && (
            <Button onClick={onAddTodo} size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Todo
            </Button>
          )}
        </div>
      </div>

      <TodoFilters />

      {todos && todos.length > 0 ? (
        <div className="space-y-3">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onEdit={onEditTodo}
            />
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-8 bg-white">
            <p className="text-muted-foreground mb-4">No todos found</p>
            {onAddTodo && (
              <Button onClick={onAddTodo}>
                <Plus className="h-4 w-4 mr-2" />
                Create your first todo
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
