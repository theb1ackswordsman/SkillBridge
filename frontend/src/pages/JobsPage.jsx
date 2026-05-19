import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { MapPin, Briefcase, IndianRupee, Sparkles, Building2 } from 'lucide-react';

const jobDescriptions = {
    'Junior Python Developer': "Join our growing engineering team to build scalable web apps and data pipelines. You'll work with REST APIs, databases, and cloud services in a fast-paced startup environment.",
    'Social Media Manager': "Create and manage engaging content across Instagram, LinkedIn, and YouTube. Analyze performance metrics and grow our brand's online presence from the ground up.",
    'CNC Machine Operator': "Operate CNC milling and turning machines to produce precision metal components. Read technical drawings and maintain quality standards as per ISO norms.",
    'Field Agriculture Officer': "Work directly with farmers across rural Maharashtra to implement modern farming practices, monitor crop health, and distribute resources efficiently.",
    'Finance Associate': "Support the finance team with bookkeeping, financial reporting, and client account management. Excel skills and attention to detail are a must."
};

const JobsPage = () => {
    const [jobs, setJobs] = useState([]);
    const [applying, setApplying] = useState(null);
    const [loading, setLoading] = useState(true);
    const { token } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchJobs = async () => {
            try {
                setLoading(true);
                const res = await api.get('/jobs');
                if (res.data.success) {
                    setJobs(res.data.data);
                }
            } catch (error) {
                console.error(error);
                showToast('Failed to fetch job opportunities.', 'error');
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, []);

    const handleApply = async (id) => {
        if (!token) {
            showToast('Please login to apply for a job.', 'error');
            navigate('/login');
            return;
        }

        setApplying(id);
        try {
            const res = await api.post(`/apply/${id}`);
            if (res.data.success) {
                showToast('Applied successfully! You can track your application status on the Dashboard.', 'success');
                setJobs(jobs.map(j => j.id === id ? { ...j, isApplied: true } : j));
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                showToast('You have already applied for this job.', 'error');
                setJobs(jobs.map(j => j.id === id ? { ...j, isApplied: true } : j));
            } else {
                showToast('Failed to apply. Please try again.', 'error');
            }
        } finally {
            setApplying(null);
        }
    };

    const getCompanyInitials = (companyName) => {
        if (!companyName) return 'CO';
        const parts = companyName.trim().split(/\s+/);
        if (parts.length > 1) {
            return (parts[0][0] + parts[1][0]).toUpperCase();
        }
        return parts[0][0].toUpperCase();
    };

    const getTypeBadgeClass = (type) => {
        const t = type.toLowerCase();
        if (t.includes('full-time') || t.includes('fulltime')) {
            return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
        }
        if (t.includes('part-time') || t.includes('parttime')) {
            return 'bg-amber-50 text-amber-700 border border-amber-200';
        }
        if (t.includes('remote')) {
            return 'bg-blue-50 text-blue-700 border border-blue-200';
        }
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    };

    const getDescription = (title, dbDescription) => {
        return jobDescriptions[title] || dbDescription || 'No description available for this role.';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-gray-100 pb-6 mb-10 gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-[#003087]">Job Opportunities</h1>
                    <p className="text-[#6B7280] font-medium mt-1">Explore job openings connected directly to our skill development pathways.</p>
                </div>
                
                {/* Stats Row */}
                <div className="flex items-center space-x-3 bg-white px-4 py-2.5 rounded-xl border border-gray-100 shadow-sm self-start md:self-auto">
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-sm font-bold text-[#1A1A2E]">{jobs.length} jobs available</span>
                    <span className="text-xs text-[#6B7280]">|</span>
                    <span className="text-xs text-[#6B7280] font-semibold uppercase tracking-wider flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Updated today
                    </span>
                </div>
            </div>

            {/* Jobs List */}
            {loading ? (
                <div className="space-y-6">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col md:flex-row gap-6 animate-pulse">
                            <div className="h-14 w-14 rounded-full bg-gray-200 flex-shrink-0" />
                            <div className="flex-grow space-y-3">
                                <div className="flex gap-2">
                                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                                    <div className="h-5 bg-gray-200 rounded w-20" />
                                </div>
                                <div className="h-4 bg-gray-200 rounded w-1/4" />
                                <div className="flex gap-4">
                                    <div className="h-4 bg-gray-200 rounded w-28" />
                                    <div className="h-4 bg-gray-200 rounded w-20" />
                                </div>
                                <div className="h-4 bg-gray-200 rounded w-full" />
                            </div>
                            <div className="h-10 bg-gray-200 rounded-xl w-32 self-center flex-shrink-0" />
                        </div>
                    ))}
                </div>
            ) : jobs.length === 0 ? (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
                    <p className="text-[#6B7280] font-medium text-lg">No job openings available at the moment.</p>
                </div>
            ) : (
                <div className="space-y-6">
                    {jobs.map(job => (
                        <div 
                            key={job.id} 
                            onClick={(e) => {
                                if (e.target.closest('button')) return;
                                navigate(`/jobs/${job.id}`);
                            }}
                            className="group relative bg-white rounded-2xl border border-gray-100 p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 overflow-hidden cursor-pointer"
                        >
                            {/* Left Accent Bar */}
                            <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[#FF6600]/80 group-hover:bg-[#FF6600] rounded-l-2xl transition-colors duration-200" />
                            
                            {/* Job Details (Left and Center) */}
                            <div className="flex flex-col sm:flex-row items-start gap-5 flex-grow w-full">
                                {/* Company Initials Avatar */}
                                <div className="h-14 w-14 rounded-full bg-[#003087] text-white flex items-center justify-center font-bold text-lg border-2 border-white shadow-md flex-shrink-0">
                                    {getCompanyInitials(job.company)}
                                </div>
                                
                                <div className="space-y-2 flex-grow">
                                    {/* Job Title and Type Badge */}
                                    <div className="flex flex-wrap items-center gap-3">
                                        <h2 className="text-xl font-bold text-[#1A1A2E] group-hover:text-[#003087] transition-colors">{job.title}</h2>
                                        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider ${getTypeBadgeClass(job.type)}`}>
                                            {job.type}
                                        </span>
                                    </div>
                                    
                                    {/* Company Name */}
                                    <div className="text-base font-semibold text-[#FF6600] flex items-center gap-1.5">
                                        <Building2 className="w-4 h-4" />
                                        <span>{job.company}</span>
                                    </div>
                                    
                                    {/* Location, Salary Row */}
                                    <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-[#6B7280] font-semibold">
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4 text-[#FF6600]" />
                                            <span>{job.location}</span>
                                        </span>
                                        <span className="flex items-center gap-1 text-gray-700">
                                            <IndianRupee className="w-4 h-4 text-emerald-500" />
                                            <span className="font-bold">{job.salary_range}</span>
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className="text-sm text-[#6B7280] leading-relaxed max-w-3xl line-clamp-3">
                                        {getDescription(job.title, job.description)}
                                    </p>

                                    {/* Skills Tags */}
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {job.skills_required.split(',').map((skill, index) => (
                                            <span 
                                                key={index} 
                                                className="bg-gray-50 border border-gray-200/50 text-[#1A1A2E] text-xs font-semibold px-2.5 py-1 rounded-lg"
                                            >
                                                {skill.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Apply Button (Right) */}
                            <div className="w-full md:w-auto flex-shrink-0 md:self-center">
                                <button
                                    onClick={() => handleApply(job.id)}
                                    disabled={job.isApplied || applying === job.id}
                                    className={`w-full md:w-36 font-semibold rounded-xl py-3 text-sm transition-all duration-200 hover:scale-105 active:scale-95 text-center shadow-sm cursor-pointer
                                        ${job.isApplied 
                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed shadow-none' 
                                            : 'bg-[#FF6600] hover:bg-[#e05900] text-white hover:shadow-md'
                                        }`}
                                >
                                    {job.isApplied ? 'Applied' : (applying === job.id ? 'Applying...' : 'Apply Now')}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default JobsPage;
