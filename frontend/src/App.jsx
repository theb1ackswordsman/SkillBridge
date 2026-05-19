import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import CourseDetail from './pages/CourseDetail';
import JobsPage from './pages/JobsPage';
import JobDetail from './pages/JobDetail';
import DashboardPage from './pages/DashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { Flame } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FC] flex flex-col font-sans text-[#1A1A2E]">
      <Navbar />
      
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/jobs" element={<JobsPage />} />
          <Route path="/jobs/:id" element={<JobDetail />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          } />
        </Routes>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#001c51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-white/10 pb-8">
            {/* Left Column: Brand & Tagline */}
            <div className="text-center md:text-left space-y-3">
              <Link to="/" className="inline-flex items-center space-x-2">
                <div className="p-1 bg-[#FF6600]/20 rounded-md">
                  <Flame className="w-5 h-5 text-[#FF6600]" fill="currentColor" />
                </div>
                <span className="font-bold text-xl text-white">
                  Skill<span className="text-[#FF6600]">Bridge</span>
                </span>
              </Link>
              <p className="text-gray-300 text-sm max-w-xs mx-auto md:mx-0">
                Bridging the gap between skill development and professional success across India.
              </p>
            </div>

            {/* Center Column: Quick Links */}
            <div className="flex justify-center space-x-6">
              <Link to="/" className="text-gray-300 hover:text-[#FF6600] text-sm font-semibold transition-colors">Home</Link>
              <Link to="/courses" className="text-gray-300 hover:text-[#FF6600] text-sm font-semibold transition-colors">Courses</Link>
              <Link to="/jobs" className="text-gray-300 hover:text-[#FF6600] text-sm font-semibold transition-colors">Jobs</Link>
            </div>

            {/* Right Column: Initiative Tag */}
            <div className="text-center md:text-right">
              <div className="inline-block bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-sm text-gray-200 font-semibold shadow-inner">
                🇮🇳 Made for Skill India Initiative
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
            <p>&copy; {new Date().getFullYear()} SkillBridge India. All rights reserved.</p>
            <div className="flex space-x-4">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Service</a>
            </div>
          </div>
        </div>
        
        {/* Saffron bottom accent line */}
        <div className="h-[4px] bg-[#FF6600] w-full" />
      </footer>
    </div>
  );
}

export default App;
