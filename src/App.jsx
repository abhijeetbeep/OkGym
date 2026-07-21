import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Home, Dumbbell, Apple, User, CalendarCheck, Users, ClipboardList, Wallet, BarChart3, Settings } from 'lucide-react';

// Layouts
import MobileLayout from './components/layout/MobileLayout';
import AdminLayout from './components/layout/AdminLayout';

// Auth
import Welcome from './pages/auth/Welcome';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import OTPVerify from './pages/auth/OTPVerify';
import RoleSelect from './pages/auth/RoleSelect';

// Member
import MemberHome from './pages/member/MemberHome';
import MyPlan from './pages/member/MyPlan';
import WorkoutLibrary from './pages/member/WorkoutLibrary';
import WorkoutDetail from './pages/member/WorkoutDetail';
import DietPlan from './pages/member/DietPlan';
import Attendance from './pages/member/Attendance';
import ProgressTracker from './pages/member/ProgressTracker';
import MemberProfile from './pages/member/MemberProfile';
import Notifications from './pages/member/Notifications';
import PaymentHistory from './pages/member/PaymentHistory';
import BookTrainer from './pages/member/BookTrainer';
import QRCheckin from './pages/member/QRCheckin';
import ClassDiscovery from './pages/member/ClassDiscovery';
import ClassDetail from './pages/member/ClassDetail';
import MyBookings from './pages/member/MyBookings';
import Achievements from './pages/member/Achievements';
import Leaderboard from './pages/member/Leaderboard';
import WalletPage from './pages/member/WalletPage';
import ReferralPage from './pages/member/ReferralPage';
import StorePage from './pages/member/StorePage';
import TrainerChat from './pages/member/TrainerChat';
import WaterTracker from './pages/member/WaterTracker';

// Trainer
import TrainerHome from './pages/trainer/TrainerHome';
import MyClients from './pages/trainer/MyClients';
import ClientDetail from './pages/trainer/ClientDetail';
import AssignWorkout from './pages/trainer/AssignWorkout';
import AssignDiet from './pages/trainer/AssignDiet';
import TrainerSchedule from './pages/trainer/TrainerSchedule';
import TrainerProfile from './pages/trainer/TrainerProfile';
import TrainerEarnings from './pages/trainer/TrainerEarnings';

// Admin
import AdminDashboard from './pages/admin/AdminDashboard';
import MemberManagement from './pages/admin/MemberManagement';
import MemberDetail from './pages/admin/MemberDetail';
import TrainerManagement from './pages/admin/TrainerManagement';
import PlanManagement from './pages/admin/PlanManagement';
import RevenueAnalytics from './pages/admin/RevenueAnalytics';
import AttendanceReports from './pages/admin/AttendanceReports';
import EquipmentManager from './pages/admin/EquipmentManager';
import AnnouncementsPage from './pages/admin/AnnouncementsPage';
import GymSettings from './pages/admin/GymSettings';
import BranchManager from './pages/admin/BranchManager';
import AdminProfile from './pages/admin/AdminProfile';
import LeadManagement from './pages/admin/LeadManagement';
import InvoiceManagement from './pages/admin/InvoiceManagement';
import ExpenseManagement from './pages/admin/ExpenseManagement';
import StaffManagement from './pages/admin/StaffManagement';
import AuditLog from './pages/admin/AuditLog';
import CampaignManager from './pages/admin/CampaignManager';
import LockerManagement from './pages/admin/LockerManagement';
import InventoryManagement from './pages/admin/InventoryManagement';
import IncidentManagement from './pages/admin/IncidentManagement';
import CapacityMonitor from './pages/admin/CapacityMonitor';
import DocumentManager from './pages/admin/DocumentManager';

// Shared
import SettingsPage from './pages/shared/SettingsPage';
import HelpSupport from './pages/shared/HelpSupport';
import About from './pages/shared/About';
import NotFound from './pages/shared/NotFound';

