import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Bookmark, BookmarkCheck, User } from 'lucide-react';

const categoryColors = {
    'Technology': 'bg-blue-50 text-blue-700 border border-blue-200/50',
    'Trades': 'bg-amber-50 text-amber-700 border border-amber-200/50',
    'Agriculture': 'bg-emerald-50 text-emerald-700 border border-emerald-200/50',
    'Health': 'bg-rose-50 text-rose-700 border border-rose-200/50',
    'Finance': 'bg-purple-50 text-purple-700 border border-purple-200/50',
    'Soft Skills': 'bg-pink-50 text-pink-700 border border-pink-200/50',
};

const shortDescriptions = {
    'Python for Beginners': "Learn Python from scratch with hands-on projects. Perfect for absolute beginners entering the tech world.",
    'Digital Marketing Basics': "Master SEO, social media, and paid ads. Build campaigns that actually drive results.",
    'Welding & Fabrication': "Industry-standard welding techniques for metal fabrication and construction work.",
    'Organic Farming Techniques': "Sustainable farming methods using natural inputs. Grow healthier crops and increase yield.",
    'Financial Literacy for Youth': "Understand budgeting, saving, investing and managing money in the real world.",
    'Effective Communication': "Sharpen your speaking and writing skills for the modern workplace."
};

export const CourseCard = ({ course, onEnroll, enrolling }) => {
    const [bookmarked, setBookmarked] = useState(false);
    const navigate = useNavigate();

    const getCategoryBadgeClass = (category) => {
        return categoryColors[category] || 'bg-gray-50 text-gray-700 border border-gray-200';
    };

    const getDescription = (title, dbDescription) => {
        return shortDescriptions[title] || dbDescription || '';
    };

    const getInitials = (name) => {
        if (!name) return 'IN';
        const parts = name.trim().split(/\s+/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return parts[0][0].toUpperCase();
    };

    const handleCardClick = (e) => {
        if (e.target.closest('button')) return;
        navigate(`/courses/${course.id}`);
    };

    return (
        <div 
            onClick={handleCardClick}
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col h-full animate-fadeIn cursor-pointer"
        >
            {/* Top image area */}
            <div className="h-[160px] relative w-full overflow-hidden bg-gray-100">
                <img 
                    src={`https://picsum.photos/seed/${course.id}/400/200`} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    loading="lazy"
                />
                <span className={`absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full shadow-sm backdrop-blur-md ${getCategoryBadgeClass(course.category)}`}>
                    {course.category}
                </span>
            </div>

            {/* Card body */}
            <div className="p-5 flex-grow flex flex-col">
                {/* Duration and Hours */}
                <div className="flex items-center text-xs text-[#6B7280] font-semibold mb-2">
                    <Clock className="w-3.5 h-3.5 mr-1 text-[#FF6600]" />
                    <span>{course.duration_hours} hours</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-[#1A1A2E] leading-snug mb-2 line-clamp-2 h-12 hover:text-[#003087] transition-colors">
                    {course.title}
                </h3>

                {/* Instructor */}
                <div className="flex items-center space-x-2 mb-3">
                    <div className="h-7 w-7 rounded-full bg-gray-100 flex items-center justify-center border border-gray-200">
                        <span className="text-xs font-bold text-[#003087]">{getInitials(course.instructor_name)}</span>
                    </div>
                    <span className="text-xs text-[#6B7280] font-medium truncate">
                        by <span className="text-[#1A1A2E] font-semibold">{course.instructor_name}</span>
                    </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[#6B7280] leading-relaxed mb-6 line-clamp-2 flex-grow">
                    {getDescription(course.title, course.description)}
                </p>

                {/* Bottom row actions */}
                <div className="flex gap-2.5 mt-auto">
                    <button
                        onClick={() => onEnroll(course.id)}
                        disabled={course.isEnrolled || enrolling === course.id}
                        className={`flex-grow font-semibold rounded-xl py-2.5 text-sm transition-all duration-200 hover:scale-105 active:scale-95 text-center shadow-sm cursor-pointer
                            ${course.isEnrolled 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed shadow-none hover:scale-100' 
                                : 'bg-[#FF6600] hover:bg-[#e05900] text-white hover:shadow-md'
                            }`}
                    >
                        {course.isEnrolled ? 'Enrolled' : (enrolling === course.id ? 'Enrolling...' : 'Enroll Now')}
                    </button>

                    <button
                        onClick={() => setBookmarked(!bookmarked)}
                        className={`p-2.5 rounded-xl border transition-all duration-200 hover:scale-105 active:scale-95 flex items-center justify-center cursor-pointer
                            ${bookmarked 
                                ? 'bg-amber-50 border-amber-200 text-amber-500' 
                                : 'bg-white border-gray-200 text-gray-400 hover:text-gray-600 hover:bg-gray-50'
                            }`}
                        title={bookmarked ? "Bookmarked" : "Bookmark Course"}
                    >
                        {bookmarked ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
                    </button>
                </div>
            </div>
        </div>
    );
};

// Course Skeleton Loader Component
export const CourseSkeleton = () => {
    return (
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex flex-col h-full animate-pulse">
            <div className="h-[160px] bg-gray-200 w-full" />
            <div className="p-5 flex-grow flex flex-col space-y-4">
                <div className="h-4 bg-gray-200 rounded w-1/4" />
                <div className="space-y-2">
                    <div className="h-5 bg-gray-200 rounded w-5/6" />
                    <div className="h-5 bg-gray-200 rounded w-1/2" />
                </div>
                <div className="flex items-center space-x-2">
                    <div className="h-7 w-7 rounded-full bg-gray-200" />
                    <div className="h-3 bg-gray-200 rounded w-24" />
                </div>
                <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
                <div className="flex gap-2.5 pt-4 mt-auto">
                    <div className="h-10 bg-gray-200 rounded-xl flex-grow" />
                    <div className="h-10 bg-gray-200 rounded-xl w-10" />
                </div>
            </div>
        </div>
    );
};
