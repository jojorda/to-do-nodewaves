import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi, todoApi, adminApi } from './api';
import { useAuthStore, useTodoStore } from './store';
import { 
  LoginCredentials, 
  RegisterCredentials, 
  CreateTodoData, 
  UpdateTodoData, 
  TodoFilters, 
  PaginationParams 
} from './types';

// Auth hooks
export const useLogin = () => {
  const queryClient = useQueryClient();
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      login(data.user, data.token);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  const { login } = useAuthStore();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      login(data.user, data.token);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useProfile = () => {
  const { isAuthenticated } = useAuthStore();
  
  return useQuery({
    queryKey: ['profile'],
    queryFn: authApi.getProfile,
    enabled: isAuthenticated,
  });
};

// Todo hooks
export const useTodos = (filters?: TodoFilters) => {
  const { setTodos } = useTodoStore();
  
  return useQuery({
    queryKey: ['todos', filters],
    queryFn: () => todoApi.getTodos(filters),
    onSuccess: (data) => {
      setTodos(data);
    },
  });
};

export const useTodo = (id: string) => {
  return useQuery({
    queryKey: ['todo', id],
    queryFn: () => todoApi.getTodo(id),
  });
};

export const useCreateTodo = () => {
  const queryClient = useQueryClient();
  const { addTodo } = useTodoStore();

  return useMutation({
    mutationFn: todoApi.createTodo,
    onSuccess: (data) => {
      addTodo(data);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useUpdateTodo = () => {
  const queryClient = useQueryClient();
  const { updateTodo } = useTodoStore();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateTodoData }) =>
      todoApi.updateTodo(id, data),
    onSuccess: (data) => {
      updateTodo(data.id, data);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useDeleteTodo = () => {
  const queryClient = useQueryClient();
  const { deleteTodo } = useTodoStore();

  return useMutation({
    mutationFn: todoApi.deleteTodo,
    onSuccess: (_, id) => {
      deleteTodo(id);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useToggleTodo = () => {
  const queryClient = useQueryClient();
  const { updateTodo } = useTodoStore();

  return useMutation({
    mutationFn: todoApi.toggleTodo,
    onSuccess: (data) => {
      updateTodo(data.id, data);
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

// Admin hooks
export const useAdminTodos = (params?: PaginationParams & TodoFilters) => {
  return useQuery({
    queryKey: ['admin', 'todos', params],
    queryFn: () => adminApi.getAllTodos(params),
  });
};

export const useAdminUsers = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ['admin', 'users', params],
    queryFn: () => adminApi.getAllUsers(params),
  });
};
