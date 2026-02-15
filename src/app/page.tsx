'use client';

import { useState, useEffect } from 'react';
import { TechMatrix } from '@/components/TechMatrix';
import { ResultsCard } from '@/components/ResultsCard';
import { Toast } from '@/components/Toast';
import { cn } from '@/lib/utils';

interface Tech {
  id: string;
  name: string;
  category: string;
  demand: number;
  automationRisk: number;
}

interface Calculation {
  id: string;
  name: string;
  date: string;
  technologies: string[];
  location: string;
  experienceLevel: string;
  marketValue: number;
  automationRisk: number;
  jobSecurity: number;
  salaryEstimate: number;
}

const TECHNOLOGIES: Tech[] = [
  { id: 'react', name: 'React', category: 'frontend', demand: 9, automationRisk: 4 },
  { id: 'typescript', name: 'TypeScript', category: 'frontend', demand: 9, automationRisk: 3 },
  { id: 'nextjs', name: 'Next.js', category: 'frontend', demand: 8, automationRisk: 5 },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'frontend', demand: 7, automationRisk: 8 },
  { id: 'vue', name: 'Vue.js', category: 'frontend', demand: 7, automationRisk: 5 },
  { id: 'node', name: 'Node.js', category: 'backend', demand: 8, automationRisk: 5 },
  { id: 'python', name: 'Python', category: 'backend', demand: 10, automationRisk: 6 },
  { id: 'go', name: 'Go', category: 'backend', demand: 8, automationRisk: 3 },
  { id: 'rust', name: 'Rust', category: 'backend', demand: 7, automationRisk: 2 },
  { id: 'postgresql', name: 'PostgreSQL', category: 'backend', demand: 8, automationRisk: 3 },
  { id: 'mongodb', name: 'MongoDB', category: 'backend', demand: 7, automationRisk: 4 },
  { id: 'graphql', name: 'GraphQL', category: 'backend', demand: 6, automationRisk: 7 },
  { id: 'aws', name: 'AWS', category: 'cloud', demand: 9, automationRisk: 4 },
  { id: 'docker', name: 'Docker', category: 'cloud', demand: 8, automationRisk: 5 },
  { id: 'kubernetes', name: 'Kubernetes', category: 'cloud', demand: 7, automationRisk: 6 },
  { id: 'terraform', name: 'Terraform', category: 'cloud', demand: 7, automationRisk: 6 },
  { id: 'openai', name: 'OpenAI API', category: 'ai', demand: 9, automationRisk: 9 },
  { id: 'langchain', name: 'LangChain', category: 'ai', demand: 8, automationRisk: 9 },
  { id: 'tensorflow', name: 'TensorFlow', category: 'ai', demand: 7, automationRisk: 7 },
  { id: 'pytorch', name: 'PyTorch', category: 'ai', demand: 7, automationRisk: 7 },
  { id: 'react-native', name: 'React Native', category: 'mobile', demand: 7, automationRisk: 6 },
  { id: 'flutter', name: 'Flutter', category: 'mobile', demand: 6, automationRisk: 7 },
  { id: 'swift', name: 'Swift', category: 'mobile', demand: 7, automationRisk: 4 },
  { id: 'kotlin', name: 'Kotlin', category: 'mobile', demand: 7, automationRisk: 5 },
];

const LOCATION_MULTIPLIERS: Record<string, { multiplier: number; label: string }> = {
  'us-canada': { multiplier: 1.5, label: 'US / Canada' },
  'western-europe': { multiplier: 1.3, label: 'Western Europe' },
  'eastern-europe': { multiplier: 0.8, label: 'Eastern Europe' },
  'asia': { multiplier: 0.7, label: 'Asia Pacific' },
  'latin-america': { multiplier: 0.6, label: 'Latin America' },
  'remote-global': { multiplier: 1.0, label: 'Remote / Global' },
};

const EXPERIENCE_MULTIPLIERS: Record<string, { multiplier: number; label: string }> = {
  'junior': { multiplier: 0.8, label: 'Junior (0-2 years)' },
  'mid': { multiplier: 1.0, label: 'Mid-level (3-5 years)' },
  'senior': { multiplier: 1.3, label: 'Senior (6-10 years)' },
  'staff': { multiplier: 1.6, label: 'Staff+ (10+ years)' },
};

