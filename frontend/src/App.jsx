import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './components/layout/PublicLayout';
import StudentLayout from './components/layout/StudentLayout';
import TeacherLayout from './components/layout/TeacherLayout';
import AdminLayout from './components/layout/AdminLayout';
import LandingPage from './pages/public/LandingPage';
import Login from './pages/public/Login';
import PlaceholderPage from './pages/PlaceholderPage';

// Student
import Dashboard from './pages/student/Dashboard';
import AdventureMap from './pages/student/AdventureMap';
import GameEngine from './pages/student/GameEngine';
import PracticeArena from './pages/student/PracticeArena';
import DailyMissions from './pages/student/DailyMissions';
import Leaderboard from './pages/student/Leaderboard';
import Achievements from './pages/student/Achievements';
import Progress from './pages/student/Progress';
import Rewards from './pages/student/Rewards';

// Teacher & Admin
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<PlaceholderPage title="Register" />} />
          <Route path="features" element={<PlaceholderPage title="Features" />} />
          <Route path="pricing" element={<PlaceholderPage title="Pricing" />} />
          <Route path="about" element={<PlaceholderPage title="About Us" />} />
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="adventure-map" element={<AdventureMap />} />
          <Route path="practice-arena" element={<PracticeArena />} />
          <Route path="daily-missions" element={<DailyMissions />} />
          <Route path="leaderboard" element={<Leaderboard />} />
          <Route path="achievements" element={<Achievements />} />
          <Route path="progress" element={<Progress />} />
          <Route path="rewards" element={<Rewards />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>
        
        {/* Game Engine - Full screen without sidebar */}
        <Route path="/student/game/:id" element={<GameEngine />} />

        {/* Teacher Routes (Shells) */}
        <Route path="/teacher" element={<TeacherLayout />}>
          <Route path="dashboard" element={<TeacherDashboard />} />
          <Route path="students" element={<PlaceholderPage title="Students List" />} />
          <Route path="classes" element={<PlaceholderPage title="Classes" />} />
          <Route path="reports" element={<PlaceholderPage title="Reports" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>
        
        {/* Admin Routes (Shells) */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="schools" element={<PlaceholderPage title="Schools Management" />} />
          <Route path="users" element={<PlaceholderPage title="Users Management" />} />
          <Route path="content" element={<PlaceholderPage title="Content Management" />} />
          <Route path="database" element={<PlaceholderPage title="Database Management" />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
