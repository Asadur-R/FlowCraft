'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Key, Plus } from 'lucide-react';

export default function ApiKeysPage() {
  return (
    <div className="max-w-4xl space-y-8 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Key className="h-6 w-6 text-[hsl(225,10%,50%)]" />
            API Keys
          </h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            Manage API keys for external integrations
          </p>
        </div>
        <Button><Plus className="h-4 w-4" />Create Key</Button>
      </div>

      <Card>
        <CardHeader><CardTitle>Your API Keys</CardTitle></CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <Key className="h-10 w-10 text-[hsl(225,10%,30%)] mx-auto mb-3" />
            <p className="text-sm text-[hsl(225,10%,50%)]">No API keys yet</p>
            <p className="text-xs text-[hsl(225,10%,38%)] mt-1">Create a key to trigger workflows programmatically</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>API Usage</CardTitle></CardHeader>
        <CardContent>
          <pre className="rounded-lg bg-[hsl(225,14%,8%)] border border-[hsl(225,10%,15%)] p-4 font-mono text-xs text-[hsl(225,10%,60%)] overflow-x-auto">
{`curl -X POST https://your-app.vercel.app/api/workflows/{id}/execute \\
  -H "Authorization: Bearer fc_your_api_key" \\
  -H "Content-Type: application/json" \\
  -d '{"triggerData": {"key": "value"}}'`}
          </pre>
        </CardContent>
      </Card>
    </div>
  );
}
