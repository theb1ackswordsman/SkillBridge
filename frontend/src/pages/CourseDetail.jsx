import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import TaskChecklist from '../components/TaskChecklist';
import CelebrationModal from '../components/CelebrationModal';
import { 
    Clock, 
    User, 
    Tag, 
    ArrowLeft, 
    Award, 
    ChevronRight, 
    Loader2, 
    Check,
    Lock
} from 'lucide-react';

const courseTasksMap = {
    'Python for Beginners': [
      "Set up Python and write your first Hello World program",
      "Understand variables, data types, and operators",
      "Learn conditionals (if/else) and loops (for/while)",
      "Write and call your own functions",
      "Work with lists, dictionaries, and file handling",
      "Build a small project: number guessing game"
    ],
    'Digital Marketing Basics': [
      "Understand the digital marketing landscape and channels",
      "Learn SEO basics and keyword research",
      "Create a social media content calendar",
      "Set up and run a Google Ads campaign (demo)",
      "Analyze a campaign using Google Analytics",
      "Build a full marketing plan for a sample brand"
    ],
    'Welding & Fabrication': [
      "Learn safety protocols and PPE requirements",
      "Understand different types of welding (arc, MIG, TIG)",
      "Practice straight bead welding on mild steel",
      "Read and interpret a basic fabrication drawing",
      "Complete a lap joint and butt joint exercise",
      "Fabricate a small metal frame as final project"
    ],
    'Organic Farming Techniques': [
      "Learn principles of organic farming and soil health",
      "Prepare compost and vermicompost at home",
      "Identify and apply natural pest control methods",
      "Plan a crop rotation schedule for a small plot",
      "Set up a drip irrigation system (demo/diagram)",
      "Create a full organic farm plan for a 1-acre plot"
    ],
    'Financial Literacy for Youth': [
      "Track your income and expenses for one week (worksheet)",
      "Create a personal monthly budget",
      "Understand types of bank accounts and how interest works",
      "Learn the basics of mutual funds and SIPs",
      "Understand insurance: life, health, and term plans",
      "Build your personal 1-year financial goal plan"
    ],
    'Effective Communication': [
      "Record and review a 1-minute self-introduction video",
      "Practice active listening with a partner exercise",
      "Write a professional email for a job application",
      "Prepare and deliver a 3-minute presentation on any topic",
      "Learn conflict resolution techniques through role-play",
      "Complete a mock interview (questions + written answers)"
    ]
};

const defaultTasks = [
    "Complete introductory overview and module materials",
    "Participate in community discussion and ask 1 question",
    "Complete midterm quiz with a passing score",
    "Review case studies and write a short analysis paper",
    "Participate in the hands-on group project exercise",
    "Complete the final course assessment and feedback form"
];

const categoryColors = {
    'Technology': 'bg-blue-50 text-blue-700 border border-blue-200/50',
    'Trades': 'bg-amber-50 text-amber-700 border border-amber-200/50',
    'Agriculture': 'bg-emerald-50 text-emerald-700 border border-emerald-200/50',
    'Health': 'bg-rose-50 text-rose-700 border border-rose-200/50',
    'Finance': 'bg-purple-50 text-purple-700 border border-purple-200/50',
    'Soft Skills': 'bg-pink-50 text-pink-700 border border-pink-200/50',
};

