import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { CertificateMockup } from '../components/CertificateMockup';
import { Eye, EyeOff, Lock, Mail, Loader2, ArrowLeft } from 'lucide-react';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [loading, setLoading] = useState(false);
    
    const { login } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setEmailError('');
        setPasswordError('');
        
        let isValid = true;
        if (!email) {
            setEmailError('Email is required');
            isValid = false;
        }
        if (!password) {
            setPasswordError('Password is required');
            isValid = false;
        }

        if (!isValid) return;

        setLoading(true);
        try {
            const res = await api.post('/login', { email, password });
            if (res.data.success) {
                login(res.data.data.user, res.data.data.token);
                showToast(`Welcome back, ${res.data.data.user.name}!`, 'success');
                navigate('/dashboard');
            }
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Login failed';
            if (errorMessage.toLowerCase().includes('email') || errorMessage.toLowerCase().includes('user')) {
                setEmailError(errorMessage);
            } else if (errorMessage.toLowerCase().includes('password') || errorMessage.toLowerCase().includes('credential')) {
                setPasswordError(errorMessage);
            } else {
                setPasswordError(errorMessage); // Fallback general error
            }
            showToast('Authentication failed. Please check details.', 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[calc(100vh-67px)] grid grid-cols-1 lg:grid-cols-12 animate-fadeIn">
            {/* Left Column - Graphic/Illustration */}
            <div className="hidden lg:flex lg:col-span-5 bg-gradient-to-br from-[#003087] to-blue-900 flex-col justify-center items-center p-12 relative overflow-hidden">
                {/* Floating blobs */}
                <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-white opacity-[0.05] blur-3xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-80 h-80 rounded-full bg-white opacity-[0.05] blur-3xl animate-pulse" />

                <div className="w-full max-w-sm space-y-8 z-10 text-center">
                    <div className="space-y-3 text-white">
                        <h2 className="text-3xl font-extrabold tracking-tight">SkillBridge Certification</h2>
                        <p className="text-blue-200 text-sm font-medium">Get access to professional certification paths and connect with employers.</p>
                    </div>
                    
                    <div className="transform scale-95 origin-center">
                        <CertificateMockup />
                    </div>
                </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:col-span-7 bg-white flex flex-col justify-center py-12 px-6 sm:px-16 lg:px-24">
                <div className="mx-auto w-full max-w-md space-y-8">
                    {/* Brand Link on Mobile */}
                    <div className="lg:hidden text-center mb-6">
                        <span className="font-bold text-2xl text-[#003087]">
                            Skill<span className="text-[#FF6600]">Bridge</span>
                        </span>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-3xl font-extrabold text-[#003087]">Sign in to your account</h2>
                        <p className="text-sm font-semibold text-[#6B7280]">
                            Access your dashboard, courses, and job applications.
                        </p>
                    </div>

                    <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                        {/* Email Address */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
                                <Mail className="w-4 h-4 text-gray-400" />
                                <span>Email address</span>
                            </label>
                            <input 
                                type="email" 
                                required 
                                value={email} 
                                onChange={e => {
                                    setEmail(e.target.value);
                                    if (emailError) setEmailError('');
                                }}
                                placeholder="name@example.com"
                                className={`block w-full border rounded-xl px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent
                                    ${emailError 
                                        ? 'border-rose-400 focus:ring-rose-400' 
                                        : 'border-gray-200 focus:ring-orange-400'
                                    }`} 
                            />
                            {emailError && (
                                <p className="text-xs font-semibold text-rose-500 mt-1 pl-1">
                                    {emailError}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-bold text-gray-700 flex items-center gap-1.5">
                                    <Lock className="w-4 h-4 text-gray-400" />
                                    <span>Password</span>
                                </label>
                                <a href="#" className="text-xs font-semibold text-[#FF6600] hover:underline">Forgot password?</a>
                            </div>
                            <div className="relative">
                                <input 
                                    type={showPassword ? "text" : "password"} 
                                    required 
                                    value={password} 
                                    onChange={e => {
                                        setPassword(e.target.value);
                                        if (passwordError) setPasswordError('');
                                    }}
                                    placeholder="••••••••"
                                    className={`block w-full border rounded-xl pl-4 pr-12 py-3 text-sm transition-all focus:outline-none focus:ring-2 focus:border-transparent
                                        ${passwordError 
                                            ? 'border-rose-400 focus:ring-rose-400' 
                                            : 'border-gray-200 focus:ring-orange-400'
                                        }`} 
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 focus:outline-none cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                                </button>
                            </div>
                            {passwordError && (
                                <p className="text-xs font-semibold text-rose-500 mt-1 pl-1">
                                    {passwordError}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <div>
                            <button 
                                type="submit" 
                                disabled={loading}
                                className="w-full bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl py-3 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-95 flex items-center justify-center space-x-2 cursor-pointer disabled:bg-gray-400 disabled:hover:bg-gray-400 disabled:scale-100 disabled:cursor-not-allowed"
                            >
                                {loading && <Loader2 className="w-4 h-4 animate-spin text-white" />}
                                <span>{loading ? 'Signing in...' : 'Sign In'}</span>
                            </button>
                        </div>
                    </form>

                    <div className="text-center pt-2">
                        <p className="text-sm font-semibold text-[#6B7280]">
                            Don't have an account?{' '}
                            <Link to="/register" className="text-[#FF6600] hover:text-[#e05900] hover:underline font-bold">
                                Register here
                            </Link>
                        </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 text-center">
                        <Link to="/" className="inline-flex items-center space-x-1.5 text-xs font-bold text-gray-500 hover:text-[#003087] transition-colors">
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back to Homepage</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;
