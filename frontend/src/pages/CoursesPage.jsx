import React, { useEffect, useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { CourseCard, CourseSkeleton } from '../components/CourseCard';

const CoursesPage = () => {
    const [courses, setCourses] = useState([]);
    const [filter, setFilter] = useState('All');
    const [enrolling, setEnrolling] = useState(null);
    const [loading, setLoading] = useState(true);
    const { token } = useContext(AuthContext);
    const { showToast } = useToast();
    const location = useLocation();
    const navigate = useNavigate();

    // Load initial filter from location state (e.g. from homepage category click)
    useEffect(() => {
        if (location.state && location.state.category) {
            setFilter(location.state.category);
            // clear state so it doesn't persist on page reload
            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                const res = await api.get('/courses');
                if (res.data.success) {
                    setCourses(res.data.data);
                }
            } catch (error) {
                console.error('Failed to fetch courses:', error);
                showToast('Failed to fetch courses. Please check your connection.', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    const categories = ['All', 'Technology', 'Trades', 'Agriculture', 'Health', 'Finance', 'Soft Skills'];

    const filteredCourses = filter === 'All' ? courses : courses.filter(c => c.category === filter);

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
                showToast('Enrolled successfully! You can track progress in your Dashboard.', 'success');
                setCourses(courses.map(c => c.id === id ? { ...c, isEnrolled: true } : c));
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                showToast('You are already enrolled in this course.', 'error');
                setCourses(courses.map(c => c.id === id ? { ...c, isEnrolled: true } : c));
            } else {
                showToast('Failed to enroll. Please try again.', 'error');
            }
        } finally {
            setEnrolling(null);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            {/* Header */}
            <div className="mb-10 text-center md:text-left">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-[#003087]">Skill Development Programs</h1>
                <p className="text-sm sm:text-base text-[#6B7280] font-medium mt-2">
                    Browse courses and industry-recognized certifications to upgrade your career profile.
                </p>
            </div>
            
            {/* Category Filters (Pill buttons) */}
            <div className="flex flex-wrap gap-2.5 mb-10 justify-center md:justify-start">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setFilter(cat)}
                        className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer hover:scale-105 active:scale-95 border
                            ${filter === cat 
                                ? 'bg-[#FF6600] border-[#FF6600] text-white shadow-md shadow-orange-500/10' 
                                : 'bg-white border-gray-200 text-[#6B7280] hover:text-[#1A1A2E] hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Courses Grid */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <CourseSkeleton key={i} />
                    ))}
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                    <p className="text-[#6B7280] font-medium text-lg">No courses found in this category.</p>
                    <button 
                        onClick={() => setFilter('All')}
                        className="mt-4 bg-[#FF6600] hover:bg-[#e05900] text-white font-semibold rounded-xl px-5 py-2.5 shadow-sm transition-all"
                    >
                        View All Courses
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCourses.map(course => (
                        <CourseCard 
                            key={course.id} 
                            course={course} 
                            onEnroll={handleEnroll}
                            enrolling={enrolling}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default CoursesPage;
