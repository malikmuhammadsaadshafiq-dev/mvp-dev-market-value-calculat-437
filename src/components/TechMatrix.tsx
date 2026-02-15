'use client';

import { cn } from "@/lib/utils";

interface Tech {
  id: string;
  name: string;
  category: string;
  demand: number;
  automationRisk: number;
}

interface TechMatrixProps {
  technologies: Tech[];
  selectedTechs: string[];
  onToggle: (techId: string) => void;
}

const CATEGORIES = [
  { id: 'frontend', name: 'Frontend' },
  { id: 'backend', name: 'Backend' },
  { id: 'cloud', name: 'Cloud & DevOps' },
  { id: 'ai', name: 'AI & Data' },
  { id: 'mobile', name: 'Mobile' },
];

export function TechMatrix({ technologies, selectedTechs, onToggle }: TechMatrixProps) {
  return (
    <div className="space-y-6">
      {CATEGORIES.map((category) => {
        const categoryTechs = technologies.filter((t) => t.category === category.id);
        if (categoryTechs.length === 0) return null;

        return (
          <div key={category.id} className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {category.name}
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {categoryTechs.map((tech) => {
                const isSelected = selectedTechs.includes(tech.id);
                const riskLevel = tech.automationRisk > 7 ? 'high' : tech.automationRisk > 4 ? 'medium' : 'low';
                
                return (
                  <button
                    key={tech.id}
                    onClick={() => onToggle(tech.id)}
                    className={cn(
                      "relative flex items-center gap-2 p-3 rounded-lg border text-left transition-all duration-150",
                      "hover:border-emerald-500/50 hover:bg-emerald-500/5",
                      isSelected 
                        ? "border-emerald-500 bg-emerald-500/10" 
                        : "border-slate-800 bg-slate-900/50",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500/50"
                    )}
                  >
                    <div className={cn(
                      "w-4 h-4 rounded border flex items-center justify-center transition-colors",
                      isSelected 
                        ? "bg-emerald-500 border-emerald-500" 
                        : "border-slate-600 bg-slate-800"
                    )}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-slate-200 truncate">
                        {tech.name}
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className={cn(
                          "text-[10px] px-1.5 py-0.5 rounded-full font-medium",
                          riskLevel === 'high' && "bg-red-500/20 text-red-400",
                          riskLevel === 'medium' && "bg-yellow-500/20 text-yellow-400",
                          riskLevel === 'low' && "bg-emerald-500/20 text-emerald-400"
                        )}>
                          {riskLevel === 'high' ? 'High Risk' : riskLevel === 'medium' ? 'Medium Risk' : 'Stable'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}