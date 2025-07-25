'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Lock, User, Building2 } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    workspaceName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrors({});

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setErrors({ general: data.error || 'Registration failed' });
        }
        return;
      }

      // Auto sign in after registration
      const { signIn } = await import('next-auth/react');
      const result = await signIn('credentials', {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.ok) {
        router.push('/workflows');
        router.refresh();
      }
    } catch {
      setErrors({ general: 'Something went wrong. Please try again.' });
    } finally {
      setIsLoading(false);
    }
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
        <h2 className="text-2xl font-bold text-white">Create your account</h2>
        <p className="mt-2 text-sm text-[hsl(225,10%,55%)]">
          Start building AI-powered workflows in minutes
        </p>
      </div>

      {errors.general && (
        <div className="rounded-lg bg-[hsl(0,84%,60%)]/10 border border-[hsl(0,84%,60%)]/20 p-3 text-sm text-[hsl(0,84%,65%)] slide-in-up">
          {errors.general}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          name="name"
          placeholder="John Doe"
          value={formData.name}
          onChange={handleChange}
          icon={<User className="h-4 w-4" />}
          error={errors.name}
          required
          id="register-name"
        />

        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={formData.email}
          onChange={handleChange}
          icon={<Mail className="h-4 w-4" />}
          error={errors.email}
          required
          id="register-email"
        />

        <Input
          label="Password"
          name="password"
          type="password"
          placeholder="Min. 8 characters"
          value={formData.password}
          onChange={handleChange}
          icon={<Lock className="h-4 w-4" />}
          error={errors.password}
          required
          id="register-password"
        />

        <Input
          label="Workspace Name"
          name="workspaceName"
          placeholder="My Company"
          value={formData.workspaceName}
          onChange={handleChange}
          icon={<Building2 className="h-4 w-4" />}
          error={errors.workspaceName}
          id="register-workspace"
        />
        <p className="text-xs text-[hsl(225,10%,42%)] -mt-2">
          Optional — we&apos;ll create a default workspace if left empty
        </p>

        <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
          Create Account
        </Button>
      </form>

      <p className="text-center text-sm text-[hsl(225,10%,50%)]">
        Already have an account?{' '}
        <Link
          href="/login"
          className="text-[hsl(250,87%,63%)] hover:text-[hsl(250,87%,70%)] font-medium transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
