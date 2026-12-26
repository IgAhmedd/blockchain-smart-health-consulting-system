import React, { useState } from 'react';
import { 
  Shield, 
  Home,
  Stethoscope, 
  Calendar, 
  Activity, 
  FileText, 
  Cpu, 
  BookOpen, 
  User, 
  LogOut, 
  Menu, 
  X,
  ArrowRight
} from 'lucide-react';
import { User as UserType } from '../types';

interface NavbarProps {
  currentUser: UserType | null;
  activeTab: string;
  onSelectTab?: (tab: string) => void;
  setActiveTab: (tab: string) => void;
  onRoleChange?: (role: 'PATIENT' | 'DOCTOR' | 'ADMIN') => void;
  onSwitchUser?: (email: string) => void;
  onOpenAuthModal?: (mode: 'login' | 'register') => void;
  onOpenAuth?: () => void;
  onOpenAcademicModal?: () => void;
  onOpenProjectInfo?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  activeTab,
  onSelectTab,
  setActiveTab,
  onSwitchUser,
  onRoleChange,
  onOpenAuthModal,
  onOpenAuth,
  onOpenAcademicModal,
  onOpenProjectInfo,
  onLogout,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleTab = (tab: string) => {
    if (onSelectTab) {
      onSelectTab(tab);
    } else if (setActiveTab) {
      setActiveTab(tab);
    }
    setMobileMenuOpen(false);
    setShowUserMenu(false);
  };

  const handleAuth = (mode: 'login' | 'register' = 'login') => {
    if (onOpenAuthModal) {
      onOpenAuthModal(mode);
    } else if (onOpenAuth) {
      onOpenAuth();
    }
    setMobileMenuOpen(false);
    setShowUserMenu(false);
  };

  const handleAcademic = () => {
    if (onOpenAcademicModal) {
      onOpenAcademicModal();
    } else if (onOpenProjectInfo) {
      onOpenProjectInfo();
    }
    setMobileMenuOpen(false);
    setShowUserMenu(false);
  };

  const handleSwitch = (identifier: string) => {
    if (onSwitchUser) {
      onSwitchUser(identifier);
    } else if (onRoleChange) {
      if (identifier.includes('doc') || identifier.includes('priya') || identifier.includes('rajesh')) {
        onRoleChange('DOCTOR');
      } else if (identifier.includes('admin')) {
        onRoleChange('ADMIN');
      } else {
        onRoleChange('PATIENT');
      }
    }
    setShowUserMenu(false);
  };

