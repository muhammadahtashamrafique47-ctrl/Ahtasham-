import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Youtube, 
  Search, 
  Sparkles, 
  Copy, 
  Check, 
  Hash, 
  ArrowRight, 
  Loader2, 
  AlertCircle, 
  ChevronRight, 
  Type as TypeIcon, 
  FileText,
  BarChart3,
  Users,
  TrendingUp,
  ExternalLink,
  Trophy,
  Target,
  Clock,
  Eye
} from 'lucide-react';
import { 
  generateYouTubeSEO, 
  performKeywordResearch, 
  analyzeCompetitor,
  SEOResponse, 
  SEOOption,
  KeywordResearchResponse,
  CompetitorReport
} from './services/geminiService';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Tab = 'generator' | 'keywords' | 'competitors';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('generator');
  const [topic, setTopic] = useState('');
  const [keywords, setKeywords] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SEOResponse | null>(null);
  const [keywordResult, setKeywordResult] = useState<KeywordResearchResponse | null>(null);
  const [competitorResult, setCompetitorResult] = useState<CompetitorReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const researchKeyword = async (keyword: string) => {
    setActiveTab('keywords');
    setTopic(keyword);
    setLoading(true);
    setError(null);
    setKeywordResult(null);
    try {
      const data = await performKeywordResearch(keyword);
      setKeywordResult(data);
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError(null);
    try {
      if (activeTab === 'generator') {
        const data = await generateYouTubeSEO(topic, keywords);
        setResult(data);
      } else if (activeTab === 'keywords') {
        const data = await performKeywordResearch(topic);
        setKeywordResult(data);
      } else if (activeTab === 'competitors') {
        const data = await analyzeCompetitor(topic);
        setCompetitorResult(data);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-red-500/30">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20">
              <Youtube className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight font-display">TubeX <span className="text-red-500">SEO</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
            <button 
              onClick={() => setActiveTab('generator')}
              className={cn(
                "px-4 py-2 rounded-lg transition-all",
                activeTab === 'generator' ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"
              )}
            >
              SEO Generator
            </button>
            <button 
              onClick={() => setActiveTab('keywords')}
              className={cn(
                "px-4 py-2 rounded-lg transition-all",
                activeTab === 'keywords' ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"
              )}
            >
              Keyword Research
            </button>
            <button 
              onClick={() => setActiveTab('competitors')}
              className={cn(
                "px-4 py-2 rounded-lg transition-all",
                activeTab === 'competitors' ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"
              )}
            >
              Competitor Analysis
            </button>
          </nav>
        </div>
      </header>

      <main className="pt-32 pb-20 px-4 max-w-5xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <motion.h1 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold font-display mb-4 tracking-tight"
          >
            {activeTab === 'generator' && <>Dominate YouTube <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Search Results</span></>}
            {activeTab === 'keywords' && <>Find Your Next <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Viral Keyword</span></>}
            {activeTab === 'competitors' && <>Outsmart Your <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-400">Competitors</span></>}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-400 text-lg max-w-2xl mx-auto"
          >
            {activeTab === 'generator' && "Generate high-converting titles, descriptions, and keywords powered by advanced AI."}
            {activeTab === 'keywords' && "Discover high-volume, low-competition keywords to skyrocket your video rankings."}
            {activeTab === 'competitors' && "Analyze any channel to uncover their secrets, growth trends, and content strategy."}
          </motion.p>
        </div>

        {/* Input Form */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-3xl p-6 md:p-8 mb-12"
        >
          <form onSubmit={handleGenerate} className="space-y-6">
            <div className={cn("grid gap-6", activeTab === 'generator' ? "md:grid-cols-2" : "grid-cols-1")}>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400 flex items-center gap-2">
                  {activeTab === 'generator' && <><TypeIcon className="w-4 h-4" /> Video Topic</>}
                  {activeTab === 'keywords' && <><Search className="w-4 h-4" /> Seed Keyword</>}
                  {activeTab === 'competitors' && <><Users className="w-4 h-4" /> Channel URL or Name</>}
                </label>
                <input 
                  type="text" 
                  placeholder={
                    activeTab === 'generator' ? "e.g. How to grow a YouTube channel" :
                    activeTab === 'keywords' ? "e.g. productivity hacks" :
                    "e.g. https://youtube.com/@competitor"
                  }
                  className="input-field"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  required
                />
              </div>
              {activeTab === 'generator' && (
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-400 flex items-center gap-2">
                    <Search className="w-4 h-4" /> Target Keywords (Optional)
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. youtube seo, growth hacks"
                    className="input-field"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                  />
                </div>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing Data...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  {activeTab === 'generator' ? "Generate SEO Options" : 
                   activeTab === 'keywords' ? "Research Keywords" : 
                   "Analyze Competitor"}
                </>
              )}
            </button>
          </form>
        </motion.div>

        {/* Error State */}
        <AnimatePresence>
          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-8 flex items-center gap-3 text-red-400"
            >
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Section */}
        <AnimatePresence mode="wait">
          {activeTab === 'generator' && result && (
            <motion.div 
              key="generator-results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Suggested Keywords */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-display flex items-center gap-2">
                  <Search className="w-5 h-5 text-red-500" />
                  High-Volume Keyword Suggestions
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.suggestedKeywords.map((kw, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 hover:border-red-500/50 transition-colors cursor-default"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              {/* SEO Options */}
              <div className="space-y-8">
                <h2 className="text-2xl font-bold font-display flex items-center gap-2">
                  <Sparkles className="w-6 h-6 text-red-500" />
                  Optimized Content Options
                </h2>
                
                <div className="grid gap-8">
                  {result.options.map((option, idx) => (
                    <SEOOptionCard 
                      key={idx} 
                      option={option} 
                      index={idx} 
                      onCopy={copyToClipboard}
                      copiedId={copiedId}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'keywords' && keywordResult && (
            <motion.div 
              key="keyword-results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Related Keywords Table */}
              <div className="glass rounded-3xl overflow-hidden">
                <div className="p-6 border-b border-white/5 bg-white/5">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-red-500" />
                    Keyword Research Data
                  </h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="text-xs uppercase tracking-widest text-zinc-500 border-b border-white/5">
                        <th className="px-6 py-4 font-bold">Keyword</th>
                        <th className="px-6 py-4 font-bold">Volume</th>
                        <th className="px-6 py-4 font-bold">Competition</th>
                        <th className="px-6 py-4 font-bold text-right">Relevance</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {keywordResult.relatedKeywords.map((kw, idx) => (
                        <tr key={idx} className="hover:bg-white/5 transition-colors group">
                          <td className="px-6 py-4 font-medium text-zinc-200">{kw.keyword}</td>
                          <td className="px-6 py-4 text-zinc-400">{kw.volume}</td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
                              kw.competition === 'Low' ? "bg-emerald-500/10 text-emerald-500" :
                              kw.competition === 'Medium' ? "bg-amber-500/10 text-amber-500" :
                              "bg-red-500/10 text-red-500"
                            )}>
                              {kw.competition}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <div className="w-16 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                                <div 
                                  className="h-full bg-red-500" 
                                  style={{ width: `${kw.relevance * 100}%` }}
                                />
                              </div>
                              <span className="text-xs text-zinc-500">{(kw.relevance * 100).toFixed(0)}%</span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Top Ranking Videos */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold font-display flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-red-500" />
                  Top Ranking Videos
                </h3>
                <div className="grid gap-4">
                  {keywordResult.topVideos.map((video, idx) => (
                    <a 
                      key={idx}
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass p-4 rounded-2xl flex items-center justify-between hover:border-red-500/50 transition-all group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center text-zinc-500 group-hover:text-red-500 transition-colors">
                          <Youtube className="w-5 h-5" />
                        </div>
                        <div>
                          <h4 className="font-bold text-zinc-200 line-clamp-1">{video.title}</h4>
                          <p className="text-xs text-zinc-500">{video.channel} • {video.views} views • {video.publishedAt}</p>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'competitors' && competitorResult && (
            <motion.div 
              key="competitor-results"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Channel Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <StatCard label="Channel" value={competitorResult.channelName} icon={Users} />
                <StatCard label="Subscribers" value={competitorResult.subscribers} icon={Users} />
                <StatCard label="Total Views" value={competitorResult.totalViews} icon={BarChart3} />
                <StatCard label="Engagement" value={competitorResult.engagementRate} icon={TrendingUp} />
                <StatCard label="Last Upload" value={competitorResult.lastUploadDate} icon={Clock} />
                <StatCard label="Avg Views (Latest)" value={competitorResult.averageViewsLatest} icon={Eye} />
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {/* Popular Videos */}
                <div className="md:col-span-2 space-y-6">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-red-500" />
                    Most Popular Videos
                  </h3>
                  <div className="grid gap-4">
                    {competitorResult.popularVideos.map((video, idx) => (
                      <a 
                        key={idx}
                        href={video.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass p-4 rounded-2xl flex items-center justify-between hover:border-red-500/50 transition-all group"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center text-zinc-500">
                            {idx + 1}
                          </div>
                          <div>
                            <h4 className="font-bold text-zinc-200 line-clamp-1">{video.title}</h4>
                            <p className="text-xs text-zinc-500">{video.views} views</p>
                          </div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-zinc-600 group-hover:text-white transition-colors" />
                      </a>
                    ))}
                  </div>

                  <div className="glass p-6 rounded-3xl space-y-4">
                    <h3 className="font-bold font-display flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-red-500" />
                      Growth & Earnings
                    </h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-2xl">
                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Monthly Earnings</p>
                        <p className="text-xl font-bold text-emerald-500">{competitorResult.estimatedMonthlyEarnings}</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-2xl">
                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold mb-1">Growth Trend</p>
                        <p className="text-xl font-bold text-blue-500">{competitorResult.growthTrend}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Ranking Keywords */}
                <div className="md:col-span-3 space-y-6">
                  <h3 className="text-xl font-bold font-display flex items-center gap-2">
                    <Target className="w-5 h-5 text-red-500" />
                    Top Ranking & Target Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {competitorResult.rankingKeywords.map((kw, idx) => (
                      <button 
                        key={idx}
                        onClick={() => researchKeyword(kw)}
                        className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-300 hover:border-red-500/50 hover:text-white transition-all flex items-center gap-2 group"
                      >
                        {kw}
                        <Search className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="font-bold font-display flex items-center gap-2 text-emerald-500">
                      <Trophy className="w-5 h-5" /> Strengths
                    </h3>
                    <ul className="space-y-2">
                      {competitorResult.strengths.map((s, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-bold font-display flex items-center gap-2 text-red-500">
                      <Target className="w-5 h-5" /> Weaknesses
                    </h3>
                    <ul className="space-y-2">
                      {competitorResult.weaknesses.map((w, i) => (
                        <li key={i} className="text-sm text-zinc-400 flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 flex-shrink-0" />
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Youtube className="text-red-600 w-5 h-5" />
            <span className="font-bold font-display">TubeX SEO</span>
          </div>
          <p className="text-zinc-500 text-sm">
            © 2024 TubeX SEO. Built with Gemini AI.
          </p>
          <div className="flex gap-6 text-zinc-400 text-sm">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="glass p-4 rounded-2xl">
      <div className="flex items-center gap-2 text-zinc-500 mb-2">
        <Icon className="w-3 h-3" />
        <span className="text-[10px] uppercase tracking-widest font-bold">{label}</span>
      </div>
      <p className="text-lg font-bold text-zinc-100 line-clamp-1">{value}</p>
    </div>
  );
}

function SEOOptionCard({ 
  option, 
  index, 
  onCopy, 
  copiedId 
}: { 
  option: SEOOption; 
  index: number; 
  onCopy: (text: string, id: string) => void;
  copiedId: string | null;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass rounded-3xl overflow-hidden"
    >
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">
            0{index + 1}
          </div>
          <h3 className="font-bold text-lg">Option {index + 1}</h3>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => onCopy(`${option.title}\n\n${option.description}\n\n${option.hashtags.join(' ')}\n\n${option.cta}`, `all-${index}`)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-zinc-400 hover:text-white flex items-center gap-2 text-xs"
          >
            {copiedId === `all-${index}` ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            Copy All
          </button>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {/* Title */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <TypeIcon className="w-3 h-3" /> Optimized Title
            </h4>
            <button 
              onClick={() => onCopy(option.title, `title-${index}`)}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              {copiedId === `title-${index}` ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xl font-bold text-zinc-100 leading-tight">
            {option.title}
          </p>
        </div>

        {/* Description */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <FileText className="w-3 h-3" /> Video Description
            </h4>
            <button 
              onClick={() => onCopy(option.description, `desc-${index}`)}
              className="text-zinc-500 hover:text-white transition-colors"
            >
              {copiedId === `desc-${index}` ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <div className="bg-zinc-900/50 rounded-2xl p-4 text-sm text-zinc-400 leading-relaxed max-h-60 overflow-y-auto custom-scrollbar">
            <ReactMarkdown>{option.description}</ReactMarkdown>
          </div>
        </div>

        {/* Hashtags & CTA */}
        <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <Hash className="w-3 h-3" /> Hashtags
            </h4>
            <div className="flex flex-wrap gap-2">
              {option.hashtags.map((tag, tIdx) => (
                <span key={tIdx} className="text-red-400 text-sm font-medium">
                  #{tag.replace('#', '')}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
              <ArrowRight className="w-3 h-3" /> Call to Action
            </h4>
            <p className="text-sm font-medium text-zinc-300 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2 inline-block">
              {option.cta}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
