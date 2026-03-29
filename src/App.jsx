import "./index.css";
import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, Users, Cpu, Zap, Target, Briefcase, 
  ChevronRight, MonitorPlay, Award, BookOpen, Layout, 
  HeartHandshake, Megaphone, Wallet, ShieldCheck, 
  ListOrdered, CheckCircle, Ticket, PieChart, Building, 
  Calculator, Plus, Minus, Sparkles, Heart, ArrowRight, 
  Home, Wrench, GraduationCap, ChevronDown
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const tabs = [
    { id: 'landing', label: 'The Summit', icon: Sparkles },
    { id: 'overview', label: 'Executive Summary', icon: Layout },
    { id: 'program', label: 'The Program', icon: Calendar },
    { id: 'features', label: 'Signature Features', icon: Zap },
    { id: 'marketing', label: 'Marketing Plan', icon: Megaphone },
    { id: 'financials', label: 'Financials & Revenue', icon: Wallet },
    { id: 'partnership', label: 'Partnership & Next Steps', icon: HeartHandshake },
    { id: 'youth', label: 'Youth ACCESS', icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-300 font-sans selection:bg-cyan-500/30 pb-20 relative overflow-hidden">
      
      {/* --- Premium Background Effects --- */}
      {/* 1. Tech Grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>
      
      {/* 2. Massive blurred light orbs */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-600/10 blur-[150px] pointer-events-none mix-blend-screen"></div>
      <div className="fixed top-[40%] left-[50%] translate-x-[-50%] w-[60%] h-[30%] rounded-full bg-blue-500/5 blur-[150px] pointer-events-none mix-blend-screen"></div>

      {/* --- Sticky Header --- */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'bg-[#030712]/80 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-6 md:py-8'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.3)]">
              <Sparkles className="text-white w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-cyan-400 tracking-[0.2em] uppercase leading-none mb-1">Future Forward</p>
              <h1 className="text-xl md:text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60 leading-none">
                Applied AI Summit
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden lg:block text-right">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Organizers</p>
              <p className="text-sm font-semibold text-slate-200">JCI Cebu & CCCI</p>
            </div>
            <div className="h-8 w-px bg-white/10 hidden lg:block"></div>
            <div className="text-right">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Date</p>
              <p className="text-sm font-semibold text-cyan-400">May 2026</p>
            </div>
          </div>
        </div>
      </header>

      {/* Spacing for sticky header */}
      <div className="h-32 md:h-24"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
        
        {/* Floating Pill Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex overflow-x-auto hide-scrollbar space-x-1 bg-white/[0.03] p-1.5 rounded-full backdrop-blur-2xl border border-white/[0.08] shadow-2xl max-w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-500 whitespace-nowrap ${
                    isActive 
                      ? 'bg-gradient-to-b from-white/10 to-white/5 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] border border-white/10' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.03] border border-transparent'
                  }`}
                >
                  <Icon size={16} className={`${isActive ? 'text-cyan-400' : 'text-slate-500'} drop-shadow-md`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <main className="animate-in fade-in slide-in-from-bottom-8 duration-1000 ease-out">
          {activeTab === 'landing' && <LandingTab setActiveTab={setActiveTab} />}
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'program' && <ProgramTab />}
          {activeTab === 'features' && <FeaturesTab />}
          {activeTab === 'marketing' && <MarketingTab />}
          {activeTab === 'financials' && <FinancialsTab />}
          {activeTab === 'partnership' && <PartnershipTab setActiveTab={setActiveTab} />}
          {activeTab === 'youth' && <YouthAccessTab />}
        </main>
      </div>
    </div>
  );
}

// --- MILLION DOLLAR TAB COMPONENTS ---

function LandingTab({ setActiveTab }) {
  return (
    <div className="space-y-24">
      {/* 1. Ultra-Premium Hero */}
      <section className="relative pt-12 pb-24 flex flex-col items-center justify-center text-center">
        <div className="inline-flex items-center space-x-2 bg-white/[0.03] rounded-full px-4 py-1.5 mb-8 border border-white/[0.05] backdrop-blur-md">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
          </span>
          <span className="text-[11px] font-bold text-slate-300 tracking-[0.2em] uppercase">Pitch Deck • Executive Review</span>
        </div>

        <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 leading-[1.1] mb-6 drop-shadow-2xl">
          Applied AI <br className="hidden md:block"/> Summit.
        </h1>
        
        <p className="text-2xl md:text-3xl lg:text-4xl font-medium text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-indigo-300 mb-10 max-w-4xl tracking-tight">
          Stop learning about AI. <span className="text-white">Start using it.</span>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16">
          <button 
            onClick={() => setActiveTab('program')}
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full transition-all hover:scale-105 flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)]"
          >
            Explore The Program
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
          </button>
          <button 
            onClick={() => setActiveTab('financials')}
            className="px-8 py-4 bg-white/[0.03] border border-white/[0.1] hover:bg-white/[0.08] text-white font-semibold rounded-full transition-all flex items-center justify-center backdrop-blur-lg"
          >
            View Financial Model
          </button>
        </div>

        {/* Floating Partner Logos */}
        <div className="pt-10 border-t border-white/5 w-full max-w-3xl flex flex-col items-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-6">Presented in Partnership By</p>
          <div className="flex items-center justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-2xl font-black tracking-tighter flex items-center gap-2"><div className="w-8 h-8 rounded bg-blue-500/20 flex items-center justify-center border border-blue-500/50"><span className="text-blue-400 text-sm">JCI</span></div> JCI CEBU</span>
            <span className="text-2xl font-black tracking-tighter flex items-center gap-2"><div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/50"><span className="text-emerald-400 text-sm">C</span></div> CCCI</span>
            <span className="text-2xl font-black tracking-widest font-serif text-slate-300">AIM</span>
          </div>
        </div>
      </section>

      {/* 2. The Promise Wall */}
      <section className="relative w-full rounded-[2.5rem] bg-gradient-to-b from-white/[0.02] to-transparent border border-white/[0.05] p-12 md:p-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-indigo-500/10 opacity-30"></div>
        <h2 className="relative z-10 text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-5xl mx-auto tracking-tight">
          No vendor pitches. No hype cycle slides. No "by 2030" statistics. <br className="hidden lg:block pb-2"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            Just your actual problem, solved live, in front of you.
          </span>
        </h2>
      </section>

      {/* 3. Three Pillars (Glass Cards) */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="group bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity text-cyan-400"><Briefcase size={100}/></div>
          <Briefcase size={32} className="text-cyan-400 mb-6 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]" />
          <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">The Morning</h3>
          <p className="text-xs font-bold text-cyan-500/70 uppercase tracking-widest mb-4">For Decision-Makers</p>
          <p className="text-slate-400 leading-relaxed">A framework for guiding your organization into AI adoption and assessing competitive advantage.</p>
        </div>
        
        <div className="group bg-white/[0.02] border border-white/[0.05] rounded-3xl p-8 hover:bg-white/[0.04] transition-all duration-500 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity text-indigo-400"><Cpu size={100}/></div>
          <Cpu size={32} className="text-indigo-400 mb-6 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">The Afternoon</h3>
          <p className="text-xs font-bold text-indigo-500/70 uppercase tracking-widest mb-4">For Operators</p>
          <p className="text-slate-400 leading-relaxed">Hands-on, zero-jargon building. From manual spreadsheets to your first automated workflow tomorrow.</p>
        </div>

        <div className="group bg-gradient-to-br from-white/[0.05] to-transparent border border-white/[0.1] rounded-3xl p-8 hover:border-cyan-500/30 transition-all duration-500 relative overflow-hidden">
          <div className="absolute inset-0 bg-cyan-500/5 group-hover:bg-cyan-500/10 transition-colors"></div>
          <MonitorPlay size={32} className="text-white mb-6 relative z-10 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]" />
          <h3 className="text-2xl font-bold text-white mb-1 tracking-tight relative z-10">The Signature Moment</h3>
          <p className="text-xs font-bold text-cyan-300 uppercase tracking-widest mb-4 relative z-10">Live Prompt Lab</p>
          <p className="text-slate-300 leading-relaxed relative z-10">Watch an actual, 4-hour manual business problem get solved on screen in 8 minutes. Live and unrehearsed.</p>
        </div>
      </section>

      {/* 4. Value Strip */}
      <section className="flex flex-wrap justify-center gap-3">
        {[
          { i: Clock, t: "Full Day Event" },
          { i: Users, t: "80–150 Attendees" },
          { i: Award, t: "AIM Academic Partner" },
          { i: ShieldCheck, t: "Zero Vendor Agenda" }
        ].map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 px-6 py-3 bg-white/[0.02] border border-white/[0.05] rounded-full text-sm font-semibold text-slate-300 hover:bg-white/[0.05] transition-colors cursor-default">
            <item.i size={16} className="text-cyan-500" /> {item.t}
          </div>
        ))}
      </section>
    </div>
  );
}

