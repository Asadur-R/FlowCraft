export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[hsl(225,15%,6%)] via-[hsl(250,30%,12%)] to-[hsl(225,15%,6%)]">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[hsl(250,87%,63%)]/5 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[hsl(200,95%,60%)]/5 blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-[hsl(160,84%,39%)]/5 blur-3xl animate-pulse delay-500" />
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(hsl(0,0%,50%) 1px, transparent 1px), linear-gradient(90deg, hsl(0,0%,50%) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[hsl(250,87%,63%)] to-[hsl(200,95%,60%)] flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                </svg>
              </div>
              <span className="text-xl font-bold text-white">FlowCraft</span>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">
                <span className="gradient-text">Build workflows</span>
                <br />
                <span className="text-white">powered by AI</span>
              </h1>
              <p className="mt-4 text-lg text-[hsl(225,10%,55%)] max-w-md leading-relaxed">
                Visual drag-and-drop builder with AI nodes for summarization, 
                content generation, and classification. Execute asynchronously 
                with real-time monitoring.
              </p>
            </div>

            {/* Feature highlights */}
            <div className="space-y-4">
              {[
                { icon: '⚡', text: 'Queue-based async execution' },
                { icon: '🤖', text: 'AI-powered nodes (summarize, generate, classify)' },
                { icon: '📊', text: 'Real-time logs & analytics' },
                { icon: '👥', text: 'Team collaboration & RBAC' },
              ].map((feature) => (
                <div key={feature.text} className="flex items-center gap-3 text-[hsl(225,10%,50%)]">
                  <span className="text-lg">{feature.icon}</span>
                  <span className="text-sm">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-[hsl(225,10%,35%)]">
            © 2025 FlowCraft. Built with Next.js, Prisma & React Flow.
          </p>
        </div>
      </div>

      {/* Right panel - Auth form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-[hsl(225,15%,6%)]">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  );
}
