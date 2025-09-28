'use client';

import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LayoutTemplate, Sparkles, Globe, FileText, Tags, Mail, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const templates = [
  {
    name: 'Content Summarizer',
    description: 'Fetch a webpage and summarize its content using AI',
    category: 'AI',
    icon: FileText,
    nodes: 3,
    color: 'from-[hsl(38,92%,50%)] to-[hsl(45,90%,55%)]',
  },
  {
    name: 'Sentiment Analyzer',
    description: 'Classify customer feedback as positive, negative, or neutral',
    category: 'AI',
    icon: Tags,
    nodes: 2,
    color: 'from-[hsl(330,81%,60%)] to-[hsl(350,80%,55%)]',
  },
  {
    name: 'API Monitor',
    description: 'Check API health and send alerts on failures',
    category: 'Integration',
    icon: Globe,
    nodes: 4,
    color: 'from-[hsl(210,100%,60%)] to-[hsl(230,90%,65%)]',
  },
  {
    name: 'Email Generator',
    description: 'Generate personalized emails from templates using AI',
    category: 'AI',
    icon: Mail,
    nodes: 3,
    color: 'from-[hsl(160,84%,39%)] to-[hsl(170,80%,45%)]',
  },
  {
    name: 'Data Pipeline',
    description: 'Fetch, transform, and store data from external APIs',
    category: 'Integration',
    icon: Sparkles,
    nodes: 5,
    color: 'from-[hsl(250,87%,63%)] to-[hsl(280,80%,60%)]',
  },
];

export default function TemplatesPage() {
  return (
    <div className="space-y-6 fade-in">
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <LayoutTemplate className="h-6 w-6 text-[hsl(225,10%,50%)]" />
          Workflow Templates
        </h2>
        <p className="text-sm text-[hsl(225,10%,55%)] mt-1">
          Start from a pre-built template and customize it
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((tmpl) => (
          <Card key={tmpl.name} hover className="group">
            <div className="flex items-start gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${tmpl.color} flex items-center justify-center`}>
                <tmpl.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-white">{tmpl.name}</h3>
                <Badge className="mt-1">{tmpl.category}</Badge>
              </div>
            </div>
            <p className="text-xs text-[hsl(225,10%,50%)] mb-4">{tmpl.description}</p>
            <div className="flex items-center justify-between pt-3 border-t border-[hsl(225,10%,15%)]">
              <span className="text-xs text-[hsl(225,10%,42%)]">{tmpl.nodes} nodes</span>
              <span className="flex items-center gap-1 text-xs text-[hsl(250,87%,63%)] opacity-0 group-hover:opacity-100 transition-opacity">
                Use template <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
