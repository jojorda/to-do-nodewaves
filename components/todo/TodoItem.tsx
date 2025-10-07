'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import { useDeleteTodo, useToggleTodo } from '@/lib/hooks';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { Trash2, Edit, Check, X } from 'lucide-react';
import { Todo } from '@/lib/types';

interface TodoItemProps {
  todo: Todo;
  onEdit?: (todo: Todo) => void;
}

export function TodoItem({ todo, onEdit }: TodoItemProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const deleteTodoMutation = useDeleteTodo();
  const toggleTodoMutation = useToggleTodo();

  const handleToggle = async () => {
    try {
      await toggleTodoMutation.mutateAsync(todo.id);
      toast.success(`Todo ${todo.completed ? 'marked as incomplete' : 'marked as complete'}!`);
    } catch (error: any) {
      toast.error('Failed to update todo');
    }
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this todo?')) return;
    
    setIsDeleting(true);
    try {
      await deleteTodoMutation.mutateAsync(todo.id);
      toast.success('Todo deleted successfully!');
    } catch (error: any) {
      toast.error('Failed to delete todo');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Card className={`transition-all duration-200 ${todo.completed ? 'opacity-75' : ''}`}>
      <CardHeader className="pb-3 bg-white">
        <div className="flex items-start justify-between">
        <div className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <div className="grid grid-cols-3 bg-gray-300 px-4 py-2 font-semibold">
          <div className="text-gray-900">Name</div>
          <div className="text-gray-900">To do</div>
          <div className="text-gray-900">Status</div>
        </div>

            <div className="divide-y">
              <div className="grid grid-cols-3 items-center px-4 py-3">
                <div className="flex items-center space-x-3">

                  <span className={`${todo.completed ? 'line-through text-muted-foreground text-gray-900' : 'text-gray-900'}`}>
                    {todo.title}
                  </span>
                </div>
                <div className={`${todo.completed ? 'line-through text-muted-foreground text-gray-900' : 'text-gray-900'}`}>
                  {todo.description || '-'}
                </div>
                <div>
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm ${
                      todo.completed ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  >
                    {todo.completed ? 'Success' : 'Pending'}
                  </span>
                </div>
              </div>
            </div>
          </div>

      
        </div>
      </CardHeader>
      
    </Card>
  );
}
