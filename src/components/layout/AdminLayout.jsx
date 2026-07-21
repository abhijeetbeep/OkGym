import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/formatters';
import {
  LayoutDashboard, Users, Dumbbell, CreditCard, BarChart3,
  CalendarCheck, Wrench, Megaphone, Settings, Building2,
  LogOut, ChevronRight, UserCircle, Target, FileText,
  DollarSign, UserCog, Activity, Lock, Package,
  AlertTriangle, Shield, Briefcase, TrendingUp
} from 'lucide-react';

const sidebarItems = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
  { section: 'People' },
  { label: 'Members', icon: Users, path: '/admin/members' },
  { label: 'Trainers', icon: Dumbbell, path: '/admin/trainers' },
  { label: 'Staff', icon: UserCog, path: '/admin/staff' },
  { label: 'Leads (CRM)', icon: Target, path: '/admin/leads' },
  { section: 'Finance' },
  { label: 'Revenue', icon: BarChart3, path: '/admin/revenue' },
  { label: 'Invoices', icon: FileText, path: '/admin/invoices' },
  { label: 'Expenses', icon: DollarSign, path: '/admin/expenses' },
  { label: 'Plans', icon: CreditCard, path: '/admin/plans' },
  { section: 'Analytics' },
  { label: 'Attendance', icon: CalendarCheck, path: '/admin/attendance' },
  { label: 'Live Capacity', icon: Activity, path: '/admin/capacity' },
  { section: 'Operations' },
  { label: 'Equipment', icon: Wrench, path: '/admin/equipment' },
  { label: 'Lockers', icon: Lock, path: '/admin/lockers' },
  { label: 'Inventory', icon: Package, path: '/admin/inventory' },
  { label: 'Incidents', icon: AlertTriangle, path: '/admin/incidents' },
  { label: 'Branches', icon: Building2, path: '/admin/branches' },
  { section: 'Marketing' },
  { label: 'Campaigns', icon: TrendingUp, path: '/admin/campaigns' },
  { label: 'Announcements', icon: Megaphone, path: '/admin/announcements' },
  { section: 'Compliance' },
  { label: 'Documents', icon: Shield, path: '/admin/documents' },
  { label: 'Audit Log', icon: Briefcase, path: '/admin/audit' },
  { section: 'Settings' },
  { label: 'Gym Settings', icon: Settings, path: '/admin/settings' },
  { label: 'Profile', icon: UserCircle, path: '/admin/profile' },
];

export default function AdminLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          <div style={{
            width: 40, height: 40, borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, var(--primary), var(--accent))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 'var(--text-lg)', color: '#141414'
          }}>
            G
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--text-lg)' }}>OkGym</h1>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Admin Panel</span>
          </div>
        </div>

        <nav className="admin-sidebar-nav">
          {sidebarItems.map((item, i) => {
            if (item.section) {
              return (
                <div key={i} className="admin-sidebar-section">{item.section}</div>
              );
            }
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <div
                key={item.path}
                className={`admin-sidebar-item ${isActive ? 'active' : ''}`}
                onClick={() => navigate(item.path)}
                style={{ position: 'relative' }}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </div>
            );
          })}
        </nav>

        <div style={{
          padding: 'var(--space-base)', borderTop: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', gap: 'var(--space-md)'
        }}>
          <div className="avatar">
            <div className="avatar-fallback">{user ? getInitials(user.name) : 'A'}</div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }} className="truncate">
              {user?.name || 'Admin'}
            </div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }} className="truncate">
              {user?.email || 'admin@okgym.com'}
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ color: 'var(--text-muted)', padding: 4, borderRadius: 'var(--radius-sm)' }}
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.25 } }}
            exit={{ opacity: 0 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
