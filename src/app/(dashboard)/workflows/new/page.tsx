'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ArrowLeft, Workflow, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function NewWorkflowPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [triggerType, setTriggerType] = useState('MANUAL');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Workflow name is required');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // Get user's first project
      const projectsRes = await fetch('/api/workflows');
      const projectData = await projectsRes.json();

      // Use the first available project or create workflow via a simplified endpoint
      const res = await fetch('/api/workflows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description,
          triggerType,
          projectId: 'auto', // Will be resolved server-side
          definition: { nodes: [], edges: [] },
        }),
      });

      if (res.ok) {
        const data = await res.json();
        router.push(`/workflows/${data.data.id}/editor`);
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to create workflow');
      }
    } catch {
      setError('Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const triggerOptions = [
    { value: 'MANUAL', label: 'Manual', description: 'Trigger manually from the dashboard', icon: '▶️' },
    { value: 'WEBHOOK', label: 'Webhook', description: 'Trigger via HTTP webhook URL', icon: '🔗' },
    { value: 'SCHEDULE', label: 'Schedule', description: 'Trigger on a cron schedule', icon: '⏰' },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-8 fade-in">
      <div className="flex items-center gap-4">
        <Link
          href="/workflows"
          className="flex items-center justify-center w-10 h-10 rounded-lg border border-[hsl(225,10%,18%)] text-[hsl(225,10%,50%)] hover:text-white hover:bg-[hsl(225,12%,15%)] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            Create Workflow
            <Sparkles className="h-5 w-5 text-[hsl(38,92%,50%)]" />
          </h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            Set up the basics, then build in the visual editor
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-lg bg-[hsl(0,84%,60%)]/10 border border-[hsl(0,84%,60%)]/20 p-3 text-sm text-[hsl(0,84%,65%)]">
          {error}
        </div>
      )}

      <form onSubmit={handleCreate} className="space-y-6">
        <Card>
          <div className="space-y-4">
            <Input
              label="Workflow Name"
              placeholder="e.g., Customer Feedback Analyzer"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<Workflow className="h-4 w-4" />}
              required
            />

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-[hsl(225,10%,60%)]">Description</label>
              <textarea
                placeholder="What does this workflow do?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="flex w-full rounded-lg border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] px-3 py-2 text-sm text-[hsl(0,0%,95%)] placeholder:text-[hsl(225,10%,42%)] hover:border-[hsl(225,10%,25%)] focus:border-[hsl(250,87%,63%)] focus:outline-none focus:ring-1 focus:ring-[hsl(250,87%,63%)] transition-all"
              />
            </div>
          </div>
        </Card>

        <Card>
          <h3 className="text-sm font-semibold text-white mb-4">Trigger Type</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {triggerOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setTriggerType(option.value)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${
                  triggerType === option.value
                    ? 'border-[hsl(250,87%,63%)] bg-[hsl(250,87%,63%)]/5'
                    : 'border-[hsl(225,10%,18%)] hover:border-[hsl(225,10%,25%)] bg-[hsl(225,12%,10%)]'
                }`}
              >
                <span className="text-lg">{option.icon}</span>
                <p className="text-sm font-medium text-white mt-2">{option.label}</p>
                <p className="text-xs text-[hsl(225,10%,45%)] mt-1">{option.description}</p>
              </button>
            ))}
          </div>
        </Card>

        <div className="flex items-center justify-end gap-3">
          <Link href="/workflows">
            <Button type="button" variant="ghost">Cancel</Button>
          </Link>
          <Button type="submit" isLoading={isLoading}>
            Create & Open Editor
          </Button>
        </div>
      </form>
    </div>
  );
}
