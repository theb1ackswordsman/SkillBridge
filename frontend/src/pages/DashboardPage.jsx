import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { 
    BookOpen, 
    Briefcase, 
    Award, 
    GraduationCap, 
    CheckCircle, 
    Download, 
    Clock, 
    Calendar,
    ChevronRight,
    TrendingUp,
    FileCheck2
} from 'lucide-react';

const DashboardPage = () => {
    const { user } = useContext(AuthContext);
    const { showToast } = useToast();
    const [enrollments, setEnrollments] = useState([]);
    const [applications, setApplications] = useState([]);
    const [certificates, setCertificates] = useState([]);
    const [activeTab, setActiveTab] = useState('courses'); // courses, applications, certificates
    const [markingCompleteId, setMarkingCompleteId] = useState(null);
    const [downloadingId, setDownloadingId] = useState(null);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [enrollRes, appRes, certRes] = await Promise.all([
                api.get('/my-enrollments'),
                api.get('/my-applications'),
                api.get('/my-certificates')
            ]);
            if (enrollRes.data.success) setEnrollments(enrollRes.data.data);
            if (appRes.data.success) setApplications(appRes.data.data);
            if (certRes.data.success) setCertificates(certRes.data.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
            showToast('Failed to load dashboard data. Please try again.', 'error');
        }
    };

    const handleMarkComplete = async (enrollmentId) => {
        setMarkingCompleteId(enrollmentId);
        try {
            const res = await api.put(`/enrollment/${enrollmentId}/progress`, { progress: 100 });
            if (res.data.success) {
                showToast('Congratulations! Course completed.', 'success');
                if (res.data.data.certificate) {
                    showToast('Certificate Earned! You can download it now.', 'success');
                }
                fetchDashboardData();
            }
        } catch (error) {
            console.error(error);
            showToast('Failed to update progress.', 'error');
        } finally {
            setMarkingCompleteId(null);
        }
    };

    const downloadCertificate = async (certificateId) => {
        setDownloadingId(certificateId);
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
            showToast('Failed to download certificate. Please try again.', 'error');
        } finally {
            setDownloadingId(null);
        }
    };

    const formatDate = (dateStr) => {
        if (!dateStr) return 'May 19, 2026';
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getStatusBadge = (status) => {
        const s = status.toLowerCase();
        if (s === 'applied') {
            return 'bg-blue-50 text-blue-700 border border-blue-200';
        }
        if (s === 'reviewed' || s === 'under review') {
            return 'bg-amber-50 text-amber-700 border border-amber-200';
        }
        if (s === 'shortlisted') {
            return 'bg-emerald-50 text-emerald-700 border border-emerald-200';
        }
        if (s === 'rejected' || s === 'not selected') {
            return 'bg-rose-50 text-rose-700 border border-rose-200';
        }
        return 'bg-gray-50 text-gray-700 border border-gray-200';
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
            {/* TOP GREETING BANNER */}
            <div className="bg-gradient-to-r from-[#003087] to-blue-800 rounded-3xl p-6 md:p-8 text-white shadow-lg flex flex-col md:flex-row justify-between items-center gap-6 mb-10 relative overflow-hidden">
                {/* Background graphic */}
                <div className="absolute right-0 top-0 bottom-0 opacity-10 pointer-events-none translate-x-12">
                    <GraduationCap className="w-64 h-64" />
                </div>
                
                <div className="space-y-2 text-center md:text-left z-10">
                    <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">Welcome back, {user?.name}!</h1>
                    <p className="text-blue-100 text-sm md:text-base font-medium flex items-center justify-center md:justify-start gap-1.5">
                        <TrendingUp className="w-4 h-4 text-[#FF6600]" /> Keep learning, keep growing.
                    </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 flex gap-6 text-center z-10 shadow-inner">
                    <div>
                        <div className="text-2xl font-extrabold text-white">{enrollments.length}</div>
                        <div className="text-xs font-semibold text-blue-200 mt-0.5">Courses Enrolled</div>
                    </div>
                    <div className="w-px bg-white/20" />
                    <div>
                        <div className="text-2xl font-extrabold text-white">{applications.length}</div>
                        <div className="text-xs font-semibold text-blue-200 mt-0.5">Jobs Applied</div>
                    </div>
                    <div className="w-px bg-white/20" />
                    <div>
                        <div className="text-2xl font-extrabold text-white">{certificates.length}</div>
                        <div className="text-xs font-semibold text-blue-200 mt-0.5">Certificates</div>
                    </div>
                </div>
            </div>

            {/* MAIN 2-COLUMN LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Left Sidebar Menu */}
                <div className="lg:col-span-1">
                    <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-md space-y-2 sticky top-24">
                        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-3 mb-3">Dashboard Nav</div>
                        
                        <button
                            onClick={() => setActiveTab('courses')}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer
                                ${activeTab === 'courses' 
                                    ? 'bg-[#FF6600] text-white shadow-md shadow-orange-500/10' 
                                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <BookOpen className="w-5 h-5 flex-shrink-0" />
                            <span>My Courses</span>
                        </button>
                        
                        <button
                            onClick={() => setActiveTab('applications')}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer
                                ${activeTab === 'applications' 
                                    ? 'bg-[#FF6600] text-white shadow-md shadow-orange-500/10' 
                                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <Briefcase className="w-5 h-5 flex-shrink-0" />
                            <span>My Applications</span>
                        </button>
                        
                        <button
                            onClick={() => setActiveTab('certificates')}
                            className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 cursor-pointer
                                ${activeTab === 'certificates' 
                                    ? 'bg-[#FF6600] text-white shadow-md shadow-orange-500/10' 
                                    : 'bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`}
                        >
                            <Award className="w-5 h-5 flex-shrink-0" />
                            <span>My Certificates</span>
                        </button>
                    </div>
                </div>

                {/* Right Content Area */}
                <div className="lg:col-span-3">
                    {/* MY COURSES SECTION */}
                    {activeTab === 'courses' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-2">
                                <h2 className="text-xl font-extrabold text-[#003087]">Enrolled Skill Programs</h2>
                                <span className="text-xs bg-orange-50 text-[#FF6600] border border-orange-100 font-bold px-3 py-1 rounded-full">
                                    {enrollments.length} total
                                </span>
                            </div>

                            {enrollments.length === 0 ? (
                                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex flex-col items-center">
                                    <BookOpen className="w-16 h-16 text-gray-300 mb-4" />
                                    <p className="text-[#6B7280] font-medium text-lg">You haven't enrolled in any courses yet.</p>
                                    <button 
                                        onClick={() => navigate('/courses')}
                                        className="mt-4 bg-[#FF6600] hover:bg-[#e05900] text-white font-semibold rounded-xl px-5 py-2.5 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
                                    >
                                        Explore Courses
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 gap-6">
                                    {enrollments.map(enrollment => {
                                        // Cross reference certificates
                                        const cert = certificates.find(c => c.course.id === enrollment.course.id);
                                        
                                        return (
                                            <div key={enrollment.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-md flex flex-col sm:flex-row gap-5 items-start sm:items-center">
                                                {/* Course Image Thumbnail */}
                                                <div className="h-20 w-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                                                    <img 
                                                        src={`https://picsum.photos/seed/${enrollment.course.id}/400/200`} 
                                                        alt={enrollment.course.title} 
                                                        className="w-full h-full object-cover" 
                                                    />
                                                </div>
                                                
                                                {/* Course info */}
                                                <div className="flex-grow space-y-1">
                                                    <h3 className="text-lg font-bold text-[#1A1A2E] leading-snug">{enrollment.course.title}</h3>
                                                    <p className="text-xs text-[#6B7280] font-semibold">by {enrollment.course.instructor_name}</p>
                                                    
                                                    {/* Progress Bar Container */}
                                                    <div className="pt-2">
                                                        <div className="flex justify-between items-center text-xs font-bold mb-1">
                                                            <span className="text-gray-500">Progress</span>
                                                            <span className="text-[#003087]">{enrollment.progress}%</span>
                                                        </div>
                                                        <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
                                                            <div 
                                                                className="bg-[#FF6600] h-2.5 rounded-full transition-all duration-500 ease-out" 
                                                                style={{ width: `${enrollment.progress}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                {/* Action Side */}
                                                <div className="w-full sm:w-auto flex-shrink-0">
                                                    {enrollment.progress < 100 ? (
                                                        <button 
                                                            onClick={() => handleMarkComplete(enrollment.id)}
                                                            disabled={markingCompleteId === enrollment.id}
                                                            className="w-full sm:w-40 bg-white border border-[#FF6600] text-[#FF6600] hover:bg-orange-50 font-bold rounded-xl px-4 py-2.5 text-sm transition-all duration-200 hover:scale-105 active:scale-95 text-center cursor-pointer"
                                                        >
                                                            {markingCompleteId === enrollment.id ? 'Updating...' : 'Mark as Complete'}
                                                        </button>
                                                    ) : cert ? (
                                                        <div className="w-full sm:w-48 bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center flex flex-col gap-2 items-center">
                                                            <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                                                                <CheckCircle className="w-4 h-4 text-emerald-600" />
                                                                <span>Certificate Earned!</span>
                                                            </div>
                                                            <button 
                                                                onClick={() => downloadCertificate(cert.id)}
                                                                disabled={downloadingId === cert.id}
                                                                className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer transition-colors shadow-sm"
                                                            >
                                                                <Download className="w-3.5 h-3.5" />
                                                                <span>{downloadingId === cert.id ? 'Downloading...' : 'Download PDF'}</span>
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <div className="w-full sm:w-40 text-center bg-gray-100 text-gray-700 rounded-xl px-4 py-2.5 font-bold text-sm">
                                                            Completed
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* MY APPLICATIONS SECTION */}
                    {activeTab === 'applications' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-2">
                                <h2 className="text-xl font-extrabold text-[#003087]">Job Applications</h2>
                                <span className="text-xs bg-orange-50 text-[#FF6600] border border-orange-100 font-bold px-3 py-1 rounded-full">
                                    {applications.length} total
                                </span>
                            </div>

                            {applications.length === 0 ? (
                                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex flex-col items-center">
                                    <Briefcase className="w-16 h-16 text-gray-300 mb-4" />
                                    <p className="text-[#6B7280] font-medium text-lg">No applications yet. Browse jobs!</p>
                                    <button 
                                        onClick={() => navigate('/jobs')}
                                        className="mt-4 bg-[#FF6600] hover:bg-[#e05900] text-white font-semibold rounded-xl px-5 py-2.5 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
                                    >
                                        Explore Jobs
                                    </button>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {applications.map(app => (
                                        <div key={app.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                            <div className="space-y-1">
                                                <h3 className="text-lg font-bold text-[#1A1A2E]">{app.job.title}</h3>
                                                <p className="text-sm font-semibold text-[#FF6600]">{app.job.company}</p>
                                                <div className="flex items-center gap-1.5 text-xs text-[#6B7280] font-semibold pt-1">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    <span>Applied on {formatDate(app.created_at)}</span>
                                                </div>
                                            </div>
                                            
                                            <div>
                                                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${getStatusBadge(app.status)}`}>
                                                    {app.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* MY CERTIFICATES SECTION */}
                    {activeTab === 'certificates' && (
                        <div className="space-y-6">
                            <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-2">
                                <h2 className="text-xl font-extrabold text-[#003087]">Smart Certificates</h2>
                                <span className="text-xs bg-orange-50 text-[#FF6600] border border-orange-100 font-bold px-3 py-1 rounded-full">
                                    {certificates.length} total
                                </span>
                            </div>

                            {certificates.length === 0 ? (
                                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 p-8 shadow-sm flex flex-col items-center">
                                    <Award className="w-16 h-16 text-gray-300 mb-4" />
                                    <p className="text-[#6B7280] font-medium text-lg">Complete a course to earn your first certificate!</p>
                                    <button 
                                        onClick={() => setActiveTab('courses')}
                                        className="mt-4 bg-[#FF6600] hover:bg-[#e05900] text-white font-semibold rounded-xl px-5 py-2.5 shadow-sm transition-all duration-200 hover:scale-105 active:scale-95"
                                    >
                                        Check Course Progress
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {certificates.map(cert => (
                                        <div key={cert.id} className="relative bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-md hover:shadow-lg transition-all flex flex-col justify-between">
                                            {/* Gold/Saffron Gradient left strip */}
                                            <div className="absolute left-0 top-0 bottom-0 w-[8px] bg-gradient-to-b from-[#FF6600] to-[#003087]" />
                                            
                                            <div className="p-6 pl-8 flex-grow space-y-3">
                                                {/* Header Icon */}
                                                <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center border border-amber-200/50 shadow-inner">
                                                    <Award className="w-6 h-6" />
                                                </div>

                                                <div>
                                                    <h3 className="font-bold text-[#1A1A2E] leading-snug line-clamp-2 h-12 pt-1">{cert.course.title}</h3>
                                                    <p className="text-xs text-[#6B7280] font-semibold mt-1">Issued on {formatDate(cert.issued_at)}</p>
                                                </div>

                                                <div className="text-xs text-[#6B7280] font-mono bg-gray-50 px-2.5 py-1.5 rounded-lg border border-gray-100 inline-block">
                                                    ID: {cert.certificate_number}
                                                </div>
                                            </div>

                                            <div className="p-4 bg-gray-50/50 border-t border-gray-100 pl-8 flex justify-end">
                                                <button 
                                                    onClick={() => downloadCertificate(cert.id)}
                                                    disabled={downloadingId === cert.id}
                                                    className="w-full sm:w-auto bg-white hover:bg-orange-50 border border-[#FF6600] text-[#FF6600] font-bold rounded-xl px-4 py-2 text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-all duration-200"
                                                >
                                                    <Download className="w-4 h-4" />
                                                    <span>{downloadingId === cert.id ? 'Downloading...' : 'Download PDF'}</span>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
