'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, ExternalLink } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError('Invalid email or password');
      } else {
        router.push('/workflows');
        router.refresh();
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGitHubSignIn = () => {
    signIn('github', { callbackUrl: '/workflows' });
  };

  return (
    <div className="space-y-8 fade-in">
      {/* Mobile logo */}
      <div className="lg:hidden flex items-center gap-3 justify-center mb-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(200,95%,60%)] flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
          </svg>
        </div>
        <span className="text-xl font-bold text-white">FlowCraft</span>
      </div>

      <div className="text-center lg:text-left">
        <h2 className="text-2xl font-bold text-white">Welcome back</h2>
        <p className="mt-2 text-sm text-[hsl(225,10%,55%)]">
          Sign in to your account to continue building workflows
        </p>
      </div>

      {/* GitHub OAuth */}
      <Button
        variant="outline"
        size="lg"
        className="w-full"
        onClick={handleGitHubSignIn}
        type="button"
      >
        <ExternalLink className="h-5 w-5" />
        Continue with GitHub
      </Button>

      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[hsl(225,10%,18%)]" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-[hsl(225,15%,6%)] px-3 text-[hsl(225,10%,42%)]">
            or continue with email
          </span>
        </div>
      </div>

      {/* Email/Password form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<Mail className="h-4 w-4" />}
          required
          id="login-email"
        />

        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="h-4 w-4" />}
          error={error}
          required
          id="login-password"
        />

        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm text-[hsl(225,10%,50%)]">
        Don&apos;t have an account?{' '}
        <Link
          href="/register"
          className="text-[hsl(250,87%,63%)] hover:text-[hsl(250,87%,70%)] font-medium transition-colors"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}
