'use client';

import { cn } from "@/lib/utils";

interface ResultsCardProps {
  marketValue: number;
  automationRisk: number;
  jobSecurity: number;
  salaryEstimate: number;
  isVisible: boolean;
}

export function ResultsCard({ marketValue, automationRisk, jobSecurity, salaryEstimate, isVisible }: ResultsCardProps) {
  if (!isVisible) return null;

  const getScoreColor = (score: number, type: 'good' | 'bad' = 'good') => {
    if (type === 'good') {
      if (score >= 80) return 'text-emerald-400';
      if (score >= 60) return 'text-cyan-400';
      if (score >= 40) return 'text-yellow-400';
      return 'text-red-400';
    } else {
      if (score <= 30) return 'text-emerald-400';
      if (score <= 50) return 'text-cyan-400';
      if (score <= 70) return 'text-yellow-400';
      return 'text-red-400';
    }
  };

  const getProgressColor = (score: number, type: 'good' | 'bad' = 'good') => {
    if (type === 'good') {
      if (score >= 80) return 'bg-emerald-500';
      if (score >= 60) return 'bg-cyan-500';
      if (score >= 40) return 'bg-yellow-500';
      return 'bg-red-500';
    } else {
      if (score <= 30) return 'bg-emerald-500';
      if (score <= 50) return 'bg-cyan-500';
      if (score <= 70) return 'bg-yellow-500';
      return 'bg-red-500';
    }
  };

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-100">Analysis Results</h3>
        <span className="text-xs text-slate-500">Updated just now</span>
      </div>

      <div className="grid gap-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Market Value Score</span>
            <span className={cn("text-2xl font-bold tabular-nums", getScoreColor(marketValue, 'good'))}>
              {marketValue}/100
            </span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-500 rounded-full", getProgressColor(marketValue, 'good'))}
              style={{ width: `${marketValue}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">
            Based on current demand for your selected technologies
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Automation Risk</span>
            <span className={cn("text-2xl font-bold tabular-nums", getScoreColor(automationRisk, 'bad'))}>
              {automationRisk}%
            </span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-500 rounded-full", getProgressColor(automationRisk, 'bad'))}
              style={{ width: `${automationRisk}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">
            Likelihood of AI/automation impacting these roles
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Job Security Index</span>
            <span className={cn("text-2xl font-bold tabular-nums", getScoreColor(jobSecurity, 'good'))}>
              {jobSecurity}/100
            </span>
          </div>
          <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-500 rounded-full", getProgressColor(jobSecurity, 'good'))}
              style={{ width: `${jobSecurity}%` }}
            />
          </div>
          <p className="text-xs text-slate-500">
            Composite score weighing demand against automation risk
          </p>
        </div>

        <div className="pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Estimated Salary Range</span>
            <span className="text-2xl font-bold text-emerald-400 tabular-nums">
              ${salaryEstimate.toLocaleString()}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Annual estimate based on location and experience multipliers
          </p>
        </div>
      </div>
    </div>
  );
}