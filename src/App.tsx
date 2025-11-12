import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardPage } from './components/DashboardPage';
import { TransactionsPage } from './components/TransactionsPage';
import { CalendarPage } from './components/CalendarPage';
import { ArticlesPage } from './components/ArticlesPage';
import { AnalyticsPage } from './components/AnalyticsPage';
import { SettingsPage } from './components/SettingsPage';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { FloatingParticles } from './components/FloatingParticles';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider, useTheme } from './components/ThemeContext';

function AppContent() {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-[#0a0511] via-[#1a1625] to-[#0f0b15] text-white' 
        : 'bg-gradient-to-br from-gray-50 via-white to-gray-100 text-gray-900'
    } relative`}>
      {/* Animated background mesh gradient */}
      <div className="fixed inset-0 opacity-30 pointer-events-none overflow-hidden">
        <div className={`absolute top-0 left-1/4 w-96 h-96 ${
          theme === 'dark' ? 'bg-pink-500' : 'bg-pink-300'
        } rounded-full mix-blend-multiply filter blur-[128px] animate-pulse`}></div>
        <div className={`absolute top-1/4 right-1/4 w-96 h-96 ${
          theme === 'dark' ? 'bg-purple-500' : 'bg-purple-300'
        } rounded-full mix-blend-multiply filter blur-[128px] animate-pulse`} style={{ animationDelay: '2s' }}></div>
        <div className={`absolute bottom-1/4 left-1/3 w-96 h-96 ${
          theme === 'dark' ? 'bg-blue-500' : 'bg-blue-300'
        } rounded-full mix-blend-multiply filter blur-[128px] animate-pulse`} style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Floating particles */}
      {theme === 'dark' && <FloatingParticles />}

      <div className="flex relative z-10 w-full">
        {/* Desktop Sidebar - hidden on mobile */}
        <Sidebar />
        
        {/* Main content with responsive padding */}
        <main className="flex-1 ml-0 md:ml-24 pb-20 md:pb-0 w-full max-w-full overflow-x-hidden">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/preview_page.html" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
        
        {/* Mobile Bottom Navigation */}
        <MobileNav />
      </div>
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}