import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Settings, Building2, Users, CreditCard } from 'lucide-react';

export const metadata = { title: 'Settings' };

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: {
      workspace: {
        include: {
          _count: { select: { members: true, projects: true } },
        },
      },
    },
  });

  if (!membership) redirect('/login');

  const ws = membership.workspace;

  return (
    <div className="max-w-4xl space-y-8 fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="h-6 w-6 text-[hsl(225,10%,50%)]" />
          Workspace Settings
        </h2>
        <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
          Manage your workspace configuration
        </p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-4 w-4 text-[hsl(250,87%,63%)]" />
              Workspace Info
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-xs text-[hsl(225,10%,45%)]">Name</label>
                <p className="text-sm font-medium text-white mt-1">{ws.name}</p>
              </div>
              <div>
                <label className="text-xs text-[hsl(225,10%,45%)]">Slug</label>
                <p className="text-sm font-mono text-[hsl(225,10%,60%)] mt-1">{ws.slug}</p>
              </div>
              <div>
                <label className="text-xs text-[hsl(225,10%,45%)]">Members</label>
                <p className="text-sm font-medium text-white mt-1">{ws._count.members}</p>
              </div>
              <div>
                <label className="text-xs text-[hsl(225,10%,45%)]">Projects</label>
                <p className="text-sm font-medium text-white mt-1">{ws._count.projects}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-[hsl(250,87%,63%)]" />
              Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-3">
              <Badge variant="brand">{ws.plan}</Badge>
              <span className="text-sm text-[hsl(225,10%,50%)]">
                {ws.plan === 'FREE' ? 'Upgrade for more features' : 'Current plan'}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-4 w-4 text-[hsl(250,87%,63%)]" />
              Your Role
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="success">{membership.role}</Badge>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