const memberNav = [
  { label: 'Home', icon: Home, path: '/member' },
  { label: 'Workouts', icon: Dumbbell, path: '/member/workouts' },
  { label: 'Diet', icon: Apple, path: '/member/diet' },
  { label: 'Progress', icon: BarChart3, path: '/member/progress' },
  { label: 'Profile', icon: User, path: '/member/profile' },
];

const trainerNav = [
  { label: 'Home', icon: Home, path: '/trainer' },
  { label: 'Clients', icon: Users, path: '/trainer/clients' },
  { label: 'Schedule', icon: CalendarCheck, path: '/trainer/schedule' },
  { label: 'Earnings', icon: Wallet, path: '/trainer/earnings' },
  { label: 'Profile', icon: User, path: '/trainer/profile' },
];

export default function App() {
  const { isAuthenticated, role } = useAuth();

  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/otp-verify" element={<OTPVerify />} />
      <Route path="/role-select" element={<RoleSelect />} />

      {/* Member Routes */}
      <Route path="/member" element={<MobileLayout navItems={memberNav} />}>
        <Route index element={<MemberHome />} />
        <Route path="workouts" element={<WorkoutLibrary />} />
        <Route path="workouts/:id" element={<WorkoutDetail />} />
        <Route path="diet" element={<DietPlan />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="progress" element={<ProgressTracker />} />
        <Route path="profile" element={<MemberProfile />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="payments" element={<PaymentHistory />} />
        <Route path="plan" element={<MyPlan />} />
        <Route path="book-trainer" element={<BookTrainer />} />
        <Route path="qr-checkin" element={<QRCheckin />} />
        {/* New Member Routes */}
        <Route path="classes" element={<ClassDiscovery />} />
        <Route path="classes/:id" element={<ClassDetail />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="wallet" element={<WalletPage />} />
        <Route path="referral" element={<ReferralPage />} />
        <Route path="store" element={<StorePage />} />
        <Route path="store/:id" element={<StorePage />} />
        <Route path="chat" element={<TrainerChat />} />
        <Route path="water" element={<WaterTracker />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="help" element={<HelpSupport />} />
        <Route path="about" element={<About />} />
      </Route>

      {/* Trainer Routes */}
      <Route path="/trainer" element={<MobileLayout navItems={trainerNav} />}>
        <Route index element={<TrainerHome />} />
        <Route path="clients" element={<MyClients />} />
        <Route path="clients/:id" element={<ClientDetail />} />
        <Route path="assign-workout" element={<AssignWorkout />} />
        <Route path="assign-diet" element={<AssignDiet />} />
        <Route path="schedule" element={<TrainerSchedule />} />
        <Route path="profile" element={<TrainerProfile />} />
        <Route path="earnings" element={<TrainerEarnings />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="help" element={<HelpSupport />} />
      </Route>

      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="members" element={<MemberManagement />} />
        <Route path="members/:id" element={<MemberDetail />} />
        <Route path="trainers" element={<TrainerManagement />} />
        <Route path="plans" element={<PlanManagement />} />
        <Route path="revenue" element={<RevenueAnalytics />} />
        <Route path="attendance" element={<AttendanceReports />} />
        <Route path="equipment" element={<EquipmentManager />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="settings" element={<GymSettings />} />
        <Route path="branches" element={<BranchManager />} />
        <Route path="profile" element={<AdminProfile />} />
        {/* New Admin Routes */}
        <Route path="leads" element={<LeadManagement />} />
        <Route path="invoices" element={<InvoiceManagement />} />
        <Route path="expenses" element={<ExpenseManagement />} />
        <Route path="staff" element={<StaffManagement />} />
        <Route path="audit" element={<AuditLog />} />
        <Route path="campaigns" element={<CampaignManager />} />
        <Route path="lockers" element={<LockerManagement />} />
        <Route path="inventory" element={<InventoryManagement />} />
        <Route path="incidents" element={<IncidentManagement />} />
        <Route path="capacity" element={<CapacityMonitor />} />
        <Route path="documents" element={<DocumentManager />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
