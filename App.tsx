
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Shield, 
  Search, 
  MessageCircle, 
  Phone, 
  Send, 
  Facebook, 
  Menu, 
  X, 
  User, 
  Lock,
  MapPin,
  Contact,
  MessageSquare,
  Camera,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { 
  ACADEMY_NAME, 
  TAGLINE, 
  WHATSAPP_LINK, 
  CALL_NUMBER, 
  ALL_TOOLS 
} from './constants';
import { StudentProfile, ToolCategory } from './types';
import ToolCard from './components/ToolCard';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ToolCategory | 'All'>('All');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [studentCount, setStudentCount] = useState(1240);

  useEffect(() => {
    // Initialize student count from local storage
    const storedCount = localStorage.getItem('student_count');
    if (storedCount) {
      setStudentCount(parseInt(storedCount));
    } else {
      localStorage.setItem('student_count', '1240');
    }

    // Check if profile exists
    const savedProfile = localStorage.getItem('user_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const filteredTools = useMemo(() => {
    return ALL_TOOLS.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           tool.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleRegister = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    localStorage.setItem('user_profile', JSON.stringify(newProfile));
    const newCount = parseInt(localStorage.getItem('student_count') || '1240');
    setStudentCount(newCount);
    window.scrollTo(0, 0);
  };

  const logout = () => {
    localStorage.removeItem('user_profile');
    setProfile(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-sky-900/30">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-sky-500/10 rounded-lg border border-sky-500/30">
              <Shield className="w-6 h-6 text-sky-400" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight">
                <span className="block text-sky-400">Zynovia</span>
                <span className="text-xs text-slate-400 uppercase tracking-widest font-mono">Cyber Security Academy</span>
              </h1>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a href="#about" className="text-sm text-slate-300 hover:text-sky-400 transition-colors">Academy</a>
            <a href="#risks" className="text-sm text-slate-300 hover:text-sky-400 transition-colors">DroidGuard</a>
            {profile && (
              <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
                <div className="text-right">
                  <p className="text-xs font-bold text-white">{profile.username}</p>
                  <p className="text-[10px] text-sky-500 mono">{profile.studentId}</p>
                </div>
                <button onClick={logout} className="p-2 bg-slate-800 rounded-full hover:bg-red-900/30 transition-colors">
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            )}
          </nav>

          <button className="md:hidden p-2 text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950 md:hidden pt-20 px-6">
          <nav className="flex flex-col gap-8 text-xl">
            <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-slate-300">The Academy</a>
            <a href="#risks" onClick={() => setIsMenuOpen(false)} className="text-slate-300">Privacy Risks</a>
            {profile ? (
              <button onClick={() => { logout(); setIsMenuOpen(false); }} className="text-red-400 text-left">Logout</button>
            ) : (
              <button onClick={() => setIsMenuOpen(false)} className="text-sky-400 text-left font-bold">Join Now</button>
            )}
          </nav>
        </div>
      )}

      <main className="flex-grow">
        {!profile ? (
          <>
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent_70%)] pointer-events-none" />
              <div className="container mx-auto px-4 text-center relative">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/10 border border-sky-500/20 rounded-full mb-6">
                  <Zap className="w-4 h-4 text-sky-400" />
                  <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">{studentCount}+ Active Students</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tighter">
                  Master the Art of <br />
                  <span className="gradient-text">Ethical Hacking</span>
                </h2>
                <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                  Join {ACADEMY_NAME}. Deep dive into {TAGLINE} with our professional toolkit and security awareness platform.
                </p>
                <Auth onRegister={handleRegister} />
              </div>
            </section>

            {/* DroidGuard Risk Section */}
            <section id="risks" className="py-20 bg-slate-900/50">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center border border-red-500/20">
                      <AlertTriangle className="text-red-500 w-6 h-6" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-white">DroidGuard: Privacy Risk Awareness</h2>
                      <p className="text-slate-400">Understanding sensitive mobile permissions and data safety.</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="cyber-card p-6 rounded-xl border-l-4 border-l-red-500">
                      <div className="flex items-center gap-3 mb-3">
                        <MapPin className="text-red-400 w-5 h-5" />
                        <h3 className="font-bold text-lg">Location Tracking Risk</h3>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Allows an app to track your physical movements in real-time. Unauthorized access leads to physical safety risks and stalking behaviors.
                      </p>
                    </div>

                    <div className="cyber-card p-6 rounded-xl border-l-4 border-l-orange-500">
                      <div className="flex items-center gap-3 mb-3">
                        <Contact className="text-orange-400 w-5 h-5" />
                        <h3 className="font-bold text-lg">Contact List Access</h3>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Grants access to your address book, including private numbers and emails. Spyware often exfiltrates this for social engineering attacks.
                      </p>
                    </div>

                    <div className="cyber-card p-6 rounded-xl border-l-4 border-l-yellow-500">
                      <div className="flex items-center gap-3 mb-3">
                        <MessageSquare className="text-yellow-400 w-5 h-5" />
                        <h3 className="font-bold text-lg">SMS/Message Interception</h3>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Allows an app to read 2FA codes and private conversations. A major entry point for financial theft and identity hijacking.
                      </p>
                    </div>

                    <div className="cyber-card p-6 rounded-xl border-l-4 border-l-blue-500">
                      <div className="flex items-center gap-3 mb-3">
                        <Camera className="text-blue-400 w-5 h-5" />
                        <h3 className="font-bold text-lg">Media & Camera Risk</h3>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed">
                        Unvetted access allows background recording or photo capture. This violates private space and can be used for blackmail.
                      </p>
                    </div>
                  </div>

                  <div className="mt-12 p-8 rounded-2xl bg-slate-950 border border-slate-800">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Lock className="text-sky-400 w-5 h-5" /> Critical Security Knowledge
                    </h3>
                    <div className="grid md:grid-cols-3 gap-8">
                      <div>
                        <h4 className="font-bold text-sky-400 mb-2">Privacy</h4>
                        <p className="text-xs text-slate-400">Apps collecting data without clear benefit are categorized as Spyware or Stalkerware.</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-sky-400 mb-2">Legality</h4>
                        <p className="text-xs text-slate-400">Exfiltrating data without informed consent is illegal in most jurisdictions globally.</p>
                      </div>
                      <div>
                        <h4 className="font-bold text-sky-400 mb-2">Licensing</h4>
                        <p className="text-xs text-slate-400">Bypassing licenses or using cracked software introduces malware into your environment.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        ) : (
          /* Logged In Dashboard */
          <section className="py-12 container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
              <div>
                <h2 className="text-4xl font-extrabold text-white mb-2">Student Dashboard</h2>
                <p className="text-slate-400 flex items-center gap-2">
                  <User className="w-4 h-4 text-sky-500" /> Welcome back, {profile.username}
                </p>
              </div>

              <div className="w-full md:w-auto flex flex-col sm:flex-row gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search 300+ tools..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full sm:w-64 bg-slate-900 border border-slate-700 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:ring-1 focus:ring-sky-500"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as any)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="All">All Categories</option>
                  {Object.values(ToolCategory).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.length > 0 ? (
                filteredTools.map(tool => (
                  <ToolCard key={tool.id} tool={tool} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="inline-flex p-6 bg-slate-900 rounded-full mb-4">
                    <Search className="w-12 h-12 text-slate-700" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-300">No tools found</h3>
                  <p className="text-slate-500">Try adjusting your search or category filter.</p>
                </div>
              )}
            </div>
            
            <div className="mt-12 text-center text-slate-500 text-sm italic">
              Showing {filteredTools.length} of {ALL_TOOLS.length} professional tools available in your current tier.
            </div>
          </section>
        )}
      </main>

      {/* Floating Contact Sidebar */}
      <div className="fixed bottom-8 right-8 flex flex-col gap-4 z-50">
        <a 
          href={WHATSAPP_LINK} 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg shadow-green-900/40 transition-transform hover:scale-110 active:scale-95"
          title="WhatsApp Us"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute right-full mr-4 bg-green-600 text-xs font-bold px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            WhatsApp Help
          </span>
        </a>
        <a 
          href={`tel:${CALL_NUMBER}`} 
          className="group relative flex items-center justify-center w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg shadow-blue-900/40 transition-transform hover:scale-110 active:scale-95"
          title="Call Principal"
        >
          <Phone className="w-7 h-7" />
          <span className="absolute right-full mr-4 bg-blue-700 text-xs font-bold px-3 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
            Direct Call
          </span>
        </a>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-8 h-8 text-sky-400" />
                <h3 className="text-2xl font-bold text-white tracking-tight">{ACADEMY_NAME}</h3>
              </div>
              <p className="text-slate-400 mb-6 max-w-md">
                Dedicated to professional security training, ethical exploit development, and comprehensive privacy protection awareness.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-sky-400 transition-colors"><Facebook /></a>
                <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-sky-400 transition-colors"><Send /></a>
                <a href="#" className="p-2 bg-slate-900 rounded-lg hover:text-sky-400 transition-colors"><MessageCircle /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-widest">Navigation</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#" className="hover:text-sky-400">Home</a></li>
                <li><a href="#about" className="hover:text-sky-400">Academy Overview</a></li>
                <li><a href="#risks" className="hover:text-sky-400">DroidGuard Info</a></li>
                <li><a href="#" className="hover:text-sky-400">Ethical Policy</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-4 uppercase text-xs tracking-widest">Contact Info</h4>
              <ul className="space-y-4 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-sky-500" />
                  <span>+880 17364 28130</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="w-4 h-4 text-green-500" />
                  <span>WhatsApp Verified</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-red-500" />
                  <span>Kuyasa, Global Operations</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>DroidGuard Educational Platform © 2026. All Rights Reserved.</p>
            <div className="flex gap-6">
              <span>Notice: Ethical Development Policy Active</span>
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
