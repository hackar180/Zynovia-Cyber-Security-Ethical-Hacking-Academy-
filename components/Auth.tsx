
import React, { useState } from 'react';
import { UserPlus, ShieldCheck } from 'lucide-react';
import { StudentProfile } from '../types';

interface AuthProps {
  onRegister: (profile: StudentProfile) => void;
}

const Auth: React.FC<AuthProps> = ({ onRegister }) => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email) return;

    const newProfile: StudentProfile = {
      username,
      email,
      joinDate: new Date().toLocaleDateString(),
      studentId: `ZY-${Math.floor(Math.random() * 900000 + 100000)}`
    };
    
    // Save to local storage for persistence & count simulation
    const currentCount = parseInt(localStorage.getItem('student_count') || '1240');
    localStorage.setItem('student_count', (currentCount + 1).toString());
    
    onRegister(newProfile);
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="cyber-card p-8 rounded-2xl border-2 border-sky-500/30">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sky-500/10 rounded-full mb-4">
            <UserPlus className="w-8 h-8 text-sky-400" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Join the Academy</h2>
          <p className="text-slate-400">Create your student profile to access 300+ professional tools</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Full Name / Alias</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. ShadowWalker"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@email.com"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-sky-500 text-white"
            />
          </div>

          <div className="flex items-start gap-3 p-3 bg-red-950/20 border border-red-900/30 rounded-lg">
            <ShieldCheck className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            <p className="text-xs text-red-300">
              By registering, you agree to our <strong>Ethical Development Policy</strong>. This platform is for educational purposes ONLY.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-sky-900/20"
          >
            Create Profile & Enter
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;
