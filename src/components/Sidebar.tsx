import { Briefcase, Users, LayoutDashboard, Menu, X } from 'lucide-react';

interface SidebarProps {
  currentTab: 'jobs' | 'profiles' | 'hr';
  setCurrentTab: (tab: 'jobs' | 'profiles' | 'hr') => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  applicantCount: number;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  isOpen,
  setIsOpen,
  applicantCount
}: SidebarProps) {
  const menuItems = [
    {
      id: 'jobs' as const,
      label: 'Offres d\'emploi',
      icon: Briefcase,
    },
    {
      id: 'profiles' as const,
      label: 'Candidats',
      icon: Users,
    },
    {
      id: 'hr' as const,
      label: 'Tableau de bord',
      icon: LayoutDashboard,
      badge: applicantCount
    }
  ];

  return (
    <>
      {/* Mobile Top Header Bar */}
      <header className="lg:hidden h-16 bg-white border-b border-slate-200 px-4 flex items-center justify-between sticky top-0 z-40 w-full" id="mobile-header">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold" id="logo-icon-mobile">
            C
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight" id="logo-text-mobile">
            Connect<span className="text-blue-600 font-extrabold">RH</span>
          </span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Toggle Menu"
          id="toggle-menu-btn"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-slate-950/40 backdrop-blur-xs z-30 transition-opacity"
          onClick={() => setIsOpen(false)}
          id="mobile-backdrop"
        />
      )}

      {/* Sidebar navigation container */}
      <aside
        id="app-sidebar"
        className={`fixed lg:sticky top-0 lg:top-0 left-0 bottom-0 z-35 w-60 bg-white border-r border-slate-200 transform lg:transform-none transition-transform duration-300 ease-in-out flex flex-col h-screen max-lg:pt-2 max-lg:h-[calc(100vh-4rem)] max-lg:top-16 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Logo - Desktop Only */}
        <div className="hidden lg:flex items-center gap-2 p-6 border-b border-slate-100" id="desktop-logo-container">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold shrink-0 shadow-sm" id="logo-icon-desktop">
            C
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">
            Connect<span className="text-blue-600 font-extrabold">RH</span>
          </span>
        </div>

        {/* Dynamic active info indicator */}
        <div className="px-5 py-3.5 m-4 bg-slate-50 border border-slate-200/60 rounded-xl" id="role-badge-container">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">Plateforme</span>
            <span className="px-2 py-0.5 text-[9px] font-bold text-blue-700 bg-blue-50 border border-blue-100 rounded-full uppercase">
              Live
            </span>
          </div>
          <p className="text-xs font-semibold text-slate-700 mt-1">Multi-rôles Candidat & RH</p>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto" id="sidebar-nav">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`sidemenu-tab-${item.id}`}
                onClick={() => {
                  setCurrentTab(item.id);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-150 text-left font-medium text-sm ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-semibold'
                    : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <IconComponent className={`w-5 h-5 shrink-0 ${isActive ? 'text-blue-700' : 'text-slate-400'}`} />
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    isActive ? 'bg-blue-200/50 text-blue-800' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer with Active Persona Card */}
        <div className="p-4 border-t border-slate-100 bg-white" id="sidebar-footer">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 shadow-3xs flex items-center justify-center font-bold text-xs text-slate-600 shrink-0">
              SD
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-slate-800 truncate">Sarah Durand</p>
              <p className="text-xs text-slate-400 truncate">Consultante RH</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
