'use client';

import { useAuthStore } from '@/lib/store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TodoList } from '@/components/todo/TodoList';
import { TodoForm } from '@/components/todo/TodoForm';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LogOut, User, Settings } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r">
        <div className="h-full flex flex-col justify-between px-4 py-6">
          <div>
            <h1 className="text-2xl font-bold mb-6 text-gray-700">Nodewave</h1>
            <p className="text-sm text-muted-foreground mb-8 bg-gray-200 p-2 rounded-md ml-4">
              To do
            </p>
  
            {user?.role === 'admin' && (
              <Link href="/admin">
                <Button className="w-full mb-4 bg-secondary text-secondary-foreground hover:bg-secondary/80">
                  <Settings className="h-4 w-4 mr-2" />
                  Admin
                </Button>
              </Link>
            )}
          </div>
  
          <div>
            <Button
              className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/80"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </aside>
  
      {/* Right section (Navbar + Main Content) */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <nav className="h-16 border-b px-6 flex items-center justify-between bg-white">
          <span className="text-lg font-medium"></span>
          <span className="text-sm text-muted-foreground">
            Hello, {user?.name}
          </span>
        </nav>
  
        {/* Main Content */}
        <main className="flex-1 p-8 w-full">
          {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-8"> */}
            {/* Todo Form (optional) */}
            <div className="lg:col-span-1">
              <TodoForm />
            </div>
  
            {/* Todo List */}
            <div className="lg:col-span-2 w-full bg-red-500">
              <TodoList />
            </div>
          {/* </div> */}
        </main>
      </div>
    </div>
  );
  
  
}