const INITIAL_DATA: Calculation[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    date: '2024-03-15',
    technologies: ['React', 'TypeScript', 'Node.js'],
    location: 'us-canada',
    experienceLevel: 'senior',
    marketValue: 92,
    automationRisk: 35,
    jobSecurity: 88,
    salaryEstimate: 165000
  },
  {
    id: '2',
    name: 'Jordan Chen',
    date: '2024-03-14',
    technologies: ['Python', 'AWS', 'Docker'],
    location: 'remote-global',
    experienceLevel: 'mid',
    marketValue: 85,
    automationRisk: 45,
    jobSecurity: 78,
    salaryEstimate: 98000
  },
  {
    id: '3',
    name: 'Morgan Smith',
    date: '2024-03-13',
    technologies: ['Next.js', 'PostgreSQL', 'Tailwind CSS'],
    location: 'western-europe',
    experienceLevel: 'junior',
    marketValue: 68,
    automationRisk: 62,
    jobSecurity: 55,
    salaryEstimate: 52000
  },
  {
    id: '4',
    name: 'Casey Lee',
    date: '2024-03-12',
    technologies: ['Rust', 'Go', 'Kubernetes'],
    location: 'us-canada',
    experienceLevel: 'senior',
    marketValue: 95,
    automationRisk: 25,
    jobSecurity: 94,
    salaryEstimate: 185000
  },
  {
    id: '5',
    name: 'Taylor Wong',
    date: '2024-03-11',
    technologies: ['React Native', 'TypeScript', 'GraphQL'],
    location: 'asia',
    experienceLevel: 'mid',
    marketValue: 72,
    automationRisk: 58,
    jobSecurity: 62,
    salaryEstimate: 68000
  },
  {
    id: '6',
    name: 'Sam Johnson',
    date: '2024-03-10',
    technologies: ['Python', 'LangChain', 'OpenAI API'],
    location: 'us-canada',
    experienceLevel: 'mid',
    marketValue: 88,
    automationRisk: 85,
    jobSecurity: 45,
    salaryEstimate: 142000
  },
  {
    id: '7',
    name: 'Riley Patel',
    date: '2024-03-09',
    technologies: ['AWS', 'Docker', 'Kubernetes', 'Terraform'],
    location: 'western-europe',
    experienceLevel: 'senior',
    marketValue: 90,
    automationRisk: 40,
    jobSecurity: 85,
    salaryEstimate: 138000
  },
  {
    id: '8',
    name: 'Quinn Martinez',
    date: '2024-03-08',
    technologies: ['Node.js', 'MongoDB', 'React'],
    location: 'latin-america',
    experienceLevel: 'junior',
    marketValue: 65,
    automationRisk: 48,
    jobSecurity: 68,
    salaryEstimate: 42000
  },
  {
    id: '9',
    name: 'Avery Kim',
    date: '2024-03-07',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    location: 'asia',
    experienceLevel: 'mid',
    marketValue: 70,
    automationRisk: 65,
    jobSecurity: 58,
    salaryEstimate: 72000
  },
  {
    id: '10',
    name: 'Blake Thompson',
    date: '2024-03-06',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL'],
    location: 'us-canada',
    experienceLevel: 'senior',
    marketValue: 89,
    automationRisk: 38,
    jobSecurity: 86,
    salaryEstimate: 158000
  },
  {
    id: '11',
    name: 'Charlie Davis',
    date: '2024-03-05',
    technologies: ['Go', 'Rust', 'AWS'],
    location: 'remote-global',
    experienceLevel: 'staff',
    marketValue: 96,
    automationRisk: 22,
    jobSecurity: 96,
    salaryEstimate: 195000
  },
  {
    id: '12',
    name: 'Drew Wilson',
    date: '2024-03-04',
    technologies: ['Python', 'TensorFlow', 'AWS'],
    location: 'us-canada',
    experienceLevel: 'mid',
    marketValue: 87,
    automationRisk: 72,
    jobSecurity: 52,
    salaryEstimate: 135000
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState('calculator');
  const [calculations, setCalculations] = useState<Calculation[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{message: string; type: 'success' | 'error'} | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [darkMode, setDarkMode] = useState(true);
  const [userName, setUserName] = useState('');
  
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [location, setLocation] = useState('us-canada');
  const [experience, setExperience] = useState('mid');
  const [calcName, setCalcName] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  
  const [currentResult, setCurrentResult] = useState<{
    marketValue: number;
    automationRisk: number;
    jobSecurity: number;
    salaryEstimate: number;
  } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('devMarketCalculations');
    const savedTheme = localStorage.getItem('devMarketDarkMode');
    const savedUser = localStorage.getItem('devMarketUser');
    
    if (saved) {
      try {
        setCalculations(JSON.parse(saved));
      } catch {
        setCalculations(INITIAL_DATA);
      }
    } else {
      setCalculations(INITIAL_DATA);
    }
    
    if (savedTheme) setDarkMode(savedTheme === 'true');
    if (savedUser) setUserName(savedUser);
    
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    localStorage.setItem('devMarketCalculations', JSON.stringify(calculations));
  }, [calculations]);
  
  useEffect(() => {
    localStorage.setItem('devMarketDarkMode', String(darkMode));
  }, [darkMode]);
  
  useEffect(() => {
    localStorage.setItem('devMarketUser', userName);
  }, [userName]);

  const handleTechToggle = (techId: string) => {
    setSelectedTechs(prev => 
      prev.includes(techId) 
        ? prev.filter(id => id !== techId)
        : [...prev, techId]
    );
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    
    if (selectedTechs.length === 0) {
      errors.techs = 'Select at least one technology';
    }
    if (!calcName.trim()) {
      errors.name = 'Enter your name or identifier';
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    setFormErrors({});
    
    const selectedTechData = TECHNOLOGIES.filter(t => selectedTechs.includes(t.id));
    const avgDemand = selectedTechData.reduce((sum, t) => sum + t.demand, 0) / selectedTechData.length;
    const avgAutomation = selectedTechData.reduce((sum, t) => sum + t.automationRisk, 0) / selectedTechData.length;
    
    const locMult = LOCATION_MULTIPLIERS[location].multiplier;
    const expMult = EXPERIENCE_MULTIPLIERS[experience].multiplier;
    
    const marketValue = Math.min(100, Math.round((avgDemand * 10) * expMult));
    const automationRisk = Math.min(100, Math.round(avgAutomation * 10));
    const jobSecurity = Math.max(0, Math.min(100, Math.round(100 - (automationRisk * 0.8) + (avgDemand * 3))));
    
    const baseSalary = 60000;
    const skillPremium = selectedTechData.reduce((sum, t) => sum + (t.demand * 1200), 0);
    const salaryEstimate = Math.round((baseSalary * locMult * expMult) + skillPremium);
    
    const result = {
      marketValue,
      automationRisk,
      jobSecurity,
      salaryEstimate
    };
    
    setCurrentResult(result);
    
    const newCalc: Calculation = {
      id: Date.now().toString(),
      name: calcName,
      date: new Date().toISOString().split('T')[0],
      technologies: selectedTechData.map(t => t.name),
      location,
      experienceLevel: experience,
      marketValue,
      automationRisk,
      jobSecurity,
      salaryEstimate
    };
    
    setCalculations(prev => [newCalc, ...prev]);
    setToast({ message: 'Calculation saved to history', type: 'success' });
  };

  const handleDelete = (id: string) => {
    setCalculations(prev => prev.filter(c => c.id !== id));
    setToast({ message: 'Calculation removed from history', type: 'success' });
  };

  const handleExport = () => {
    const data = JSON.stringify(calculations, null, 2);
    navigator.clipboard.writeText(data);
    setToast({ message: 'Data copied to clipboard', type: 'success' });
  };

  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      setCalculations([]);
      setToast({ message: 'All history cleared', type: 'success' });
    }
  };

  const filteredCalculations = calculations
    .filter(c => 
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      c.technologies.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
      if (sortBy === 'value') return b.marketValue - a.marketValue;
      if (sortBy === 'security') return b.jobSecurity - a.jobSecurity;
      if (sortBy === 'salary') return b.salaryEstimate - a.salaryEstimate;
      return 0;
    });

  const stats = {
    total: calculations.length,
    avgValue: calculations.length ? Math.round(calculations.reduce((sum, c) => sum + c.marketValue, 0) / calculations.length) : 0,
    avgSecurity: calculations.length ? Math.round(calculations.reduce((sum, c) => sum + c.jobSecurity, 0) / calculations.length) : 0,
    highRiskCount: calculations.filter(c => c.automationRisk > 70).length,
    totalSalary: calculations.length ? calculations.reduce((sum, c) => sum + c.salaryEstimate, 0) : 0
  };

  const mostUsedTech = React.useMemo(() => {
    const techCount: Record<string, number> = {};
    calculations.forEach(c => {
      c.technologies.forEach(t => {
        techCount[t] = (techCount[t] || 0) + 1;
      });
    });
    return Object.entries(techCount).sort((a, b) => b[1] - a[1])[0]?.[0] || 'None';
  }, [calculations]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-slate-800 rounded w-64 skeleton"></div>
            <div className="h-96 bg-slate-800 rounded-lg skeleton"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("min-h-screen transition-colors", darkMode ? "bg-slate-950 text-slate-200" : "bg-slate-50 text-slate-900")}>
      <div className={cn("aurora-bg fixed inset-0 pointer-events-none", !darkMode && "opacity-30")} />
      
      <nav className={cn("sticky top-0 z-50 border-b backdrop-blur-md", darkMode ? "bg-slate-950/80 border-slate-800" : "bg-white/80 border-slate-200")}>
        <div className="max-w-[1200px] mx-auto px-4 h-12 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-emerald-500">DevMarket</span>
            <span className={cn("text-sm", darkMode ? "text-slate-500" : "text-slate-400")}>Value Calculator</span>
          </div>
          <div className="flex gap-1">
            {[
              { id: 'calculator', label: 'Calculator' },
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'settings', label: 'Settings' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors duration-150",
                  activeTab === tab.id 
                    ? "bg-emerald-500/10 text-emerald-500" 
                    : darkMode ? "text-slate-400 hover:text-slate-200 hover:bg-slate-800" : "text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-[1200px] mx-auto px-4 py-8">
        {activeTab === 'calculator' && (
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-100">Calculate Your Market Value</h1>
              <p className="text-slate-400 max-w-2xl">
                Select your current tech stack, location, and experience level to get an objective assessment of your market position and job security in the age of AI.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <form onSubmit={handleCalculate} className={cn("rounded-lg border p-6 space-y-6", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Profile Name
                    </label>
                    <input
                      type="text"
                      value={calcName}
                      onChange={(e) => setCalcName(e.target.value)}
                      placeholder="e.g., Alex Rivera"
                      className={cn(
                        "w-full h-9 px-3 rounded-md border bg-transparent text-sm transition-colors",
                        "focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500",
                        formErrors.name ? "border-red-500" : darkMode ? "border-slate-700 text-slate-200" : "border-slate-300 text-slate-900",
                        darkMode ? "placeholder:text-slate-600" : "placeholder:text-slate-400"
                      )}
                    />
                    {formErrors.name && (
                      <p className="mt-1 text-xs text-red-400">{formErrors.name}</p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Location
                      </label>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className={cn(
                          "w-full h-9 px-3 rounded-md border bg-transparent text-sm",
                          darkMode ? "border-slate-700 text-slate-200" : "border-slate-300 text-slate-900"
                        )}
                      >
                        {Object.entries(LOCATION_MULTIPLIERS).map(([key, { label }]) => (
                          <option key={key} value={key} className={darkMode ? "bg-slate-900" : "bg-white"}>{label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Experience Level
                      </label>
                      <select
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        className={cn(
                          "w-full h-9 px-3 rounded-md border bg-transparent text-sm",
                          darkMode ? "border-slate-700 text-slate-200" : "border-slate-300 text-slate-900"
                        )}
                      >
                        {Object.entries(EXPERIENCE_MULTIPLIERS).map(([key, { label }]) => (
                          <option key={key} value={key} className={darkMode ? "bg-slate-900" : "bg-white"}>{label}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="block text-sm font-medium text-slate-300">
                        Technology Stack
                      </label>
                      <span className="text-xs text-slate-500">
                        {selectedTechs.length} selected
                      </span>
                    </div>
                    {formErrors.techs && (
                      <p className="mb-3 text-xs text-red-400">{formErrors.techs}</p>
                    )}
                    <TechMatrix 
                      technologies={TECHNOLOGIES}
                      selectedTechs={selectedTechs}
                      onToggle={handleTechToggle}
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-800">
                    <button
                      type="submit"
                      className="w-full sm:w-auto px-6 h-9 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold rounded-md transition-colors duration-150 flex items-center justify-center gap-2"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                      Calculate Market Value
                    </button>
                  </div>
                </form>

                {currentResult && (
                  <ResultsCard {...currentResult} isVisible={true} />
                )}
              </div>

              <div className="space-y-4">
                <div className={cn("rounded-lg border p-4", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                  <h3 className="font-semibold text-slate-200 mb-3">Calculation History</h3>
                  
                  <div className="space-y-3 mb-4">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search history..."
                      className={cn(
                        "w-full h-8 px-3 rounded-md border bg-transparent text-sm",
                        darkMode ? "border-slate-700 text-slate-200 placeholder:text-slate-600" : "border-slate-300 text-slate-900 placeholder:text-slate-400"
                      )}
                    />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className={cn(
                        "w-full h-8 px-3 rounded-md border bg-transparent text-sm",
                        darkMode ? "border-slate-700 text-slate-200" : "border-slate-300 text-slate-900"
                      )}
                    >
                      <option value="date">Sort by Date</option>
                      <option value="value">Sort by Market Value</option>
                      <option value="security">Sort by Job Security</option>
                      <option value="salary">Sort by Salary</option>
                    </select>
                  </div>

                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {filteredCalculations.length === 0 ? (
                      <div className="text-center py-8 text-slate-500">
                        <p className="text-sm">No calculations yet</p>
                        <p className="text-xs mt-1">Run your first analysis to see it here</p>
                      </div>
                    ) : (
                      filteredCalculations.map((calc) => (
                        <div 
                          key={calc.id} 
                          className={cn(
                            "group p-3 rounded-md border transition-all duration-150",
                            darkMode ? "border-slate-800 hover:border-slate-700 bg-slate-900/30" : "border-slate-200 hover:border-slate-300 bg-slate-50"
                          )}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-slate-200 text-sm truncate">{calc.name}</span>
                                <span className="text-xs text-slate-500">{calc.date}</span>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-1">
                                {calc.technologies.slice(0, 3).map((tech) => (
                                  <span key={tech} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                    {tech}
                                  </span>
                                ))}
                                {calc.technologies.length > 3 && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                                    +{calc.technologies.length - 3}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-3 mt-2 text-xs">
                                <span className="text-emerald-400 font-medium">{calc.marketValue}/100</span>
                                <span className="text-slate-500">${(calc.salaryEstimate / 1000).toFixed(0)}k</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleDelete(calc.id)}
                              className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-red-400 transition-all"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-100">Dashboard</h1>
              <p className="text-slate-400">Overview of your market position and industry trends.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className={cn("rounded-lg border p-4", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <div className="text-sm text-slate-500 mb-1">Total Calculations</div>
                <div className="text-3xl font-bold text-slate-100 tabular-nums">{stats.total}</div>
                <div className="text-xs text-emerald-400 mt-1">All time</div>
              </div>
              <div className={cn("rounded-lg border p-4", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <div className="text-sm text-slate-500 mb-1">Avg Market Value</div>
                <div className="text-3xl font-bold text-emerald-400 tabular-nums">{stats.avgValue}</div>
                <div className="text-xs text-slate-500 mt-1">Out of 100</div>
              </div>
              <div className={cn("rounded-lg border p-4", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <div className="text-sm text-slate-500 mb-1">Avg Job Security</div>
                <div className="text-3xl font-bold text-cyan-400 tabular-nums">{stats.avgSecurity}</div>
                <div className="text-xs text-slate-500 mt-1">Composite score</div>
              </div>
              <div className={cn("rounded-lg border p-4", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <div className="text-sm text-slate-500 mb-1">High Risk Profiles</div>
                <div className="text-3xl font-bold text-red-400 tabular-nums">{stats.highRiskCount}</div>
                <div className="text-xs text-slate-500 mt-1">Automation risk &gt;70%</div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              <div className={cn("rounded-lg border p-6", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <h3 className="font-semibold text-slate-200 mb-4">Technology Demand Trends</h3>
                <div className="space-y-3">
                  {TECHNOLOGIES.slice(0, 8).map((tech) => {
                    const demand = tech.demand * 10;
                    return (
                      <div key={tech.id} className="flex items-center gap-3">
                        <span className="text-sm text-slate-400 w-24 truncate">{tech.name}</span>
                        <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 rounded-full"
                            style={{ width: `${demand}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500 w-8 text-right">{demand}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className={cn("rounded-lg border p-6", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
                <h3 className="font-semibold text-slate-200 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {calculations.slice(0, 5).map((calc) => (
                    <div key={calc.id} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                      <div>
                        <div className="text-sm text-slate-200">{calc.name}</div>
                        <div className="text-xs text-slate-500">{calc.technologies.slice(0, 3).join(', ')}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-emerald-400">{calc.marketValue}/100</div>
                        <div className="text-xs text-slate-500">{calc.date}</div>
                      </div>
                    </div>
                  ))}
                  {calculations.length === 0 && (
                    <div className="text-center py-8 text-slate-500 text-sm">
                      No activity recorded yet
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={cn("rounded-lg border p-6", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
              <h3 className="font-semibold text-slate-200 mb-2">Most In-Demand Skill</h3>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-emerald-400">{mostUsedTech}</div>
                <div className="text-sm text-slate-400">
                  Appears in {calculations.filter(c => c.technologies.includes(mostUsedTech)).length} profiles
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-8 animate-fade-in max-w-2xl">
            <div className="space-y-2">
              <h1 className="text-2xl font-bold tracking-tight text-slate-100">Settings</h1>
              <p className="text-slate-400">Manage your preferences and data.</p>
            </div>

            <div className={cn("rounded-lg border p-6 space-y-6", darkMode ? "bg-slate-900/50 border-slate-800" : "bg-white border-slate-200")}>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="e.g., Sarah Chen"
                  className={cn(
                    "w-full h-9 px-3 rounded-md border bg-transparent text-sm",
                    "focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500",
                    darkMode ? "border-slate-700 text-slate-200 placeholder:text-slate-600" : "border-slate-300 text-slate-900 placeholder:text-slate-400"
                  )}
                />
                <p className="mt-1 text-xs text-slate-500">Used to personalize your exports and reports</p>
              </div>

              <div className="flex items-center justify-between py-4 border-t border-slate-800">
                <div>
                  <div className="text-sm font-medium text-slate-200">Dark Mode</div>
                  <div className="text-xs text-slate-500">Toggle between light and dark themes</div>
                </div>
                <button
                  onClick={() => setDarkMode(!darkMode)}
                  className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200",
                    darkMode ? "bg-emerald-500" : "bg-slate-700"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200",
                      darkMode ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </button>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <button
                  onClick={handleExport}
                  className="w-full sm:w-auto px-4 h-9 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium rounded-md transition-colors duration-150 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Export Data to Clipboard
                </button>
                
                <button
                  onClick={handleClearAll}
                  className="w-full sm:w-auto px-4 h-9 bg-red-950/50 hover:bg-red-950 text-red-400 font-medium rounded-md transition-colors duration-150 flex items-center justify-center gap-2 border border-red-900"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Clear All History
                </button>
              </div>
            </div>

            <div className={cn("rounded-lg border p-6", darkMode ? "bg-slate-900/30 border-slate-800" : "bg-slate-50 border-slate-200")}>
              <h3 className="font-semibold text-slate-200 mb-2">About</h3>
              <p className="text-sm text-slate-400 mb-4">
                Dev Market Value Calculator helps developers understand their market position in an era of rapid technological change. 
                By analyzing current demand trends and automation risks, we provide objective metrics to guide career decisions.
              </p>
              <p className="text-xs text-slate-500">
                Inspired by community feedback from r/webdev. Data is stored locally in your browser.
              </p>
            </div>
          </div>
        )}
      </main>

      <footer className={cn("relative z-10 border-t mt-16 py-8", darkMode ? "border-slate-800" : "border-slate-200")}>
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <p className="text-sm text-slate-500">
            Inspired by community feedback from r/webdev — Helping developers navigate career anxiety with data
          </p>
          <p className="text-xs text-slate-600 mt-2">
            Data provided for informational purposes only. Salary estimates are approximate.
          </p>
        </div>
      </footer>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
}