function OverviewTab() {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
      
      {/* Top Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatBox icon={Users} label="Target Attendance" value="80–150" />
        <StatBox icon={Briefcase} label="Target Audience" value="MSMEs & C-Suite" />
        <StatBox icon={Award} label="Academic Partner" value="AIM" />
        <StatBox icon={ShieldCheck} label="Promise" value="Zero Vendor Agenda" />
      </div>

      {/* Problem & Solution Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard>
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6 border border-red-500/20">
            <Target size={24} className="text-red-400" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">The Problem</h3>
          <p className="text-slate-300 text-lg mb-6 leading-relaxed">
            "We all know we're supposed to upskill. But upskill in adoption of AI — adoption to what?"
            <span className="block mt-2 text-sm text-slate-500 uppercase tracking-widest font-bold">— CCCI Vice President</span>
          </p>
          <ul className="space-y-3">
            <ListItem color="text-red-400">The gap is actionable knowledge, not awareness.</ListItem>
            <ListItem color="text-red-400">Existing events are vendor-sponsored product pitches causing skepticism.</ListItem>
          </ul>
        </GlassCard>

        <GlassCard featured>
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 border border-cyan-500/20">
            <Zap size={24} className="text-cyan-400" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">Our Solution</h3>
          <p className="text-slate-300 text-lg mb-6 leading-relaxed">
            A vendor-neutral, practical summit designed to answer one question: What can AI do for my business today, and what do I do first thing tomorrow morning?
          </p>
          <ul className="space-y-3">
            <ListItem color="text-cyan-400"><strong>Two Audiences:</strong> Strategy for CEOs, hands-on building for Operators.</ListItem>
            <ListItem color="text-cyan-400"><strong>No Sales Pitches:</strong> Only open options, accessible tools, and real pathways.</ListItem>
          </ul>
        </GlassCard>
      </div>
    </div>
  );
}

function ProgramTab() {
  const schedule = [
    { time: '7:30 AM', title: 'Registration & Networking', desc: 'Submission of "most time-consuming task" for Live Prompt Lab.', type: 'neutral' },
    { time: '8:30 AM', title: 'Opening Program', desc: 'JCI Cebu & CCCI.', type: 'neutral' },
    { time: '8:45 AM', title: 'AIM Faculty Keynote', desc: 'Strategy, Cost, and Competitive Advantage. Cost-anchored, zero jargon.', type: 'decision' },
    { time: '9:45 AM', title: 'Panel Reaction & Q&A', desc: 'Two CCCI member business leaders react.', type: 'decision' },
    { time: '10:15 AM', title: 'Networking Break', desc: 'AIM Cohort members available for informal conversation.', type: 'neutral' },
    { time: '10:30 AM', title: 'Morning Workshop', desc: 'Identify one specific AI use case for the next 90 days.', type: 'decision' },
    { time: '11:30 AM', title: 'Morning Close & Pathways', desc: '4 pathways distributed. Morning attendees encouraged to send team to afternoon.', type: 'neutral' },
    { time: '12:00 NN', title: 'Lunch Break & Demo Preview', desc: 'Transition to operator sessions.', type: 'neutral' },
    { time: '1:00 PM', title: 'Afternoon Opening', desc: 'Re-orientation for afternoon audience: "This session is for the people who will actually build it."', type: 'neutral' },
    { time: '1:15 PM', title: 'From Paper to AI', desc: 'Live progression from paper to AI workflow.', type: 'operator' },
    { time: '2:00 PM', title: 'Live Prompt Lab', desc: 'The Signature Moment. 3 live problems solved on screen.', type: 'highlight' },
    { time: '2:45 PM', title: 'Break & Demo Floor Briefing', desc: 'Attendees briefed on how to navigate the floor and what to ask.', type: 'neutral' },
    { time: '3:00 PM', title: 'Demo Floor (AIM Cohort 2026)', desc: '90 mins. Working projects addressing real Cebu business problems.', type: 'operator' },
    { time: '4:30 PM', title: 'Call to Action & Close', desc: 'Commitments written. Pathways finalized.', type: 'neutral' },
  ];

  return (
    <div className="space-y-12">
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard>
          <h3 className="text-xs font-bold tracking-[0.2em] text-cyan-500 uppercase mb-2">Morning Session</h3>
          <h2 className="text-4xl font-black text-white mb-2 tracking-tight">The Decision-Makers</h2>
          <p className="text-slate-400 font-mono text-sm mb-8">08:30 — 12:00</p>
          <div className="space-y-4 text-slate-300">
            <p><strong className="text-white">Who:</strong> C-suite, Business Owners, Board members.</p>
            <p><strong className="text-white">Focus:</strong> Strategic AI landscape, cost-anchoring, competitive advantage.</p>
          </div>
        </GlassCard>
        <GlassCard>
          <h3 className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-2">Afternoon Session</h3>
          <h2 className="text-4xl font-black text-white mb-2 tracking-tight">The Operators</h2>
          <p className="text-slate-400 font-mono text-sm mb-8">13:00 — 17:00</p>
          <div className="space-y-4 text-slate-300">
            <p><strong className="text-white">Who:</strong> HR, Finance, Marketing, Ops coordinators.</p>
            <p><strong className="text-white">Focus:</strong> Hands-on, zero-jargon implementation of daily tasks.</p>
          </div>
        </GlassCard>
      </div>

      {/* Advanced Timeline */}
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-[2rem] p-8 md:p-12 relative">
        <div className="absolute left-[39px] md:left-[55px] top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
        
        <div className="space-y-10 relative">
          {schedule.map((item, index) => {
            const isHighlight = item.type === 'highlight';
            return (
              <div key={index} className="relative flex items-start gap-6 group">
                <div className="mt-1">
                  <div className={`w-3 h-3 rounded-full border-2 bg-[#030712] relative z-10 transition-all duration-300 ${
                    isHighlight ? 'border-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] scale-150' : 
                    item.type === 'decision' ? 'border-blue-400' :
                    item.type === 'operator' ? 'border-indigo-400' : 'border-slate-600 group-hover:border-slate-400'
                  }`}></div>
                </div>
                <div className="flex flex-col md:flex-row md:items-baseline gap-2 md:gap-8 flex-1">
                  <span className={`font-mono text-sm font-bold min-w-[90px] ${isHighlight ? 'text-cyan-400' : 'text-slate-400'}`}>
                    {item.time}
                  </span>
                  <div className={`flex-1 p-4 rounded-2xl border transition-colors ${
                    isHighlight ? 'bg-cyan-500/10 border-cyan-500/30' : 'bg-white/[0.01] border-transparent hover:bg-white/[0.03] hover:border-white/[0.05]'
                  }`}>
                    <h4 className={`text-lg font-bold tracking-tight mb-1 ${isHighlight ? 'text-white' : 'text-slate-200'}`}>{item.title}</h4>
                    <p className={`text-sm ${isHighlight ? 'text-cyan-100' : 'text-slate-400'}`}>{item.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function FeaturesTab() {
  return (
    <div className="space-y-8">
      {/* Signature Moment - Cinematic Callout */}
      <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-cyan-950/40 via-blue-900/20 to-slate-900 border border-cyan-500/20 p-10 md:p-16">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px]"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-4">
              <MonitorPlay className="text-cyan-400" size={24} />
              <h3 className="text-sm font-bold tracking-widest text-cyan-400 uppercase">The Signature Moment</h3>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Live Prompt Lab</h2>
            <p className="text-xl text-slate-300 leading-relaxed mb-6 font-light">
              When someone sees a 4-hour manual task reduced to 8 minutes live on screen, the shift from <em className="text-white">"AI is interesting"</em> to <em className="text-cyan-400 font-bold">"I need to start this week"</em> happens instantly.
            </p>
          </div>
          <div className="w-full md:w-auto shrink-0 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
            <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-2">Live Facilitator</p>
            <p className="text-2xl font-bold text-white">Joshua Toledo</p>
            <p className="text-sm text-cyan-400 font-mono mt-1">MDA, AIM Cohort 2026</p>
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between text-sm">
              <span className="text-slate-400">Format</span>
              <span className="text-white font-bold tracking-widest uppercase">Unrehearsed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <GlassCard>
          <Users size={32} className="text-indigo-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">The Demo Floor</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            AIM Cohort 2026 members present actual AI projects built during their Masters program. Attendees speak directly to the builders.
          </p>
          <ul className="space-y-3">
            <ListItem color="text-indigo-400">Real Cebu business problems solved.</ListItem>
            <ListItem color="text-indigo-400">Honest cost-to-build discussions.</ListItem>
          </ul>
        </GlassCard>

        <GlassCard>
          <BookOpen size={32} className="text-purple-400 mb-6" />
          <h3 className="text-2xl font-bold text-white mb-4">Pre-Summit Training</h3>
          <p className="text-slate-400 mb-6 leading-relaxed">
            A 3-part online series to stress-test content and build momentum before the event. Session 3 bridges directly to the summit.
          </p>
          <div className="bg-white/[0.03] p-4 rounded-xl border border-purple-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-purple-500/20 px-3 py-1 rounded-bl-lg text-[10px] font-bold text-purple-300 uppercase tracking-wider">Open to CCCI</div>
            <p className="font-bold text-white mb-1">Session 3: Automate Payroll</p>
            <p className="text-sm text-slate-400">From paper to AI workflow. Zero coding required.</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function MarketingTab() {
  const timeline = [
    { week: "Week -6", title: "Save the Date", desc: "CCCI announces collaboration. 2 free tickets per CCCI company featured.", channels: "CCCI Email, LinkedIn" },
    { week: "Week -5", title: "Speaker Announce", desc: "AIM faculty keynote released. Academic credibility focus.", channels: "JCI FB, CCCI Share" },
    { week: "Week -4", title: "Session 3 Preview", desc: "Online payroll automation promoted as free preview.", channels: "CCCI Email, WhatsApp" },
    { week: "Week -3", title: "Program Reveal", desc: "Cohort project teasers. Live Prompt Lab call for submissions.", channels: "Social Media, IG" },
    { week: "Week -2", title: "Recap & Push", desc: "Session 3 recap w/ testimonials. Countdown begins.", channels: "Email, Sponsor Tags" },
    { week: "Week -1", title: "Last Call", desc: "Seats limited warning. Personal outreach to undecideds.", channels: "Direct SMS/Calls" },
    { week: "Day 0", title: "Live Coverage", desc: "Real-time posting. Live Prompt Lab moment captured.", channels: "FB Live, LinkedIn" },
    { week: "Day +1", title: "Impact Report", desc: "Highlights and data delivered to CCCI board.", channels: "Press Release, Email" }
  ];

  return (
    <div className="space-y-8">
      {/* CCCI Effort Dashboard */}
      <div className="bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-[2rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 shadow-2xl">
        <div className="p-5 bg-emerald-500/10 rounded-3xl border border-emerald-500/20 flex-shrink-0">
          <Clock size={48} className="text-emerald-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-xs font-bold tracking-[0.2em] text-emerald-400 uppercase mb-2">Partner Workload</h3>
          <h2 className="text-3xl font-black text-white mb-2">What CCCI Actually Does</h2>
          <p className="text-slate-400 text-lg mb-6">
            Total estimated effort: <strong className="text-white">3 to 4 hours</strong> across six weeks.
          </p>
          <div className="grid sm:grid-cols-2 gap-4">
            <ListItem color="text-emerald-400">Share Save-the-Date email (Wk -6)</ListItem>
            <ListItem color="text-emerald-400">Send 1 blast for Session 3 (Wk -4)</ListItem>
            <ListItem color="text-emerald-400">Share 2-3 social posts (JCI content)</ListItem>
            <ListItem color="text-emerald-400">Deliver summit opening remarks</ListItem>
          </div>
        </div>
      </div>

      {/* Grid Timeline */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {timeline.map((item, idx) => (
          <div key={idx} className="bg-white/[0.02] border border-white/[0.05] p-6 rounded-2xl hover:bg-white/[0.04] transition-colors flex flex-col h-full relative group">
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-cyan-500/0 group-hover:via-cyan-500/50 to-transparent transition-all"></div>
            <span className="text-[10px] font-bold tracking-widest text-cyan-500 uppercase mb-3 block">{item.week}</span>
            <h4 className="text-lg font-bold text-white mb-2">{item.title}</h4>
            <p className="text-sm text-slate-400 mb-6 flex-1">{item.desc}</p>
            <div className="pt-4 border-t border-white/[0.05]">
              <p className="text-[10px] text-slate-500 font-mono uppercase">via {item.channels}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FinancialsTab() {
  const sponsorshipsConfig = [
    { id: 'platinum', tier: 'Platinum', price: 50000, color: 'text-white' },
    { id: 'gold', tier: 'Gold', price: 25000, color: 'text-yellow-400' },
    { id: 'silver', tier: 'Silver', price: 12000, color: 'text-slate-300' },
    { id: 'bronze', tier: 'Bronze', price: 6000, color: 'text-orange-400' },
  ];

  const scenarios = {
    A: { cost: 198000, label: 'Free Venue / AIM CSR', breakdown: [{l:'Venue', v:0}, {l:'F&B (150 pax)', v:120000}, {l:'AV Equipment', v:25000}, {l:'Materials', v:25000}, {l:'Certificates', v:10000}, {l:'Contingency', v:18000}, {l:'Speaker Fee', v:0}] },
    B: { cost: 321000, label: 'Hotel / AIM CSR', breakdown: [{l:'Venue', v:90000}, {l:'F&B', v:140000}, {l:'AV, Mats, Cont.', v:91000}, {l:'Speaker Fee', v:0}] },
    C: { cost: 423500, label: 'Hotel / Paid Speaker', breakdown: [{l:'Venue', v:110000}, {l:'F&B', v:150000}, {l:'AV, Mats, Cont.', v:123500}, {l:'Speaker Fee', v:40000}] }
  };

  const ticketPrices = { fullDay: 1000, halfDay: 700 };

  const [selectedScenario, setSelectedScenario] = useState('A');
  const [sponsors, setSponsors] = useState({ platinum: 1, gold: 2, silver: 3, bronze: 0 });
  const [tickets, setTickets] = useState({ fullDay: 100, halfDay: 30, complimentary: 50 });

  const formatCurrency = (amount) => `₱${amount.toLocaleString()}`;
  
  const totalSponsorship = sponsorshipsConfig.reduce((acc, sp) => acc + (sponsors[sp.id] * sp.price), 0);
  const totalTickets = (tickets.fullDay * ticketPrices.fullDay) + (tickets.halfDay * ticketPrices.halfDay);
  const totalRevenue = totalSponsorship + totalTickets;
  const totalCost = scenarios[selectedScenario].cost;
  const surplus = totalRevenue - totalCost;
  const sponsorshipGap = Math.max(0, totalCost - totalTickets);

  const updateCount = (obj, setter, key, delta) => {
    setter(prev => ({ ...prev, [key]: Math.max(0, prev[key] + delta) }));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* App-like Interactive Dashboard */}
      <div className="bg-[#0a0f1c] border border-white/10 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row">
        
        {/* LEFT COLUMN: Controls */}
        <div className="lg:w-3/5 p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-white/5 relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <h3 className="text-2xl font-black text-white mb-8 tracking-tight flex items-center">
            <Calculator className="mr-3 text-cyan-500" size={28}/> Projection Engine
          </h3>

          {/* Scenario Toggle & Breakdown */}
          <div className="mb-10">
            <div className="flex justify-between items-end mb-4">
              <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Base Cost Scenario</p>
            </div>
            <div className="flex bg-black/50 p-1.5 rounded-2xl border border-white/5">
              {Object.keys(scenarios).map(key => (
                <button
                  key={key}
                  onClick={() => setSelectedScenario(key)}
                  className={`flex-1 py-3 text-xs sm:text-sm font-bold rounded-xl transition-all ${
                    selectedScenario === key 
                      ? 'bg-white/10 text-white shadow-lg border border-white/10' 
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  <span className="block text-lg mb-1">{key}</span>
                  <span className="font-mono text-[10px] uppercase opacity-70">{formatCurrency(scenarios[key].cost)}</span>
                </button>
              ))}
            </div>

            {/* Restored Itemized Breakdown */}
            <div className="mt-4 bg-white/[0.02] border border-white/5 rounded-xl p-4">
              <p className="text-[10px] font-bold tracking-widest text-slate-500 uppercase mb-3">Itemized Breakdown</p>
              <div className="space-y-1.5">
                {scenarios[selectedScenario].breakdown.map((item, idx) => (
                  <div key={idx} className="flex justify-between text-xs font-mono text-slate-400">
                    <span>{item.l}</span>
                    <span className="text-slate-300">{formatCurrency(item.v)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Tickets */}
          <div className="mb-10">
            <p className="text-xs font-bold tracking-widest text-slate-500 uppercase mb-4">Attendance Mix</p>
            <div className="grid grid-cols-3 gap-3">
              {[
                { k: 'fullDay', l: 'Full Day', p: ticketPrices.fullDay },
                { k: 'halfDay', l: 'Half Day', p: ticketPrices.halfDay },
                { k: 'complimentary', l: 'Comps', p: 0, note: "CCCI/Sponsors" }
              ].map(t => (
                <div key={t.k} className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-4 flex flex-col items-center text-center">
                  <span className="text-xs font-bold text-slate-300 mb-1">{t.l}</span>
                  <span className="text-[10px] text-slate-500 font-mono mb-3">{t.p === 0 ? t.note : formatCurrency(t.p)}</span>
                  <div className="flex items-center justify-between w-full bg-black/40 rounded-lg p-1 border border-white/5">
                    <button onClick={() => updateCount(tickets, setTickets, t.k, -5)} className="p-1 text-slate-500 hover:text-white"><Minus size={14}/></button>
                    <span className="font-mono font-bold text-white">{tickets[t.k]}</span>
                    <button onClick={() => updateCount(tickets, setTickets, t.k, 5)} className="p-1 text-slate-500 hover:text-white"><Plus size={14}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sponsors */}
          <div>
            <div className="flex justify-between items-end mb-4">
              <p className="text-xs font-bold tracking-widest text-slate-500 uppercase">Sponsorship Slots</p>
              
              {/* Restored Target Gap Split */}
              <div className="flex gap-4 text-right">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">JCI Gap (60%)</p>
                  <p className="font-mono text-sm font-bold text-cyan-400">{formatCurrency(sponsorshipGap * 0.6)}</p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">CCCI Gap (40%)</p>
                  <p className="font-mono text-sm font-bold text-emerald-400">{formatCurrency(sponsorshipGap * 0.4)}</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              {sponsorshipsConfig.map(sp => (
                <div key={sp.id} className="flex items-center justify-between bg-white/[0.02] border border-white/[0.05] p-3 rounded-xl">
                  <div className="w-1/3">
                    <span className={`text-sm font-bold ${sp.color}`}>{sp.tier}</span>
                    <span className="hidden sm:block text-[10px] font-mono text-slate-500">{formatCurrency(sp.price)}</span>
                  </div>
                  <div className="flex items-center bg-black/40 rounded-lg p-1 border border-white/5">
                    <button onClick={() => updateCount(sponsors, setSponsors, sp.id, -1)} className="px-2 py-1 text-slate-500 hover:text-white"><Minus size={14}/></button>
                    <span className="w-6 text-center font-mono font-bold text-white">{sponsors[sp.id]}</span>
                    <button onClick={() => updateCount(sponsors, setSponsors, sp.id, 1)} className="px-2 py-1 text-slate-500 hover:text-white"><Plus size={14}/></button>
                  </div>
                  <div className="w-1/4 text-right font-mono text-sm text-slate-300">
                    {formatCurrency(sponsors[sp.id] * sp.price)}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Output Terminal */}
        <div className="lg:w-2/5 bg-black/20 p-8 md:p-12 relative flex flex-col">
          <div className="mb-auto">
            <h3 className="text-xs font-bold tracking-[0.2em] text-slate-500 uppercase mb-8">Live Output</h3>
            
            <div className="space-y-4 font-mono text-sm mb-8">
              <div className="flex justify-between text-slate-400">
                <span>Base Cost</span>
                <span>{formatCurrency(totalCost)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Ticket Revenue</span>
                <span className="text-white">+{formatCurrency(totalTickets)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Sponsorships</span>
                <span className="text-white">+{formatCurrency(totalSponsorship)}</span>
              </div>
              <div className="h-px bg-white/10 w-full my-4"></div>
              <div className="flex justify-between text-lg">
                <span className="font-sans font-bold text-slate-300">Net Position</span>
                <span className={`font-bold ${surplus >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                  {surplus >= 0 ? '+' : ''}{formatCurrency(surplus)}
                </span>
              </div>
            </div>
          </div>

          {/* Dynamic Distribution Module */}
          <div className={`transition-all duration-500 ${surplus > 0 ? 'opacity-100 translate-y-0' : 'opacity-20 translate-y-4 pointer-events-none'}`}>
            <div className="p-6 bg-white/[0.03] border border-white/10 rounded-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-cyan-500/5"></div>
              <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4 relative z-10">Surplus Distribution</p>
              
              <div className="space-y-4 relative z-10">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-sm font-bold text-white">JCI Cebu</span>
                    <span className="text-[10px] text-cyan-400 uppercase tracking-wider">Youth ACCESS Fund</span>
                  </div>
                  <span className="font-mono text-xl font-bold text-cyan-400">{formatCurrency(surplus > 0 ? surplus * 0.6 : 0)}</span>
                </div>
                
                <div className="h-px bg-white/5 w-full"></div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <span className="block text-sm font-bold text-white">CCCI</span>
                    <span className="text-[10px] text-emerald-400 uppercase tracking-wider">Retained Margin</span>
                  </div>
                  <span className="font-mono text-xl font-bold text-emerald-400">{formatCurrency(surplus > 0 ? surplus * 0.4 : 0)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PartnershipTab({ setActiveTab }) {
  const steps = [
    "CCCI Board approves co-organizer partnership (Before April 14).",
    "JCI Cebu submits draft MOA within 5 business days.",
    "MOA signed and partnership activated.",
    "Joint sponsorship outreach begins.",
    "Venue confirmed and date locked (Target: end of April).",
    "Session 3 online training promoted to CCCI members.",
    "Summit Day: Full-day experience (May 2026).",
    "Joint impact report & financials delivered (Within 2 weeks)."
  ];

  return (
    <div className="space-y-8">
      
      {/* The Exchange */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-[2rem]">
          <h4 className="text-sm font-bold text-cyan-400 uppercase tracking-widest mb-6">What JCI Asks of CCCI</h4>
          <ul className="space-y-4 text-sm">
            <ListItem color="text-cyan-400">Co-organizer status & event branding.</ListItem>
            <ListItem color="text-cyan-400">Member network promotion via existing channels.</ListItem>
            <ListItem color="text-cyan-400">Warm introductions for 40% shared sponsorship goal.</ListItem>
          </ul>
        </div>
        <div className="bg-white/[0.02] border border-white/[0.05] p-8 rounded-[2rem]">
          <h4 className="text-sm font-bold text-emerald-400 uppercase tracking-widest mb-6">What JCI Brings</h4>
          <ul className="space-y-4 text-sm">
            <ListItem color="text-emerald-400">Full event production & logistics cost absorbed.</ListItem>
            <ListItem color="text-emerald-400">AIM Academic partnership & cohort speakers.</ListItem>
            <ListItem color="text-emerald-400">All marketing content & design ready-to-post.</ListItem>
          </ul>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Partner Roles */}
        <GlassCard>
          <h3 className="text-2xl font-bold text-white mb-6 flex items-center tracking-tight">
            <Building className="mr-3 text-cyan-400" /> Partner Architecture
          </h3>
          <div className="space-y-4">
            {[
              { r: "Lead Organizer", n: "JCI Cebu", s: "Confirmed", c: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
              { r: "Academic Partner", n: "AIM", s: "In Progress", c: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20" },
              { r: "Co-Organizer", n: "CCCI", s: "Proposed", c: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
              { r: "Content Partner", n: "PICPA Cebu", s: "In Discussion", c: "bg-purple-500/10 text-purple-400 border-purple-500/20" }
            ].map((p, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/[0.05] p-4 rounded-xl flex justify-between items-center">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">{p.r}</p>
                  <p className="font-bold text-white text-lg">{p.n}</p>
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-md border ${p.c}`}>
                  {p.s}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-6 flex flex-col">
          {/* Social Impact Teaser */}
          <div className="bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-[2rem] p-8 group relative overflow-hidden flex-1 flex flex-col justify-center">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors"></div>
            <Heart size={32} className="text-emerald-400 mb-4 relative z-10" />
            <h3 className="text-xl font-bold text-white mb-2 tracking-tight relative z-10">Social Impact: Youth ACCESS</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 relative z-10">
              JCI Cebu's 60% share goes entirely to AI literacy training. We build a pipeline for the next generation.
            </p>
            <button 
              onClick={() => setActiveTab('youth')}
              className="mt-auto self-start px-6 py-3 bg-white/[0.03] hover:bg-white/[0.1] text-white border border-white/10 rounded-full text-sm font-bold transition-all flex items-center relative z-10 backdrop-blur-md"
            >
              View Full Impact Story <ArrowRight className="ml-2" size={16}/>
            </button>
          </div>

          {/* Governance */}
          <div className="bg-white/[0.02] border border-white/[0.05] rounded-[2rem] p-6">
            <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-4">Governance</h3>
            <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2 mb-2">
              <span className="text-slate-500">Post-Event Report</span>
              <span className="text-white font-mono">Within 14 Days</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Surplus Disbursement</span>
              <span className="text-white font-mono">Within 30 Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <GlassCard>
        <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">Execution Sequence</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-black/20 border border-white/5 p-5 rounded-2xl flex flex-col">
              <span className="text-4xl font-black text-white/5 mb-2 leading-none tracking-tighter">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <p className="text-sm text-slate-300 font-medium leading-relaxed mt-auto">
                {step}
              </p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

function YouthAccessTab() {
  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Cinematic Hero */}
      <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-b from-[#021812] to-[#010a08] border border-emerald-900/30 px-6 py-20 md:py-32 text-center shadow-2xl">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
        <div className="absolute top-[-50%] left-[50%] translate-x-[-50%] w-[80%] h-[100%] rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-emerald-500/10 rounded-full mb-8 border border-emerald-500/20">
            <Heart className="text-emerald-400" size={24} />
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-8 leading-[1.1]">
            Every ticket sold funds AI training for youth who cannot afford it.
          </h2>
          <p className="text-xl text-emerald-200/80 font-medium max-w-2xl mx-auto leading-relaxed">
            The Applied AI Summit is not just an event for business. It is a technological pipeline for the next generation.
          </p>
        </div>
      </div>

      {/* The Pipeline Visual */}
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative">
          <div className="hidden md:block absolute top-1/2 left-10 right-10 h-px bg-gradient-to-r from-transparent via-emerald-500/30 to-transparent -z-10"></div>
          
          <div className="bg-[#0a0f1c] border border-white/10 p-8 rounded-[2rem] w-full md:w-1/3 text-center relative shadow-xl">
            <Ticket className="mx-auto text-slate-400 mb-4" size={32} />
            <h4 className="text-lg font-bold text-white mb-2">Registration</h4>
            <p className="text-sm text-slate-500">Professionals invest in upskilling.</p>
          </div>
          
          <div className="bg-[#0a0f1c] border border-white/10 p-8 rounded-[2rem] w-full md:w-1/3 text-center relative shadow-xl">
            <Zap className="mx-auto text-cyan-400 mb-4" size={32} />
            <h4 className="text-lg font-bold text-white mb-2">Summit Success</h4>
            <p className="text-sm text-slate-500">Costs recovered, surplus generated.</p>
          </div>
          
          <div className="bg-emerald-950/40 border border-emerald-500/30 p-8 rounded-[2rem] w-full md:w-1/3 text-center relative shadow-[0_0_30px_rgba(16,185,129,0.1)]">
            <Heart className="mx-auto text-emerald-400 mb-4" size={32} />
            <h4 className="text-lg font-bold text-white mb-2">Youth ACCESS</h4>
            <p className="text-sm text-emerald-200/70">60% funds community training.</p>
          </div>
        </div>
      </div>

      {/* Beneficiaries Grid */}
      <div>
        <h3 className="text-2xl font-bold text-white mb-6">Who Are The Beneficiaries?</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {[
            { i: Users, c: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", t: "Out-of-School Youth", d: "Young adults seeking economic reentry.", l: "Prompt engineering for freelancing." },
            { i: Home, c: "text-orange-400", bg: "bg-orange-500/10", border: "border-orange-500/20", t: "Orphanage Residents", d: "Youth transitioning to independent life.", l: "Resume & interview bot simulation." },
            { i: Building, c: "text-cyan-400", bg: "bg-cyan-500/10", border: "border-cyan-500/20", t: "Community Groups", d: "Barangay-level organizations.", l: "Automating community reporting." },
            { i: Wrench, c: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20", t: "Vocational Learners", d: "Students in non-traditional tracks.", l: "AI tools specific to their trades." }
          ].map((item, idx) => (
            <div key={idx} className="bg-white/[0.02] border border-white/[0.05] p-6 rounded-3xl flex gap-5 hover:bg-white/[0.04] transition-colors">
              <div className={`${item.bg} ${item.border} border w-14 h-14 rounded-2xl flex items-center justify-center shrink-0`}>
                <item.i className={item.c} size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1 tracking-tight">{item.t}</h4>
                <p className="text-sm text-slate-400 mb-3">{item.d}</p>
                <p className="text-xs font-mono text-slate-300"><span className={item.c}>Output:</span> {item.l}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restored Logistics Strip */}
      <div className="bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] p-10">
        <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">How It Works Logistically</h3>
        <div className="grid lg:grid-cols-5 gap-6">
          {[
            {s: '1', t: 'Identify', d: 'JCI selects partner community or institution.'},
            {s: '2', t: 'Secure', d: 'Accessible lab with internet & PCs is booked.'},
            {s: '3', t: 'Deliver', d: 'Half-day practical, zero-jargon AI training.'},
            {s: '4', t: 'Output', d: 'Working AI tool & completion certificate.'},
            {s: '5', t: 'Submit', d: 'Session documented for AIM CSR proposal.', highlight: true}
          ].map((step, idx) => (
            <div key={idx} className="relative flex flex-col">
              {idx < 4 && <div className="hidden lg:block absolute top-6 left-12 right-0 h-px bg-gradient-to-r from-white/10 to-transparent"></div>}
              <div className={`w-12 h-12 rounded-full border mb-4 flex items-center justify-center text-lg font-black relative z-10 ${step.highlight ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-[#0a0f1c] border-white/20 text-white'}`}>
                {step.s}
              </div>
              <h4 className={`font-bold mb-2 ${step.highlight ? 'text-emerald-400' : 'text-white'}`}>{step.t}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{step.d}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AIM CSR & Co-Credit */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-white/[0.02] border border-white/[0.05] rounded-[2.5rem] p-10">
          <GraduationCap className="text-cyan-400 mb-6" size={40} />
          <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">The AIM CSR Proposal</h4>
          <p className="text-slate-400 leading-relaxed">
            JCI intends to formally propose this program to AIM as a joint CSR initiative, co-owning Youth ACCESS as a community extension of their MAIDA program. For AIM, this is a strong CSR narrative. For participants, AIM's name on a certificate carries immense employment weight.
          </p>
        </div>

        <div className="bg-gradient-to-br from-emerald-950/50 to-transparent border border-emerald-900/50 rounded-[2.5rem] p-10 flex flex-col justify-center">
          <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">A Reinvestment With Your Name On It</h3>
          <p className="text-slate-300 leading-relaxed mb-6">
            As co-organizer, CCCI's name is on every Youth ACCESS session — in documentation, in certificates, and in the CSR proposal submitted to AIM. 
          </p>
          <p className="text-emerald-400 font-bold border-l-2 border-emerald-500 pl-4 py-1">
            This is not a donation. It is a reinvestment that carries your identity into Cebu's underserved communities.
          </p>
        </div>
      </div>
    </div>
  );
}

// --- UTILITY COMPONENTS ---

function GlassCard({ children, featured = false }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] p-8 md:p-10 transition-all duration-500 ${
      featured 
        ? 'bg-gradient-to-br from-white/[0.05] to-transparent border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)]' 
        : 'bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04]'
    }`}>
      {children}
    </div>
  );
}

function ListItem({ children, color = "text-cyan-400" }) {
  return (
    <li className="flex items-start">
      <CheckCircle className={`mt-1 mr-3 flex-shrink-0 ${color}`} size={16} />
      <span className="text-slate-300 leading-relaxed">{children}</span>
    </li>
  );
}

function StatBox({ icon: Icon, label, value }) {
  return (
    <div className="bg-white/[0.02] border border-white/[0.05] rounded-2xl p-5 flex flex-col items-center text-center hover:bg-white/[0.04] transition-colors">
      <Icon size={24} className="text-cyan-400 mb-3 opacity-80 drop-shadow-md" />
      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-1">{label}</p>
      <p className="text-lg font-black text-white tracking-tight">{value}</p>
    </div>
  );
}