const expandedDescriptions = {
    'Python for Beginners': "Learn Python from scratch with hands-on projects and real-world examples. This course covers variables, loops, functions, file handling, and basic data structures. By the end, you'll be able to build simple automation scripts and understand the foundations of software development. Perfect for students, job seekers, and anyone entering the tech world.",
    'Digital Marketing Basics': "Master the core pillars of digital marketing — SEO, social media strategy, email campaigns, and paid advertising. You'll learn how to create content that converts, analyze performance metrics using Google Analytics, and build a complete marketing funnel from scratch. Ideal for entrepreneurs, freshers, and small business owners.",
    'Welding & Fabrication': "This hands-on course covers arc welding, MIG welding, and metal fabrication techniques used in construction and manufacturing industries. You'll learn to read technical drawings, work with different metals, and follow safety protocols. Industry-certified trainers guide you through practical sessions aligned with national skill standards.",
    'Organic Farming Techniques': "Discover sustainable farming methods that improve soil health, reduce chemical dependency, and increase crop yield naturally. Topics include composting, natural pest control, crop rotation, and water conservation. Designed for farmers, agriculture students, and rural entrepreneurs looking to adopt eco-friendly practices.",
    'Financial Literacy for Youth': "Take control of your financial future by understanding budgeting, saving, investing, and managing debt. This course covers personal finance fundamentals, banking basics, mutual funds, and how to build an emergency fund. Taught in simple language — no finance background needed.",
    'Effective Communication': "Strong communication is the #1 skill employers look for. This course helps you speak confidently, write clearly, and present ideas professionally. Topics include public speaking, email writing, active listening, and handling workplace conversations. Great for freshers entering the job market."
};

