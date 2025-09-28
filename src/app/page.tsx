import Link from 'next/link';
import { Zap, Workflow, Sparkles, BarChart3, Users, ArrowRight, Play } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[hsl(225,15%,6%)]">
      {/* Navbar */}
      <nav className="border-b border-[hsl(225,10%,18%)] bg-[hsl(225,14%,9%)]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(200,95%,60%)] flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-bold text-white">FlowCraft</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-[hsl(225,10%,60%)] hover:text-white transition-colors">
              Sign In
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-[hsl(250,87%,63%)] px-4 py-2 text-sm font-medium text-white hover:bg-[hsl(250,87%,70%)] transition-colors"
            >
              Get Started <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] rounded-full bg-[hsl(250,87%,63%)]/5 blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-[hsl(200,95%,60%)]/5 blur-[80px]" />
        </div>
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(hsl(0,0%,50%) 1px, transparent 1px), linear-gradient(90deg, hsl(0,0%,50%) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative max-w-7xl mx-auto px-6 py-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[hsl(250,87%,63%)]/20 bg-[hsl(250,87%,63%)]/5 px-4 py-1.5 text-xs font-medium text-[hsl(250,87%,70%)] mb-8">
            <Sparkles className="h-3 w-3" /> AI-Powered Workflow Automation
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto leading-[1.1]">
            <span className="gradient-text">Build workflows</span>
            <br />
            <span className="text-white">powered by AI</span>
          </h1>

          <p className="mt-6 text-lg text-[hsl(225,10%,50%)] max-w-2xl mx-auto leading-relaxed">
            Visual drag-and-drop builder with AI nodes for summarization, content generation,
            and classification. Execute asynchronously with real-time monitoring.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[hsl(250,87%,63%)] px-6 py-3 text-base font-medium text-white hover:bg-[hsl(250,87%,70%)] transition-all shadow-xl shadow-[hsl(250,87%,63%)]/20 hover:shadow-2xl hover:shadow-[hsl(250,87%,63%)]/30 hover:-translate-y-0.5"
            >
              Start Building <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl border border-[hsl(225,10%,18%)] px-6 py-3 text-base font-medium text-white hover:bg-[hsl(225,12%,15%)] transition-all"
            >
              <Play className="h-4 w-4" /> View Demo
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center text-white mb-4">Everything you need</h2>
        <p className="text-center text-[hsl(225,10%,50%)] mb-16 max-w-lg mx-auto">
          A complete workflow automation platform built for modern teams
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { icon: Workflow, title: 'Visual Builder', desc: 'Drag-and-drop canvas with custom trigger, action, and AI nodes', color: 'from-[hsl(250,87%,63%)] to-[hsl(280,80%,60%)]' },
            { icon: Sparkles, title: 'AI Nodes', desc: 'Summarize, generate, and classify with swappable AI providers', color: 'from-[hsl(38,92%,50%)] to-[hsl(45,90%,55%)]' },
            { icon: Play, title: 'Async Execution', desc: 'Queue-based processing with retry, logging, and failure handling', color: 'from-[hsl(160,84%,39%)] to-[hsl(170,80%,45%)]' },
            { icon: BarChart3, title: 'Analytics', desc: 'Real-time metrics, execution logs, and performance monitoring', color: 'from-[hsl(210,100%,60%)] to-[hsl(230,90%,65%)]' },
            { icon: Users, title: 'Team Collaboration', desc: 'Multi-tenant workspaces with role-based access control', color: 'from-[hsl(330,81%,60%)] to-[hsl(350,80%,55%)]' },
            { icon: Zap, title: 'Webhooks & API', desc: 'Trigger workflows externally via webhooks or REST API', color: 'from-[hsl(0,84%,60%)] to-[hsl(20,90%,55%)]' },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-[hsl(225,10%,18%)] bg-[hsl(225,12%,10%)] p-6 card-hover"
            >
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                <feature.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-base font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-[hsl(225,10%,50%)] leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[hsl(225,10%,18%)] py-8">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-[hsl(250,87%,63%)]" />
            <span className="text-sm font-semibold text-[hsl(225,10%,50%)]">FlowCraft</span>
          </div>
          <p className="text-xs text-[hsl(225,10%,35%)]">
            Built with Next.js, React Flow, Prisma & BullMQ
          </p>
        </div>
      </footer>
    </div>
  );
}
