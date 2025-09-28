import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, Crown, Shield, Eye, UserCircle } from 'lucide-react';

export const metadata = { title: 'Team Management' };

const roleIcons: Record<string, React.ElementType> = {
  OWNER: Crown,
  ADMIN: Shield,
  MEMBER: UserCircle,
  VIEWER: Eye,
};

const roleColors: Record<string, 'success' | 'brand' | 'info' | 'default'> = {
  OWNER: 'success',
  ADMIN: 'brand',
  MEMBER: 'info',
  VIEWER: 'default',
};

export default async function TeamPage() {
  const session = await auth();
  if (!session?.user?.id) redirect('/login');

  const membership = await prisma.workspaceMember.findFirst({
    where: { userId: session.user.id },
    include: {
      workspace: {
        include: {
          members: {
            include: {
              user: {
                select: { id: true, name: true, email: true, image: true },
              },
            },
            orderBy: { joinedAt: 'asc' },
          },
        },
      },
    },
  });

  if (!membership) redirect('/login');

  const members = membership.workspace.members;

  return (
    <div className="max-w-4xl space-y-8 fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="h-6 w-6 text-[hsl(225,10%,50%)]" />
            Team Management
          </h2>
          <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
            {members.length} member{members.length !== 1 ? 's' : ''} in {membership.workspace.name}
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {members.map((member) => {
              const RoleIcon = roleIcons[member.role] || UserCircle;
              return (
                <div
                  key={member.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-[hsl(225,14%,8%)] border border-[hsl(225,10%,15%)]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(330,81%,60%)] flex items-center justify-center text-white text-sm font-bold">
                      {member.user.name?.charAt(0) || member.user.email.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">
                        {member.user.name || 'Unnamed'}
                        {member.userId === session.user?.id && (
                          <span className="text-xs text-[hsl(225,10%,42%)] ml-2">(you)</span>
                        )}
                      </p>
                      <p className="text-xs text-[hsl(225,10%,45%)]">{member.user.email}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Badge variant={roleColors[member.role]}>
                      <RoleIcon className="h-3 w-3 mr-1" />
                      {member.role}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