const CourseDetail = () => {
    const { id } = useParams();
    const { token, user } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [enrolledInfo, setEnrolledInfo] = useState(null); // stores enrollment object if enrolled
    const [enrolling, setEnrolling] = useState(false);
    
    // Tasks State
    const [tasks, setTasks] = useState([]);
    const [completedTasks, setCompletedTasks] = useState({});
    
    // Certificate unlocking & loading states
    const [unlocking, setUnlocking] = useState(false);
    const [celebrationOpen, setCelebrationOpen] = useState(false);
    const [earnedCertificate, setEarnedCertificate] = useState(null);

    // Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // Fetch Course & Enrollment details
    useEffect(() => {
        const fetchCourseDetails = async () => {
            try {
                setLoading(true);
                const courseRes = await api.get(`/courses/${id}`);
                if (courseRes.data.success) {
                    const courseData = courseRes.data.data;
                    setCourse(courseData);
                    
                    // Set tasks array based on course title
                    const courseTasks = courseTasksMap[courseData.title] || defaultTasks;
                    setTasks(courseTasks);
                    
                    // If logged in, check if user is enrolled
                    if (token) {
                        const enrollRes = await api.get('/my-enrollments');
                        if (enrollRes.data.success) {
                            const match = enrollRes.data.data.find(e => e.course.id === courseData.id);
                            if (match) {
                                setEnrolledInfo(match);
                                
                                // Load task completion from localStorage
                                const storageKey = `course_tasks_${courseData.id}_${user?.id || 'guest'}`;
                                const stored = localStorage.getItem(storageKey);
                                if (stored) {
                                    setCompletedTasks(JSON.parse(stored));
                                } else {
                                    // Initialize empty
                                    setCompletedTasks({});
                                }
                            }
                        }
                    }
                }
            } catch (error) {
                console.error(error);
                showToast('Failed to load course details.', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchCourseDetails();
    }, [id, token, user]);

    // Handle task toggle
    const handleToggleTask = (taskIndex) => {
        if (!enrolledInfo) return;
        
        const newCompleted = {
            ...completedTasks,
            [taskIndex]: !completedTasks[taskIndex]
        };
        setCompletedTasks(newCompleted);

        // Persist to localStorage
        const storageKey = `course_tasks_${course.id}_${user?.id || 'guest'}`;
        localStorage.setItem(storageKey, JSON.stringify(newCompleted));
    };

    // Calculate progress details
    const totalTasks = tasks.length;
    const completedCount = Object.values(completedTasks).filter(Boolean).length;
    const isAllChecked = totalTasks > 0 && completedCount === totalTasks;
    const progressPercentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    // Handle course enrollment
    const handleEnroll = async () => {
        if (!token) {
            showToast('Please login to enroll in a course.', 'error');
            navigate('/login');
            return;
        }

        setEnrolling(true);
        try {
            const res = await api.post(`/enroll/${course.id}`);
            if (res.data.success) {
                showToast('Enrolled successfully!', 'success');
                // Re-fetch dashboard data/enrollments
                const enrollRes = await api.get('/my-enrollments');
                if (enrollRes.data.success) {
                    const match = enrollRes.data.data.find(e => e.course.id === course.id);
                    if (match) {
                        setEnrolledInfo(match);
                        setCompletedTasks({});
                    }
                }
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                showToast('You are already enrolled in this course.', 'error');
                // Re-fetch
                const enrollRes = await api.get('/my-enrollments');
                if (enrollRes.data.success) {
                    const match = enrollRes.data.data.find(e => e.course.id === course.id);
                    if (match) setEnrolledInfo(match);
                }
            } else {
                showToast('Failed to enroll. Please try again.', 'error');
            }
        } finally {
            setEnrolling(false);
        }
    };

    // Handle Certificate Generation
    const handleGenerateCertificate = async () => {
        if (!enrolledInfo) return;
        setUnlocking(true);
        try {
            // PUT /api/enrollment/{enrollmentId}/progress with { progress: 100 }
            const res = await api.put(`/enrollment/${enrolledInfo.id}/progress`, { progress: 100 });
            if (res.data.success) {
                const cert = res.data.data.certificate;
                if (cert) {
                    setEarnedCertificate(cert);
                    setCelebrationOpen(true);
                } else {
                    showToast('Course marked as complete! Check dashboard for certificate.', 'success');
                }
            }
        } catch (error) {
            console.error(error);
            showToast('Failed to generate certificate. Please try again.', 'error');
        } finally {
            setUnlocking(false);
        }
    };

    const downloadCertificate = async (certificateId) => {
        try {
            const res = await api.get(`/certificates/${certificateId}/download`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `certificate-${certificateId}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
            showToast('Certificate PDF downloaded successfully.', 'success');
        } catch (error) {
            console.error('Download failed', error);
            showToast('Failed to download certificate.', 'error');
        }
    };

    const getCategoryBadgeClass = (category) => {
        return categoryColors[category] || 'bg-gray-50 text-gray-700 border border-gray-200';
    };

    const getInitials = (name) => {
        if (!name) return 'IN';
        const parts = name.trim().split(/\s+/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return parts[0][0].toUpperCase();
    };

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px]">
                <Loader2 className="w-10 h-10 text-[#FF6600] animate-spin" />
                <span className="text-sm font-semibold text-gray-500 mt-2">Loading course details...</span>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Course not found.</h2>
                <Link to="/courses" className="mt-4 inline-block text-[#FF6600] hover:underline font-bold">
                    Back to all courses
                </Link>
            </div>
        );
    }

    return (
        <div className="pb-20 animate-fadeIn">
            {/* CSS styles for shimmery button and slide up */}
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(24px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slideUp {
                    animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }
                @keyframes shimmer {
                    0% { background-position: -200% 0; }
                    100% { background-position: 200% 0; }
                }
                .shimmer-button {
                    background: linear-gradient(90deg, #FF6600 0%, #FFB347 50%, #FF6600 100%);
                    background-size: 200% auto;
                    animation: shimmer 3s infinite linear;
                }
            `}} />

            {/* Breadcrumbs */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
                <Link 
                    to="/courses" 
                    className="inline-flex items-center space-x-1 text-sm font-bold text-[#FF6600] hover:underline"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Courses</span>
                </Link>
            </div>

            {/* HERO BANNER */}
            <section className="relative mt-4 h-[280px] sm:h-[350px] lg:h-[400px] w-full overflow-hidden bg-slate-900">
                {/* Banner Image */}
                <img 
                    src={`https://picsum.photos/seed/${course.id}/1200/400`} 
                    alt={course.title}
                    className="w-full h-full object-cover opacity-60"
                />
                
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/50" />

                {/* Hero Content (Centered) */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 text-white space-y-4">
                    <span className={`text-xs sm:text-sm font-extrabold px-4 py-1.5 rounded-full shadow-md backdrop-blur-sm ${getCategoryBadgeClass(course.category)}`}>
                        {course.category}
                    </span>
                    
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight max-w-4xl leading-tight">
                        {course.title}
                    </h1>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold pt-2">
                        <div className="flex items-center space-x-2">
                            <div className="h-7 w-7 rounded-full bg-white/10 text-white flex items-center justify-center font-bold text-xs border border-white/20">
                                {getInitials(course.instructor_name)}
                            </div>
                            <span className="text-gray-200">Instructor: {course.instructor_name}</span>
                        </div>
                        <div className="h-4 w-px bg-white/20 hidden sm:block" />
                        <div className="flex items-center space-x-1.5 text-gray-200">
                            <Clock className="w-4 h-4 text-[#FF6600]" />
                            <span>{course.duration_hours} hours</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2-COLUMN LAYOUT BELOW HERO */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    
                    {/* LEFT COLUMN: About & Checklist */}
                    <div className="lg:col-span-2 space-y-10">
                        
                        {/* ABOUT THIS COURSE */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm space-y-4">
                            <h2 className="text-2xl font-extrabold text-[#003087]">About This Course</h2>
                            <p className="text-base text-[#6B7280] leading-relaxed">
                                {expandedDescriptions[course.title] || course.description}
                            </p>
                        </div>

                        {/* COURSE TASKS CHECKLIST OR LOCKED SCREEN */}
                        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
                            {enrolledInfo ? (
                                <div className="space-y-6">
                                    <TaskChecklist 
                                        tasks={tasks}
                                        completedMap={completedTasks}
                                        onToggle={handleToggleTask}
                                    />

                                    {/* Certificate Unlock button with slide up animation */}
                                    {isAllChecked && (
                                        <div className="pt-6 animate-slideUp">
                                            <button
                                                onClick={handleGenerateCertificate}
                                                disabled={unlocking}
                                                className="shimmer-button w-full text-white font-bold text-lg rounded-xl py-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01] active:scale-95 flex items-center justify-center gap-2.5 cursor-pointer disabled:bg-gray-400 disabled:animate-none"
                                            >
                                                {unlocking ? (
                                                    <Loader2 className="w-5 h-5 animate-spin" />
                                                ) : (
                                                    <Award className="w-6 h-6 animate-bounce" />
                                                )}
                                                <span>Generate My Certificate</span>
                                            </button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <div className="text-center py-12 flex flex-col items-center space-y-4">
                                    <div className="h-16 w-16 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF6600] shadow-inner">
                                        <Lock className="w-7 h-7" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="text-lg font-bold text-[#1A1A2E]">Curriculum Locked</h3>
                                        <p className="text-sm text-[#6B7280] max-w-sm mx-auto leading-relaxed">
                                            Enroll in this course to access the tasks checklist and unlock your verified smart certificate.
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleEnroll}
                                        disabled={enrolling}
                                        className="bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl px-8 py-3.5 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                                    >
                                        {enrolling && <Loader2 className="w-4 h-4 animate-spin" />}
                                        <span>Enroll First to Track Progress</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Sticky Sidebar Card */}
                    <div className="lg:col-span-1 lg:sticky lg:top-24">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                            {/* Course Image Thumbnail */}
                            <div className="p-6 pb-0">
                                <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-100">
                                    <img 
                                        src={`https://picsum.photos/seed/${course.id}/400/200`} 
                                        alt={course.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>

                            <div className="p-6 space-y-6">
                                {/* Price Tag & Overview Info */}
                                <div className="space-y-4">
                                    <div className="flex justify-between items-baseline">
                                        <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">Course Price</span>
                                        <span className="text-3xl font-extrabold text-[#FF6600]">FREE</span>
                                    </div>
                                    
                                    <div className="border-t border-gray-100 pt-4 space-y-3">
                                        <div className="flex items-center text-sm font-semibold text-gray-700">
                                            <Clock className="w-4 h-4 mr-2.5 text-[#003087]" />
                                            <span>Duration: {course.duration_hours} hours</span>
                                        </div>
                                        <div className="flex items-center text-sm font-semibold text-gray-700">
                                            <User className="w-4 h-4 mr-2.5 text-[#003087]" />
                                            <span>Instructor: {course.instructor_name}</span>
                                        </div>
                                        <div className="flex items-center text-sm font-semibold text-gray-700">
                                            <Tag className="w-4 h-4 mr-2.5 text-[#003087]" />
                                            <span>Category: {course.category}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Enrollment Banner / Button */}
                                <div>
                                    {enrolledInfo ? (
                                        <div className="space-y-4 bg-gray-50 border border-gray-100 rounded-2xl p-4">
                                            <div className="flex justify-between items-center text-xs font-bold">
                                                <span className="text-emerald-600 flex items-center gap-1">
                                                    <Check className="w-4 h-4" /> Continued Learning
                                                </span>
                                                <span className="text-gray-500">{completedCount} of {totalTasks} tasks done</span>
                                            </div>
                                            
                                            {/* Small Progress Tracker */}
                                            <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                                <div 
                                                    className="bg-[#FF6600] h-2 rounded-full transition-all duration-300"
                                                    style={{ width: `${progressPercentage}%` }}
                                                />
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-3 text-center">
                                            <button
                                                onClick={handleEnroll}
                                                disabled={enrolling}
                                                className="w-full bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl py-3.5 shadow-md hover:shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                                            >
                                                {enrolling && <Loader2 className="w-4 h-4 animate-spin" />}
                                                <span>Enroll Now</span>
                                            </button>
                                            <span className="text-xs font-semibold text-[#6B7280] block">Join 1,200+ learners</span>
                                        </div>
                                    )}
                                </div>

                                <div className="border-t border-gray-100 pt-5 space-y-3">
                                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">What you'll learn</h4>
                                    
                                    <ul className="space-y-2.5">
                                        <li className="flex items-start text-xs font-bold text-gray-700">
                                            <div className="h-4.5 w-4.5 rounded-full bg-orange-50 text-[#FF6600] flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                                                <Check className="w-3 h-3 stroke-[3px]" />
                                            </div>
                                            <span>Industry-recognized certificate</span>
                                        </li>
                                        <li className="flex items-start text-xs font-bold text-gray-700">
                                            <div className="h-4.5 w-4.5 rounded-full bg-orange-50 text-[#FF6600] flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                                                <Check className="w-3 h-3 stroke-[3px]" />
                                            </div>
                                            <span>Self-paced learning</span>
                                        </li>
                                        <li className="flex items-start text-xs font-bold text-gray-700">
                                            <div className="h-4.5 w-4.5 rounded-full bg-orange-50 text-[#FF6600] flex items-center justify-center mr-2 flex-shrink-0 mt-0.5">
                                                <Check className="w-3 h-3 stroke-[3px]" />
                                            </div>
                                            <span>Practical skill-based tasks</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CELEBRATION MODAL */}
            {celebrationOpen && earnedCertificate && (
                <CelebrationModal
                    isOpen={celebrationOpen}
                    onClose={() => setCelebrationOpen(false)}
                    courseTitle={course.title}
                    certificateId={earnedCertificate.id}
                    certificateNumber={earnedCertificate.certificate_number}
                    onDownload={downloadCertificate}
                    navigateToDashboard={() => {
                        setCelebrationOpen(false);
                        navigate('/dashboard');
                    }}
                />
            )}
        </div>
    );
};

export default CourseDetail;
