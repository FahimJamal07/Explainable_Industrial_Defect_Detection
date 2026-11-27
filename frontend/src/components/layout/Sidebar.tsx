import { useState, useCallback } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Database,
  Layers,
  Network,
  Eye,
  BarChart3,
  Scan,
  BookOpen,
  Info,
  ChevronLeft,
  Menu,
  X,
} from 'lucide-react';

interface NavEntry {
  path: string;
  label: string;
  icon: typeof LayoutDashboard;
}

const navItems: NavEntry[] = [
  { path: '/', label: 'Overview', icon: LayoutDashboard },
  { path: '/dataset', label: 'Dataset Explorer', icon: Database },
  { path: '/autoencoder', label: 'Autoencoder Lab', icon: Layers },
  { path: '/resnet', label: 'ResNet Feature Lab', icon: Network },
  { path: '/explainability', label: 'Explainability', icon: Eye },
  { path: '/comparison', label: 'Model Comparison', icon: BarChart3 },
  { path: '/inspection', label: 'Live Inspection', icon: Scan },
  { path: '/methodology', label: 'Methodology', icon: BookOpen },
  { path: '/about', label: 'About', icon: Info },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toggleCollapsed = useCallback(() => setCollapsed((c) => !c), []);
  const toggleMobile = useCallback(() => setMobileOpen((o) => !o), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const handleNavClick = (item: NavEntry) => {
    closeMobile();
    navigate(item.path);
  };

  const isItemActive = (item: NavEntry) => {
    if (item.path === '/') return location.pathname === '/';
    return location.pathname.startsWith(item.path);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      {/* Brand Header */}
      <div className="flex h-14 items-center justify-between border-b border-[#E1E4E0] px-4">
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#202522]">
            {collapsed ? 'DLCV' : 'DLCV WORKSTATION'}
          </span>
        </div>
      </div>

      {/* Nav items list */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-1">
        <div className="px-4 pb-2 text-[10px] font-semibold uppercase tracking-wider text-[#929893]">
          {!collapsed && 'Navigation'}
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(item);

          return (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={() => handleNavClick(item)}
              className={`flex items-center gap-2.5 px-4 py-2 text-xs transition-colors ${
                active
                  ? 'border-l-2 border-[#287C82] bg-[#F0F5F5] font-medium text-[#202522]'
                  : 'border-l-2 border-transparent text-[#68706C] hover:bg-[#F7F8F6] hover:text-[#202522]'
              } ${collapsed ? 'justify-center px-2' : ''}`}
              title={collapsed ? item.label : undefined}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? 'text-[#287C82]' : 'text-[#929893]'
                }`}
              />
              {!collapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Collapse Toggle */}
      <div className="hidden lg:block border-t border-[#E1E4E0] p-2 bg-white">
        <button
          onClick={toggleCollapsed}
          className="flex w-full items-center justify-center gap-2 py-1.5 text-xs text-[#929893] transition-colors hover:text-[#202522]"
        >
          <ChevronLeft
            className={`h-3.5 w-3.5 transition-transform duration-200 ${
              collapsed ? 'rotate-180' : ''
            }`}
          />
          {!collapsed && <span className="text-[11px]">Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile hamburger button */}
      <button
        onClick={toggleMobile}
        className="fixed left-3 top-2.5 z-40 flex h-9 w-9 items-center justify-center rounded border border-[#E1E4E0] bg-white text-[#202522] shadow-sm lg:hidden"
        aria-label="Toggle navigation menu"
      >
        {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4 text-[#202522]" />}
      </button>

      {/* Mobile drawer overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/20 lg:hidden"
            onClick={closeMobile}
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: -240 }}
            animate={{ x: 0 }}
            exit={{ x: -240 }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="fixed left-0 top-0 z-50 h-full w-[220px] border-r border-[#E1E4E0] bg-white shadow-lg lg:hidden"
          >
            {sidebarContent}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 56 : 210 }}
        transition={{ duration: 0.12, ease: 'easeInOut' }}
        className="hidden lg:flex h-screen sticky top-0 shrink-0 flex-col border-r border-[#E1E4E0] bg-white"
      >
        {sidebarContent}
      </motion.aside>
    </>
  );
}
