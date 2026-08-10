import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserRoleProvider, useUserRole } from "@/contexts/UserRoleContext";
import Layout from "./components/Layout";
import Auth from "./pages/Auth";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import TeacherSchedule from "./pages/teacher/TeacherSchedule";
import TeacherGrades from "./pages/teacher/TeacherGrades";
import TeacherStatistics from "./pages/teacher/TeacherStatistics";
import TeacherProfile from "./pages/teacher/TeacherProfile";
import TeacherHomework from "./pages/teacher/TeacherHomework";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentSchedule from "./pages/student/StudentSchedule";
import StudentGrades from "./pages/student/StudentGrades";
import StudentProfile from "./pages/student/StudentProfile";
import StudentHomework from "./pages/student/StudentHomework";
import Notifications from "./pages/Notifications";
import CalendarPage from "./pages/CalendarPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole: 'teacher' | 'student' }) {
  const { role } = useUserRole();
  
  if (!role) {
    return <Navigate to="/" replace />;
  }
  
  if (role !== allowedRole) {
    return <Navigate to={`/${role}/dashboard`} replace />;
  }
  
  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  const { role } = useUserRole();

  return (
    <Routes>
      <Route 
        path="/" 
        element={role ? <Navigate to={`/${role}/dashboard`} replace /> : <Auth />} 
      />
      
      {/* Teacher Routes */}
      <Route path="/teacher/dashboard" element={<ProtectedRoute allowedRole="teacher"><TeacherDashboard /></ProtectedRoute>} />
      <Route path="/teacher/schedule" element={<ProtectedRoute allowedRole="teacher"><TeacherSchedule /></ProtectedRoute>} />
      <Route path="/teacher/grades" element={<ProtectedRoute allowedRole="teacher"><TeacherGrades /></ProtectedRoute>} />
      <Route path="/teacher/homework" element={<ProtectedRoute allowedRole="teacher"><TeacherHomework /></ProtectedRoute>} />
      <Route path="/teacher/calendar" element={<ProtectedRoute allowedRole="teacher"><CalendarPage /></ProtectedRoute>} />
      <Route path="/teacher/statistics" element={<ProtectedRoute allowedRole="teacher"><TeacherStatistics /></ProtectedRoute>} />
      <Route path="/teacher/profile" element={<ProtectedRoute allowedRole="teacher"><TeacherProfile /></ProtectedRoute>} />
      
      {/* Student Routes */}
      <Route path="/student/dashboard" element={<ProtectedRoute allowedRole="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/student/schedule" element={<ProtectedRoute allowedRole="student"><StudentSchedule /></ProtectedRoute>} />
      <Route path="/student/grades" element={<ProtectedRoute allowedRole="student"><StudentGrades /></ProtectedRoute>} />
      <Route path="/student/homework" element={<ProtectedRoute allowedRole="student"><StudentHomework /></ProtectedRoute>} />
      <Route path="/student/calendar" element={<ProtectedRoute allowedRole="student"><CalendarPage /></ProtectedRoute>} />
      <Route path="/student/profile" element={<ProtectedRoute allowedRole="student"><StudentProfile /></ProtectedRoute>} />
      
      {/* Shared Routes */}
      <Route path="/notifications" element={
        role ? <Layout><Notifications /></Layout> : <Navigate to="/" replace />
      } />
      
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <UserRoleProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </UserRoleProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
