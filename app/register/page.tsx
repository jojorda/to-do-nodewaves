'use client';

import { useAuthStore } from '@/lib/store';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckSquare } from 'lucide-react';

export default function RegisterPage() {
  const { isAuthenticated } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/');
    }
  }, [isAuthenticated, router]);

  const handleSuccess = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          {/* <div className="flex justify-center">
            <CheckSquare className="h-12 w-12 text-primary" />
          </div> */}
          <h1 className="text-4xl font-bold text-black font-poppins mb-5">Register</h1>

          <p className="text-muted-foreground">
            Let’s Sign up first for enter into Square Website. Uh She Up!
          </p>
        </div>

        {/* Register Form */}
        <RegisterForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
}
