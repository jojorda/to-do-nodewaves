'use client';

import { useAuthStore } from '@/lib/store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { LoginForm } from '@/components/auth/LoginForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare } from 'lucide-react';

export default function LoginPage() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSuccess = () => {
    // Navigation is now handled in LoginForm component
    // No need to redirect here as LoginForm handles it based on user role
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          {/* <div className="flex justify-center">
            <CheckSquare className="h-12 w-12 text-primary" />
          </div> */}
          <h1 className="text-4xl font-bold text-black font-poppins mb-5">Sign in</h1>

          <p className="text-muted-foreground">
            Just sign in if you have an account in here. Enjoy our Website.
          </p>
        </div>

        {/* Login Form */}
        <LoginForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}