  const handleExit = () => {
    if (onLogout) {
      onLogout();
    }
    setMobileMenuOpen(false);
    setShowUserMenu(false);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'consultations', label: 'Consultations', icon: Activity },
    { id: 'records', label: 'Records', icon: FileText },
    { id: 'blockchain', label: 'Blockchain', icon: Cpu },
  ];

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* 1. Left: SmartHealth Brand Logo */}
          <div
            id="brand-logo"
            onClick={() => handleTab('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-bold text-lg tracking-tight text-white">
                Smart<span className="text-cyan-400">Health</span>
              </span>
            </div>
          </div>

          {/* 2. Center: ONLY the 6 Main Navigation Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-${item.id}`}
                  onClick={() => handleTab(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/70 border border-transparent'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* 3. Right: Team & Docs button, User name with small role badge, Logout icon */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Team & Docs button */}
            <button
              id="btn-team-docs"
              onClick={handleAcademic}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-950/40 border border-amber-800/60 hover:bg-amber-900/50 hover:border-amber-700 transition-colors"
              title="View Academic Project Documentation & Team Details"
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Team & Docs</span>
            </button>

            {/* User Profile / Auth */}
            {currentUser ? (
              <div className="relative flex items-center gap-2 pl-1 border-l border-slate-800">
                <button
                  id="btn-user-profile"
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    showUserMenu || activeTab === 'dashboard'
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50'
                      : 'bg-slate-800/80 text-slate-200 border-slate-700 hover:bg-slate-700/80'
                  }`}
                  title="Switch patient or view account"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="max-w-[110px] truncate font-medium">{currentUser.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-950 text-cyan-300 border border-slate-800 font-mono font-bold uppercase">
                    {currentUser.role}
                  </span>
                </button>

                {/* Logout Icon */}
                <button
                  id="btn-logout"
                  onClick={handleExit}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
                  title="Logout / Switch Account"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>

                {/* Dropdown User Switcher */}
                {showUserMenu && (
                  <div className="absolute right-0 top-11 w-72 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-3 space-y-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                      <div>
                        <div className="text-xs font-bold text-white">{currentUser.name}</div>
                        <div className="text-[11px] text-cyan-400 font-mono">{currentUser.email}</div>
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800 font-mono font-bold">
                        {currentUser.role}
                      </span>
                    </div>

                    {/* Team Member Patient Switchers */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                        Switch Team Patient:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleSwitch('narendra')}
                          className={`p-1.5 rounded-lg text-left text-[11px] border transition-colors ${
                            currentUser.name.toLowerCase().includes('narendra')
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-500 font-bold'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          1. Narendra (19)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwitch('ahmed')}
                          className={`p-1.5 rounded-lg text-left text-[11px] border transition-colors ${
                            currentUser.name.toLowerCase().includes('ahmed')
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-500 font-bold'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          2. Ahmed (21)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwitch('teja')}
                          className={`p-1.5 rounded-lg text-left text-[11px] border transition-colors ${
                            currentUser.name.toLowerCase().includes('teja')
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-500 font-bold'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          3. Teja (22)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwitch('rahul')}
                          className={`p-1.5 rounded-lg text-left text-[11px] border transition-colors ${
                            currentUser.name.toLowerCase().includes('rahul')
                              ? 'bg-cyan-950 text-cyan-300 border-cyan-500 font-bold'
                              : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                          }`}
                        >
                          4. Rahul (20)
                        </button>
                      </div>
                    </div>

                    {/* View All Patient Details & Logout Actions */}
                    <div className="pt-2 border-t border-slate-800 space-y-1">
                      <button
                        type="button"
                        onClick={() => handleTab('patient-portals')}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-800/80 text-cyan-300 text-xs font-semibold flex items-center justify-between"
                      >
                        <span>All Patient Details & ABHA Hub</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTab('dashboard')}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 text-xs font-medium flex items-center justify-between"
                      >
                        <span>Open Personal Dashboard</span>
                        <User className="w-3.5 h-3.5 text-slate-400" />
                      </button>
                      <button
                        type="button"
                        onClick={handleExit}
                        className="w-full py-1.5 px-2.5 rounded-lg bg-red-950/40 hover:bg-red-900/60 border border-red-800/60 text-red-300 text-xs font-semibold flex items-center justify-center gap-1.5"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out / Switch User</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                id="btn-login"
                onClick={() => handleAuth('login')}
                className="px-3.5 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950 transition-colors shadow-md shadow-cyan-500/20"
              >
                Login
              </button>
            )}
          </div>

          {/* 4. Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              id="btn-team-docs-mobile-icon"
              onClick={handleAcademic}
              className="p-1.5 rounded-lg text-amber-300 bg-amber-950/40 border border-amber-800/60"
              title="Team & Docs"
            >
              <BookOpen className="w-4 h-4" />
            </button>
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900/98 px-4 pt-3 pb-5 space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleTab(item.id)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                      : 'text-slate-300 hover:bg-slate-800 border border-transparent'
                  }`}
                >
                  <Icon className="w-4 h-4 text-cyan-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Footer Area */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <button
              onClick={handleAcademic}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-amber-300 bg-amber-950/40 border border-amber-800/60"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Team & Docs</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleTab('dashboard')}
                  className="flex items-center gap-1.5 text-xs text-slate-200 font-medium"
                >
                  <User className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="truncate max-w-[90px]">{currentUser.name}</span>
                  <span className="text-[10px] px-1 py-0.2 rounded bg-slate-800 text-cyan-300 font-mono">
                    {currentUser.role}
                  </span>
                </button>
                <button
                  onClick={handleExit}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-800"
                  title="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleAuth('login')}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-cyan-500 text-slate-950"
              >
                Login
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

