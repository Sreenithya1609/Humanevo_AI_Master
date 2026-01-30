
"use client";

import { useState } from 'react';
import { useAuth } from '@/src/contexts/AuthContext';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/src/components/ui/card';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface SignInFormProps {
  onSwitchToSignUp: () => void;
}

export function SignInForm({ onSwitchToSignUp }: SignInFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await login(email, password);
      
      if (success) {
        toast.success('Welcome back!');
      } else {
        toast.error('Invalid email or password');
      }
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-md bg-gray-900 text-white shadow-lg">
  <CardHeader className="space-y-1">
    <CardTitle className="text-2xl font-bold text-white">Sign In</CardTitle>
    <CardDescription className="text-gray-300">
      Enter your credentials to access your account
    </CardDescription>
  </CardHeader>
  <form onSubmit={handleSubmit}>
    <CardContent className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email" className="text-gray-200">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          required
          className="bg-gray-800 text-white placeholder-gray-400 border-gray-700"
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password" className="text-gray-200">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          required
          className="bg-gray-800 text-white placeholder-gray-400 border-gray-700"
        />
      </div>
    </CardContent>
    <CardFooter className="flex flex-col space-y-4">
      <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Signing in...
          </>
        ) : (
          'Sign In'
        )}
      </Button>
      <div className="text-sm text-center text-gray-400">
        Don't have an account?{' '}
        <button
          type="button"
          onClick={onSwitchToSignUp}
          className="text-blue-500 hover:underline font-medium"
        >
          Sign up
        </button>
      </div>
    </CardFooter>
  </form>
</Card>

  );
}
