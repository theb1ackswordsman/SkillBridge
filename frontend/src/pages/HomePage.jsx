import React, { useEffect, useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { CourseCard, CourseSkeleton } from '../components/CourseCard';
import { CertificateMockup } from '../components/CertificateMockup';
import { 
    UserPlus, 
    BookOpen, 
    Award, 
    ChevronRight, 
    Laptop, 
    Wrench, 
    Sprout, 
    HeartPulse, 
    Coins, 
    MessageSquare,
    ArrowRight 
} from 'lucide-react';

const HomePage = () => {
    const [featuredCourses, setFeaturedCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [enrolling, setEnrolling] = useState(null);
    const { token } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await api.get('/courses');
                if (res.data.success) {
                    // Take first 3 courses
                    setFeaturedCourses(res.data.data.slice(0, 3));
                }
            } catch (error) {
                console.error('Error fetching courses:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const handleEnroll = async (id) => {
        if (!token) {
            showToast('Please login to enroll in a course.', 'error');
            navigate('/login');
            return;
        }
        
        setEnrolling(id);
        try {
            const res = await api.post(`/enroll/${id}`);
            if (res.data.success) {
                showToast('Enrolled successfully! Start learning now.', 'success');
                setFeaturedCourses(featuredCourses.map(c => c.id === id ? { ...c, isEnrolled: true } : c));
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                showToast('You are already enrolled in this course.', 'error');
                setFeaturedCourses(featuredCourses.map(c => c.id === id ? { ...c, isEnrolled: true } : c));
            } else {
                showToast('Failed to enroll. Please try again.', 'error');
            }
        } finally {
            setEnrolling(null);
        }
    };

    const categories = [
        { name: 'Technology', icon: <Laptop className="w-6 h-6" />, emoji: '💻', bg: 'bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300' },
        { name: 'Trades', icon: <Wrench className="w-6 h-6" />, emoji: '🔧', bg: 'bg-amber-50 text-amber-700 border-amber-100 hover:border-amber-300' },
        { name: 'Agriculture', icon: <Sprout className="w-6 h-6" />, emoji: '🌱', bg: 'bg-emerald-50 text-emerald-700 border-emerald-100 hover:border-emerald-300' },
        { name: 'Health', icon: <HeartPulse className="w-6 h-6" />, emoji: '❤️', bg: 'bg-rose-50 text-rose-700 border-rose-100 hover:border-rose-300' },
        { name: 'Finance', icon: <Coins className="w-6 h-6" />, emoji: '💰', bg: 'bg-purple-50 text-purple-700 border-purple-100 hover:border-purple-300' },
        { name: 'Soft Skills', icon: <MessageSquare className="w-6 h-6" />, emoji: '🗣️', bg: 'bg-pink-50 text-pink-700 border-pink-100 hover:border-pink-300' },
    ];

    return (
        <div className="bg-[#F8F9FC] min-h-screen flex flex-col overflow-hidden animate-fadeIn">
            {/* HERO SECTION */}
            <section className="relative bg-gradient-to-br from-[#003087] to-[#FF6600] py-20 lg:py-32 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">
                {/* Floating soft circles/blobs */}
                <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-white opacity-[0.08] blur-3xl animate-blob1" />
                <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-white opacity-[0.08] blur-3xl animate-blob2" />
                
                <style dangerouslySetInnerHTML={{__html: `
                    @keyframes blobFloat {
                        0% { transform: translate(0px, 0px) scale(1); }
                        50% { transform: translate(30px, -50px) scale(1.1); }
                        100% { transform: translate(0px, 0px) scale(1); }
                    }
                    .animate-blob1 {
                        animation: blobFloat 8s infinite alternate ease-in-out;
                    }
                    .animate-blob2 {
                        animation: blobFloat 12s infinite alternate-reverse ease-in-out;
                    }
                `}} />

                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
                    <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-none text-white">
                            Bridge the Gap Between <br className="hidden sm:inline" />
                            <span className="text-[#FF6600] bg-white px-3 py-1.5 rounded-2xl inline-block mt-2 shadow-lg">Education</span> & <span className="underline decoration-wavy decoration-[#FF6600]">Employment</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-orange-100 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
                            India's skill development platform — learn, get certified, and land your dream job.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
                            <Link 
                                to="/courses" 
                                className="bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 text-center flex items-center justify-center space-x-2"
                            >
                                <span>Explore Courses</span>
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link 
                                to="/jobs" 
                                className="bg-transparent border-2 border-white hover:bg-white/10 text-white font-bold rounded-xl px-8 py-4 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 text-center"
                            >
                                Browse Jobs
                            </Link>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-center lg:justify-end">
                        <CertificateMockup />
                    </div>
                </div>
            </section>

            {/* STATS BAR */}
            <section className="bg-white border-y border-gray-100 shadow-sm relative z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y-0 divide-x-0 md:divide-x divide-gray-100">
                        <div className="p-4">
                            <div className="text-4xl font-extrabold text-[#FF6600]">6</div>
                            <div className="text-sm font-semibold text-gray-500 mt-1">Courses</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-extrabold text-[#FF6600]">5</div>
                            <div className="text-sm font-semibold text-gray-500 mt-1">Job Listings</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-extrabold text-[#FF6600]">2</div>
                            <div className="text-sm font-semibold text-gray-500 mt-1">Roles</div>
                        </div>
                        <div className="p-4">
                            <div className="text-4xl font-extrabold text-[#FF6600] flex items-center justify-center gap-1">
                                <span>Smart</span>
                            </div>
                            <div className="text-sm font-semibold text-gray-500 mt-1">Certificates</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS SECTION */}
            <section className="py-20 bg-[#F8F9FC]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#003087]">How SkillBridge Works</h2>
                        <p className="text-[#6B7280] font-medium">A simplified 3-step pathway to accelerate your career growth.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Dashed Line (Desktop only) */}
                        <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] border-t-2 border-dashed border-gray-200 -z-0" />

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                            {/* Step 1 */}
                            <div className="flex flex-col items-center text-center space-y-4 group">
                                <div className="w-24 h-24 rounded-full bg-[#FF6600] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                                    <UserPlus className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1A1A2E]">Step 1: Create Account</h3>
                                <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
                                    Register as a learner to access a curated suite of skill development paths and jobs.
                                </p>
                            </div>

                            {/* Step 2 */}
                            <div className="flex flex-col items-center text-center space-y-4 group">
                                <div className="w-24 h-24 rounded-full bg-[#FF6600] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                                    <BookOpen className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1A1A2E]">Step 2: Enroll & Learn</h3>
                                <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
                                    Learn from industry experts with structured modules crafted for real-world applicability.
                                </p>
                            </div>

                            {/* Step 3 */}
                            <div className="flex flex-col items-center text-center space-y-4 group">
                                <div className="w-24 h-24 rounded-full bg-[#FF6600] text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition duration-300">
                                    <Award className="w-10 h-10" />
                                </div>
                                <h3 className="text-xl font-bold text-[#1A1A2E]">Step 3: Get Certified & Apply</h3>
                                <p className="text-sm text-[#6B7280] max-w-xs leading-relaxed">
                                    Download secure smart certificates instantly upon course completion and apply for verified job opportunities.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURED COURSES SECTION */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div className="space-y-2">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-[#003087]">Popular Skill Programs</h2>
                            <p className="text-[#6B7280] font-medium">Accelerate your career with our top-rated training tracks.</p>
                        </div>
                        <Link 
                            to="/courses" 
                            className="inline-flex items-center text-[#FF6600] font-bold hover:text-[#e05900] group mt-4 md:mt-0"
                        >
                            <span>View All Courses</span>
                            <ChevronRight className="w-5 h-5 transform group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <CourseSkeleton />
                            <CourseSkeleton />
                            <CourseSkeleton />
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {featuredCourses.map(course => (
                                <CourseCard 
                                    key={course.id} 
                                    course={course} 
                                    onEnroll={handleEnroll}
                                    enrolling={enrolling}
                                />
                            ))}
                        </div>
                    )}

                    <div className="mt-16 text-center">
                        <Link 
                            to="/courses" 
                            className="inline-block bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl px-8 py-3.5 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
                        >
                            Explore Full Catalog
                        </Link>
                    </div>
                </div>
            </section>

            {/* CATEGORIES SECTION */}
            <section className="py-20 bg-[#F8F9FC]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-[#003087]">Explore by Category</h2>
                        <p className="text-[#6B7280] font-medium">Choose from our specialized fields to kickstart your learning journey.</p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
                        {categories.map((cat, idx) => (
                            <Link
                                key={idx}
                                to="/courses"
                                state={{ category: cat.name }}
                                className={`flex flex-col items-center justify-center p-6 rounded-2xl border text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group ${cat.bg}`}
                            >
                                <div className="text-3xl mb-3 transform group-hover:scale-125 transition duration-300">
                                    {cat.emoji}
                                </div>
                                <span className="font-bold text-sm text-gray-900 group-hover:text-[#003087]">
                                    {cat.name}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
