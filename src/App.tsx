/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Instagram, Twitter, Github, CheckCircle2, Settings, X, Save, RotateCcw } from "lucide-react";
import React, { useState, useEffect, useCallback } from "react";

// Default Settings
const DEFAULT_SETTINGS = {
  logoText: "Lumina",
  topLabel: "The future of digital craft",
  mainTitle1: "Something",
  mainTitle2: "Extraordinary",
  description: "We're meticulously crafting a new standard for online experiences. Sign up to be the first to know when we unveil.",
  launchDate: "2026-05-01T00:00:00Z",
  copyright: "Lumina Studio. All rights reserved.",
  twitterUrl: "#",
  instagramUrl: "#",
  githubUrl: "#",
};

export default function App() {
  const currentYear = new Date().getFullYear();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [email, setEmail] = useState("");
  const [showDashboard, setShowDashboard] = useState(false);
  
  // Settings State
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem("coming-soon-settings");
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  });

  // Temp settings for the dashboard form
  const [tempSettings, setTempSettings] = useState(settings);

  const saveSettings = () => {
    setSettings(tempSettings);
    localStorage.setItem("coming-soon-settings", JSON.stringify(tempSettings));
    setShowDashboard(false);
  };

  const resetSettings = () => {
    if (confirm("Reset all customizations to default?")) {
      setSettings(DEFAULT_SETTINGS);
      setTempSettings(DEFAULT_SETTINGS);
      localStorage.removeItem("coming-soon-settings");
    }
  };

  const calculateTimeLeft = useCallback(() => {
    const difference = +new Date(settings.launchDate) - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: false
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isFinished: false
      };
    } else {
      timeLeft.isFinished = true;
    }

    return timeLeft;
  }, [settings.launchDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && email.includes("@")) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  const timerItems = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-white selection:text-black overflow-hidden relative flex flex-col">
      {/* Atmospheric Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-purple-900/20 blur-[120px] rounded-full opacity-50" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[60%] bg-blue-900/20 blur-[120px] rounded-full opacity-50" />
      </div>

      {/* Navigation / Header */}
      <header className="relative z-10 p-8 md:p-12 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
            <Sparkles className="text-black w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter uppercase">{settings.logoText}</span>
        </motion.div>

        <div className="flex items-center gap-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-white/50"
          >
            <a href="#" className="hover:text-white transition-colors">Journal</a>
            <a href="#" className="hover:text-white transition-colors">Manifesto</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </motion.div>
          
          <button 
            onClick={() => setShowDashboard(true)}
            className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors border border-white/10"
            title="Open Dashboard"
          >
            <Settings className="w-5 h-5 text-white/60" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow relative z-10 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="inline-block text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-white/40 mb-6"
          >
            {timeLeft.isFinished ? "We have arrived" : settings.topLabel}
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9] mb-8"
          >
            {timeLeft.isFinished ? "We are" : settings.mainTitle1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 italic font-serif font-light">
              {timeLeft.isFinished ? "Live Now" : settings.mainTitle2}
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-lg md:text-xl text-white/60 max-w-xl mx-auto mb-12 font-light leading-relaxed"
          >
            {timeLeft.isFinished 
              ? "The wait is over. Explore our new digital universe and discover what we've been building."
              : settings.description
            }
          </motion.p>

          {!timeLeft.isFinished && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16 max-w-2xl mx-auto"
            >
              {timerItems.map((item) => (
                <div key={item.label} className="flex flex-col items-center">
                  <div className="relative w-20 h-24 md:w-24 md:h-32 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden mb-3">
                    <AnimatePresence mode="popLayout">
                      <motion.span
                        key={item.value}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="text-3xl md:text-5xl font-bold tracking-tighter"
                      >
                        {item.value.toString().padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-white/30 font-semibold">
                    {item.label}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full max-w-md"
                >
                  <div className="relative group w-full sm:w-80">
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email" 
                      className="w-full bg-white/5 border border-white/10 rounded-full px-6 py-4 outline-none focus:border-white/30 transition-all text-sm"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full sm:w-auto bg-white text-black font-bold px-10 py-4 rounded-full hover:bg-white/90 transition-all active:scale-95 text-sm uppercase tracking-widest"
                  >
                    Notify Me
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 px-8 py-4 rounded-full"
                >
                  <CheckCircle2 className="text-green-400 w-5 h-5" />
                  <span className="text-sm font-medium tracking-wide">You're on the list. See you soon.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-xs text-white/30 uppercase tracking-[0.2em]"
        >
          © {currentYear} {settings.copyright}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="flex gap-6"
        >
          <a href={settings.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
            <Twitter className="w-5 h-5" />
          </a>
          <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
            <Instagram className="w-5 h-5" />
          </a>
          <a href={settings.githubUrl} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </motion.div>
      </footer>

      {/* Customization Dashboard Overlay */}
      <AnimatePresence>
        {showDashboard && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDashboard(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40"
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0a] border-l border-white/10 z-50 overflow-y-auto p-8 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
                  <p className="text-white/40 text-sm">Customize your landing page</p>
                </div>
                <button 
                  onClick={() => setShowDashboard(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-white/60" />
                </button>
              </div>

              <div className="space-y-8">
                {/* Brand Section */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Brand Identity</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Logo Text</label>
                      <input 
                        type="text" 
                        value={tempSettings.logoText}
                        onChange={(e) => setTempSettings({ ...tempSettings, logoText: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Copyright Text</label>
                      <input 
                        type="text" 
                        value={tempSettings.copyright}
                        onChange={(e) => setTempSettings({ ...tempSettings, copyright: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                  </div>
                </section>

                {/* Hero Section */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Hero Content</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Top Label</label>
                      <input 
                        type="text" 
                        value={tempSettings.topLabel}
                        onChange={(e) => setTempSettings({ ...tempSettings, topLabel: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Title Line 1</label>
                        <input 
                          type="text" 
                          value={tempSettings.mainTitle1}
                          onChange={(e) => setTempSettings({ ...tempSettings, mainTitle1: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Title Line 2</label>
                        <input 
                          type="text" 
                          value={tempSettings.mainTitle2}
                          onChange={(e) => setTempSettings({ ...tempSettings, mainTitle2: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Description</label>
                      <textarea 
                        rows={3}
                        value={tempSettings.description}
                        onChange={(e) => setTempSettings({ ...tempSettings, description: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm resize-none"
                      />
                    </div>
                  </div>
                </section>

                {/* Launch Section */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Launch Schedule</h3>
                  <div>
                    <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Launch Date (ISO Format)</label>
                    <input 
                      type="text" 
                      value={tempSettings.launchDate}
                      onChange={(e) => setTempSettings({ ...tempSettings, launchDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      placeholder="YYYY-MM-DDTHH:MM:SSZ"
                    />
                  </div>
                </section>

                {/* Socials Section */}
                <section>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-white/20 mb-4">Social Links</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Twitter URL</label>
                      <input 
                        type="text" 
                        value={tempSettings.twitterUrl}
                        onChange={(e) => setTempSettings({ ...tempSettings, twitterUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Instagram URL</label>
                      <input 
                        type="text" 
                        value={tempSettings.instagramUrl}
                        onChange={(e) => setTempSettings({ ...tempSettings, instagramUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/40 mb-2 uppercase tracking-wider">Github URL</label>
                      <input 
                        type="text" 
                        value={tempSettings.githubUrl}
                        onChange={(e) => setTempSettings({ ...tempSettings, githubUrl: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 outline-none focus:border-white/30 transition-all text-sm"
                      />
                    </div>
                  </div>
                </section>

                {/* Actions */}
                <div className="pt-8 flex gap-4">
                  <button 
                    onClick={saveSettings}
                    className="flex-grow bg-white text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-white/90 transition-all active:scale-95 text-sm uppercase tracking-widest"
                  >
                    <Save className="w-4 h-4" />
                    Save Changes
                  </button>
                  <button 
                    onClick={resetSettings}
                    className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors"
                    title="Reset to Defaults"
                  >
                    <RotateCcw className="w-5 h-5 text-white/60" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Decorative Noise Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
