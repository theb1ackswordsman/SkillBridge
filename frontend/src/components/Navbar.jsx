import React, { useContext, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../AuthContext';
import { Menu, X, Flame, LogOut, LayoutDashboard, Briefcase, BookOpen, Home } from 'lucide-react';

const Navbar = () => {
    const { user, token, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        setMobileMenuOpen(false);
        navigate('/');
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        const parts = name.trim().split(/\s+/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return parts[0][0].toUpperCase();
    };

    const isActive = (path) => location.pathname === path;

    const navLinkClass = (path) => `
        relative py-2 text-sm font-semibold transition-colors duration-200
        ${isActive(path) ? 'text-[#003087]' : 'text-[#1A1A2E] hover:text-[#003087]'}
        after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 
        after:bg-[#FF6600] after:transition-all after:duration-300
        ${isActive(path) ? 'after:w-full' : 'hover:after:w-full'}
    `;

    return (
        <>
            {/* Top accent line */}
            <div className="h-[3px] bg-[#FF6600] w-full sticky top-0 z-[60]" />
            
            <nav className="bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-[3px] z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        {/* Left: Brand */}
                        <div className="flex items-center">
                            <Link to="/" className="flex items-center space-x-2 group">
                                <div className="p-1.5 bg-[#FF6600]/10 rounded-lg group-hover:scale-110 transition-transform duration-200">
                                    <Flame className="w-6 h-6 text-[#FF6600]" fill="currentColor" />
                                </div>
                                <span className="font-bold text-2xl text-[#003087]">
                                    Skill<span className="text-[#FF6600]">Bridge</span>
                                </span>
                            </Link>
                        </div>

                        {/* Center: Links (Desktop) */}
                        <div className="hidden md:flex space-x-8 items-center">
                            <Link to="/" className={navLinkClass('/')}>Home</Link>
                            <Link to="/courses" className={navLinkClass('/courses')}>Courses</Link>
                            <Link to="/jobs" className={navLinkClass('/jobs')}>Jobs</Link>
                        </div>

                        {/* Right: Auth Actions (Desktop) */}
                        <div className="hidden md:flex items-center space-x-4">
                            {token ? (
                                <div className="flex items-center space-x-4">
                                    <Link 
                                        to="/dashboard" 
                                        className="flex items-center space-x-1.5 text-sm font-semibold text-[#003087] hover:text-[#FF6600] transition-colors"
                                    >
                                        <LayoutDashboard className="w-4 h-4" />
                                        <span>Dashboard</span>
                                    </Link>
                                    
                                    <div className="h-8 w-px bg-gray-200" />
                                    
                                    <div className="flex items-center space-x-3">
                                        <div className="h-9 w-9 rounded-full bg-[#003087] text-white flex items-center justify-center font-bold text-sm border-2 border-white shadow-sm">
                                            {getInitials(user?.name)}
                                        </div>
                                        <button 
                                            onClick={handleLogout} 
                                            className="flex items-center space-x-1 text-sm font-semibold text-gray-500 hover:text-[#FF6600] transition-colors"
                                        >
                                            <LogOut className="w-4 h-4" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-3">
                                    <Link 
                                        to="/login" 
                                        className="text-sm font-semibold text-[#003087] hover:text-[#FF6600] px-3 py-2 transition-colors"
                                    >
                                        Login
                                    </Link>
                                    <Link 
                                        to="/register" 
                                        className="bg-[#FF6600] hover:bg-[#e05900] text-white text-sm font-semibold rounded-xl px-5 py-2.5 shadow-sm hover:shadow transition-all duration-200 hover:scale-105 active:scale-95"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="inline-flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-[#003087] hover:bg-gray-100 focus:outline-none transition-colors"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Drawer Overlay */}
                {mobileMenuOpen && (
                    <div 
                        className="fixed inset-0 z-40 bg-black/30 md:hidden transition-opacity" 
                        onClick={() => setMobileMenuOpen(false)}
                    />
                )}

                {/* Mobile Drawer Content */}
                <div className={`
                    fixed top-[67px] right-0 bottom-0 z-50 w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out md:hidden flex flex-col
                    ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
                `}>
                    <div className="flex flex-col p-6 space-y-6 flex-grow">
                        <div className="space-y-4">
                            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Navigation</div>
                            <Link 
                                to="/" 
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${isActive('/') ? 'bg-[#003087]/5 text-[#003087] font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            >
                                <Home className="w-5 h-5" />
                                <span>Home</span>
                            </Link>
                            <Link 
                                to="/courses" 
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${isActive('/courses') ? 'bg-[#003087]/5 text-[#003087] font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            >
                                <BookOpen className="w-5 h-5" />
                                <span>Courses</span>
                            </Link>
                            <Link 
                                to="/jobs" 
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex items-center space-x-3 p-3 rounded-xl transition-colors ${isActive('/jobs') ? 'bg-[#003087]/5 text-[#003087] font-semibold' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
                            >
                                <Briefcase className="w-5 h-5" />
                                <span>Jobs</span>
                            </Link>
                        </div>

                        <div className="border-t border-gray-100 my-2" />

                        <div className="space-y-4">
                            {token ? (
                                <>
                                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Account</div>
                                    <div className="flex items-center space-x-3 p-3">
                                        <div className="h-10 w-10 rounded-full bg-[#003087] text-white flex items-center justify-center font-bold">
                                            {getInitials(user?.name)}
                                        </div>
                                        <div className="truncate">
                                            <div className="font-semibold text-gray-900 text-sm truncate">{user?.name}</div>
                                            <div className="text-xs text-gray-500 truncate">{user?.email}</div>
                                        </div>
                                    </div>
                                    <Link 
                                        to="/dashboard" 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex items-center space-x-3 p-3 rounded-xl text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    >
                                        <LayoutDashboard className="w-5 h-5 text-gray-400" />
                                        <span>Dashboard</span>
                                    </Link>
                                    <button 
                                        onClick={handleLogout}
                                        className="flex items-center space-x-3 p-3 w-full text-left rounded-xl text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut className="w-5 h-5" />
                                        <span>Logout</span>
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col space-y-3 pt-2">
                                    <Link 
                                        to="/login" 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex justify-center items-center py-2.5 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                                    >
                                        Login
                                    </Link>
                                    <Link 
                                        to="/register" 
                                        onClick={() => setMobileMenuOpen(false)}
                                        className="flex justify-center items-center py-2.5 rounded-xl bg-[#FF6600] font-semibold text-white hover:bg-[#e05900] shadow-sm transition-colors"
                                    >
                                        Register
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
