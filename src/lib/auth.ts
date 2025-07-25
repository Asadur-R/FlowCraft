import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import GitHub from 'next-auth/providers/github';
import bcrypt from 'bcryptjs';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { prisma } from './prisma';
import { authConfig } from './auth.config';

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  providers: [
    GitHub({
      clientId: process.env.AUTH_GITHUB_ID,
      clientSecret: process.env.AUTH_GITHUB_SECRET,
    }),
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        const email = credentials.email as string;
        const password = credentials.password as string;

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.passwordHash) {
          return null;
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

        if (!isPasswordValid) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),
  ],
  events: {
    async createUser({ user }) {
      // Auto-create a personal workspace for new OAuth users
      if (user.id && user.email) {
        const slug = user.email.split('@')[0].toLowerCase().replace(/[^a-z0-9-]/g, '-');
        const existingWorkspace = await prisma.workspace.findUnique({
          where: { slug },
        });

        if (!existingWorkspace) {
          await prisma.workspace.create({
            data: {
              name: `${user.name || 'My'}'s Workspace`,
              slug: `${slug}-${Date.now().toString(36)}`,
              members: {
                create: {
                  userId: user.id,
                  role: 'OWNER',
                },
              },
              projects: {
                create: {
                  name: 'Default Project',
                  description: 'Your first project',
                },
              },
            },
          });
        }
      }
    },
  },
});
