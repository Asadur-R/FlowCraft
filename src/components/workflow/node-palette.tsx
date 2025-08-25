'use client';

import { NODE_TYPES, type NodeCategory } from '@/types/workflow';
import { cn } from '@/lib/utils';
import {
  Play, Webhook, Clock, Globe, Shuffle, Mail, Timer,
  FileText, Sparkles, Tags, GitBranch, Zap,
  ChevronDown,
} from 'lucide-react';
import { useState } from 'react';

const iconMap: Record<string, React.ElementType> = {
  Play, Webhook, Clock, Globe, Shuffle, Mail, Timer,
  FileText, Sparkles, Tags, GitBranch, Zap,
};

const categoryLabels: Record<NodeCategory, { label: string; description: string }> = {
  trigger: { label: 'Triggers', description: 'Start your workflow' },
  action: { label: 'Actions', description: 'Perform operations' },
  ai: { label: 'AI Nodes', description: 'AI-powered processing' },
  logic: { label: 'Logic', description: 'Control flow' },
};

const categoryOrder: NodeCategory[] = ['trigger', 'action', 'ai', 'logic'];

export function NodePalette() {
  const [expandedCategories, setExpandedCategories] = useState<Set<NodeCategory>>(
    new Set(categoryOrder)
  );

  const toggleCategory = (cat: NodeCategory) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const onDragStart = (event: React.DragEvent, nodeType: (typeof NODE_TYPES)[number]) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify(nodeType));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div className="w-64 border-r border-[hsl(225,10%,18%)] bg-[hsl(225,14%,9%)] overflow-y-auto">
      <div className="p-4 border-b border-[hsl(225,10%,18%)]">
        <h3 className="text-sm font-semibold text-white">Node Palette</h3>
        <p className="text-xs text-[hsl(225,10%,42%)] mt-1">
          Drag nodes onto the canvas
        </p>
      </div>

      <div className="p-3 space-y-2">
        {categoryOrder.map((category) => {
          const nodes = NODE_TYPES.filter((n) => n.category === category);
          const isExpanded = expandedCategories.has(category);
          const { label, description } = categoryLabels[category];

          return (
            <div key={category}>
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between rounded-lg px-3 py-2 text-left hover:bg-[hsl(225,12%,15%)] transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-[hsl(225,10%,60%)] uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="text-[10px] text-[hsl(225,10%,38%)]">{description}</p>
                </div>
                <ChevronDown
                  className={cn(
                    'h-3.5 w-3.5 text-[hsl(225,10%,42%)] transition-transform',
                    isExpanded && 'rotate-180'
                  )}
                />
              </button>

              {isExpanded && (
                <div className="mt-1 space-y-1 pl-1">
                  {nodes.map((nodeType) => {
                    const Icon = iconMap[nodeType.icon] || Zap;
                    return (
                      <div
                        key={nodeType.type}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 cursor-grab active:cursor-grabbing hover:bg-[hsl(225,12%,15%)] border border-transparent hover:border-[hsl(225,10%,20%)] transition-all group"
                        draggable
                        onDragStart={(e) => onDragStart(e, nodeType)}
                      >
                        <div
                          className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: nodeType.color + '20' }}
                        >
                          <Icon
                            className="h-3.5 w-3.5"
                            style={{ color: nodeType.color }}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[hsl(225,10%,70%)] group-hover:text-white transition-colors truncate">
                            {nodeType.label}
                          </p>
                          <p className="text-[10px] text-[hsl(225,10%,38%)] truncate">
                            {nodeType.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
