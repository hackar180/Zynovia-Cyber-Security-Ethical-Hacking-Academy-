
import React from 'react';
import { Tool } from '../types';
import { Terminal, Info, Code } from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  return (
    <div className="cyber-card p-6 rounded-xl transition-all duration-300 group">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-sky-400 group-hover:text-sky-300">{tool.name}</h3>
        <span className="text-xs px-2 py-1 bg-sky-900/50 text-sky-300 border border-sky-800 rounded uppercase tracking-wider">
          {tool.category}
        </span>
      </div>
      
      <div className="space-y-4">
        <div className="flex gap-3">
          <Info className="w-5 h-5 text-slate-400 shrink-0" />
          <p className="text-slate-300 text-sm leading-relaxed">
            {tool.description}
          </p>
        </div>
        
        <div className="bg-slate-950/80 p-3 rounded border border-slate-800/50">
          <div className="flex items-center gap-2 mb-2">
            <Code className="w-4 h-4 text-sky-500" />
            <span className="text-xs font-semibold text-slate-400 uppercase">Usage Syntax</span>
          </div>
          <code className="text-xs text-sky-200 mono break-all">
            {tool.usage}
          </code>
        </div>
      </div>
    </div>
  );
};

export default ToolCard;
