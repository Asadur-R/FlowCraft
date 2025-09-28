import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { Providers } from '@/components/providers';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'FlowCraft — AI-Powered Workflow Builder',
    template: '%s | FlowCraft',
  },
  description:
    'Build, automate, and optimize workflows with AI-powered nodes. Visual drag-and-drop builder with real-time execution monitoring.',
  keywords: ['workflow', 'automation', 'AI', 'no-code', 'SaaS'],
  authors: [{ name: 'FlowCraft' }],
  openGraph: {
    title: 'FlowCraft — AI-Powered Workflow Builder',
    description: 'Build, automate, and optimize workflows with AI.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[hsl(225,15%,6%)] font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
