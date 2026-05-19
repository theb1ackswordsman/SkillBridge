import React, { useEffect, useState, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../AuthContext';
import { useToast } from '../ToastContext';
import { 
    MapPin, 
    Briefcase, 
    IndianRupee, 
    ArrowLeft, 
    Building2, 
    Calendar, 
    Check, 
    Loader2, 
    ChevronRight,
    Map
} from 'lucide-react';

const jobDescriptions = {
    'Junior Python Developer': "We are looking for a motivated Junior Python Developer to join our engineering team at TechIndia Pvt Ltd, Bangalore. You will help build and maintain scalable backend services, RESTful APIs, and data processing pipelines. This is a great opportunity to work with modern cloud infrastructure and grow your career in a fast-paced startup. You'll collaborate closely with senior engineers, participate in code reviews, and contribute to real products used by thousands of users across India.",
    'Social Media Manager': "GrowFast Agency is hiring a creative Social Media Manager to lead content strategy across our clients' digital platforms. You'll plan monthly content calendars, shoot and edit short-form videos, manage paid ad campaigns, and report weekly performance metrics. The role is fully remote with flexible hours — perfect for self-driven individuals who are passionate about storytelling and digital growth.",
    'CNC Machine Operator': "Bharat Industries is seeking a skilled CNC Machine Operator for our Pune manufacturing facility. You will operate CNC milling and turning centres to produce precision components as per engineering drawings. The role involves setting up machines, selecting correct tools and parameters, performing quality checks, and maintaining production logs. Prior experience with Fanuc or Siemens CNC controllers preferred.",
    'Field Agriculture Officer': "KisanTech is on a mission to modernize Indian agriculture. As a Field Agriculture Officer, you'll visit farmers across rural Nagpur district, assess crop conditions, recommend inputs, and conduct training sessions on modern farming techniques. You'll be the bridge between our technology platform and the farming community. A two-wheeler and willingness to travel extensively is required.",
    'Finance Associate': "MoneyWise India is looking for a detail-oriented Finance Associate to support our growing finance team in Mumbai. Responsibilities include daily bookkeeping, preparing monthly P&L reports, reconciling bank statements, and assisting with client account management. You'll use Tally, Excel, and our internal finance dashboard. CA Inter or B.Com graduates are preferred."
};

const jobResponsibilities = {
    'Junior Python Developer': [
        "Assist in building and maintaining RESTful APIs using Python and Django/Flask frameworks.",
        "Write clean, readable, testable, and efficient Python code.",
        "Collaborate with senior developers to design database schemas and write optimized SQL queries.",
        "Identify and fix bugs, performance bottlenecks, and security vulnerabilities.",
        "Participate actively in daily standups, sprint planning, and team code reviews."
    ],
    'Social Media Manager': [
        "Develop and implement comprehensive social media content calendars for client accounts.",
        "Shoot, edit, and publish high-quality short-form videos for Instagram Reels and YouTube Shorts.",
        "Write engaging copy, captions, and design basic graphics for LinkedIn, Facebook, and Twitter.",
        "Set up, monitor, and optimize paid social media acquisition campaigns to drive client growth.",
        "Monitor digital trends, platform algorithm changes, and prepare weekly performance reports."
    ],
    'CNC Machine Operator': [
        "Set up and operate CNC milling and turning centers safely according to manufacturing guidelines.",
        "Read and interpret complex engineering blueprints, technical drawings, and specifications.",
        "Select appropriate cutting tools, fixtures, speeds, feeds, and machining parameters.",
        "Perform routine dimension checks using precision micrometers, vernier calipers, and gauges.",
        "Maintain machine logs, report mechanical malfunctions, and adhere strictly to ISO quality standards."
    ],
    'Field Agriculture Officer': [
        "Travel across rural villages in Nagpur district to visit farmers and assess crop health.",
        "Provide scientific recommendations on crop inputs, fertilizers, soils, and sustainable pest control.",
        "Organize and conduct local farmer training workshops on modern, high-yield farming practices.",
        "Collect crop growth data and farmer feedback to improve KisanTech's platform features.",
        "Coordinate distribution of agricultural resources and monitor local crop conditions."
    ],
    'Finance Associate': [
        "Manage day-to-day bookkeeping, accounts receivable, accounts payable, and double-entry accounting.",
        "Assist in the preparation of monthly profit & loss (P&L) statements and balance sheets.",
        "Perform daily bank reconciliations and verify client payments against bank records.",
        "Maintain organized financial records and folders for quarterly auditing and tax preparation.",
        "Utilize Tally software and Microsoft Excel (vlookups, pivots) to analyze client transaction logs."
    ]
};

const jobQualifications = {
    'Junior Python Developer': [
        "Bachelor's degree in Computer Science, IT, or a related engineering field.",
        "Solid understanding of Python language basics, OOP concepts, and SQL/NoSQL databases.",
        "Familiarity with Git version control system and RESTful API standards."
    ],
    'Social Media Manager': [
        "Bachelor's degree in Marketing, Public Relations, Journalism, or equivalent experience.",
        "Proficiency with video editing tools (Premiere Pro, CapCut, or Canva) and design tools.",
        "Strong understanding of social media platform algorithms and trending digital content cycles."
    ],
    'CNC Machine Operator': [
        "Diploma or ITI certificate in Mechanical Engineering, Machinist trade, or equivalent.",
        "Proven ability to read and interpret technical drawings, tolerances, and blueprints.",
        "Practical experience operating machines with Fanuc or Siemens controller systems."
    ],
    'Field Agriculture Officer': [
        "B.Sc. degree in Agriculture, Agronomy, Horticulture, or related sciences.",
        "Sound understanding of local cash crops, crop cycles, soils, and pesticide applications.",
        "Excellent communication skills in Marathi/Hindi and possession of a valid two-wheeler license."
    ],
    'Finance Associate': [
        "CA Inter cleared or Bachelor of Commerce (B.Com) degree.",
        "Advanced proficiency in Microsoft Excel (lookup formulas, pivot charts, macros).",
        "Clear understanding of double-entry accounting practices and GST compliance."
    ]
};

const jobExperiences = {
    'Junior Python Developer': "0–2 years (Freshers welcome)",
    'Social Media Manager': "1–3 years",
    'CNC Machine Operator': "1–3 years",
    'Field Agriculture Officer': "0–2 years (Freshers welcome)",
    'Finance Associate': "1–3 years"
};

const companyDetails = {
    'TechIndia Pvt Ltd': "A Bangalore-based product startup building B2B SaaS tools for Indian SMEs. Founded in 2019, we've grown to a 60-person team with clients across 12 states. We believe in building in public, learning fast, and shipping faster.",
    'GrowFast Agency': "A remote-first digital marketing agency working with D2C brands across India and Southeast Asia. We've helped over 80 brands scale their social presence and paid acquisition channels since 2020.",
    'Bharat Industries': "A Pune-based precision manufacturing company supplying components to the automotive and aerospace sectors. ISO 9001 certified with 200+ employees across two plants.",
    'KisanTech': "A Nagpur-based agri-tech startup connecting farmers with inputs, advisory, and market access through a mobile platform. Backed by NABARD and operating in 5 districts of Maharashtra.",
    'MoneyWise India': "A Mumbai-based financial services firm offering wealth management, tax advisory, and bookkeeping services to individuals and small businesses across India."
};

const defaultResponsibilities = [
    "Collaborate with cross-functional teams to execute project objectives.",
    "Complete tasks and assignments within designated project deadlines.",
    "Participate in brainstorming sessions, project reviews, and daily meetings.",
    "Document processes, workflows, and meeting outcomes systematically.",
    "Maintain strict adherence to company security policies and quality standards."
];

const defaultQualifications = [
    "Bachelor's degree or equivalent technical certification in a relevant discipline.",
    "Strong interpersonal skills with a team-first collaborative attitude.",
    "Excellent problem-solving skills and proficiency with standard workspace tools."
];

const defaultExperience = "1–3 years";
const defaultCompanyBlurb = "A rapidly growing Indian firm dedicated to building high-quality solutions, nurturing local talent, and delivering industry-standard customer outcomes.";

const JobDetail = () => {
    const { id } = useParams();
    const { token } = useContext(AuthContext);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const [job, setJob] = useState(null);
    const [allJobs, setAllJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [applying, setApplying] = useState(false);
    const [activeTab, setActiveTab] = useState('overview'); // overview, requirements, company

    // Scroll to top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    useEffect(() => {
        const fetchJobData = async () => {
            try {
                setLoading(true);
                const [singleRes, allRes] = await Promise.all([
                    api.get(`/jobs/${id}`),
                    api.get('/jobs')
                ]);
                if (singleRes.data.success) {
                    setJob(singleRes.data.data);
                }
                if (allRes.data.success) {
                    setAllJobs(allRes.data.data);
                }
            } catch (error) {
                console.error(error);
                showToast('Failed to load job details.', 'error');
            } finally {
                setLoading(false);
            }
        };

        fetchJobData();
    }, [id]);

    const handleApply = async () => {
        if (!token) {
            showToast('Please login to apply for a job.', 'error');
            navigate('/login');
            return;
        }

        setApplying(true);
        try {
            const res = await api.post(`/apply/${job.id}`);
            if (res.data.success) {
                showToast('Applied successfully! You can track your status on the Dashboard.', 'success');
                setJob({ ...job, isApplied: true });
            }
        } catch (error) {
            if (error.response && error.response.status === 409) {
                showToast('You have already applied for this job.', 'error');
                setJob({ ...job, isApplied: true });
            } else {
                showToast('Failed to apply. Please try again.', 'error');
            }
        } finally {
            setApplying(false);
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

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[500px]">
                <Loader2 className="w-10 h-10 text-[#FF6600] animate-spin" />
                <span className="text-sm font-semibold text-gray-500 mt-2">Loading job opportunity...</span>
            </div>
        );
    }

    if (!job) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold text-gray-800">Job opening not found.</h2>
                <Link to="/jobs" className="mt-4 inline-block text-[#FF6600] hover:underline font-bold">
                    Back to all jobs
                </Link>
            </div>
        );
    }

    // Filter out current job for similar jobs
    const similarJobs = allJobs
        .filter(j => j.id !== job.id)
        .slice(0, 3);

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
            {/* Breadcrumb */}
            <div className="mb-6">
                <Link 
                    to="/jobs" 
                    className="inline-flex items-center space-x-1 text-sm font-bold text-[#FF6600] hover:underline"
                >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back to Jobs</span>
                </Link>
            </div>

            {/* TOP HEADER SECTION CARD */}
            <section className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 relative overflow-hidden">
                <div className="flex flex-col sm:flex-row items-start gap-5 flex-grow w-full">
                    {/* Company Large Avatar */}
                    <div className="h-18 w-18 rounded-full bg-[#003087] text-white flex items-center justify-center font-bold text-2xl border-4 border-slate-50 shadow-md flex-shrink-0">
                        {getCompanyInitials(job.company)}
                    </div>
                    
                    <div className="space-y-2.5 flex-grow">
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1A1A2E] leading-tight">{job.title}</h1>
                            <span className="text-base font-semibold text-[#FF6600] mt-1 block">{job.company}</span>
                        </div>
                        
                        {/* Meta Info Pills */}
                        <div className="flex flex-wrap gap-2 pt-1 font-semibold text-xs text-[#6B7280]">
                            <span className="flex items-center gap-1 bg-gray-50 border border-gray-200/50 px-2.5 py-1 rounded-lg">
                                <MapPin className="w-3.5 h-3.5 text-[#FF6600]" />
                                <span>{job.location}</span>
                            </span>
                            <span className={`px-2.5 py-1 rounded-lg border uppercase tracking-wider ${getTypeBadgeClass(job.type)}`}>
                                {job.type}
                            </span>
                            <span className="flex items-center gap-1 bg-gray-50 border border-gray-200/50 px-2.5 py-1 rounded-lg text-gray-700">
                                <IndianRupee className="w-3.5 h-3.5 text-emerald-500" />
                                <span className="font-bold">{job.salary_range}</span>
                            </span>
                        </div>

                        <div className="text-xs text-[#6B7280] font-semibold flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> Posted recently
                        </div>
                    </div>
                </div>

                {/* Apply Button */}
                <div className="w-full md:w-auto flex-shrink-0">
                    <button
                        onClick={handleApply}
                        disabled={job.isApplied || applying}
                        className={`w-full md:w-40 font-bold rounded-xl py-3.5 text-sm transition-all duration-200 hover:scale-105 active:scale-95 text-center shadow-md cursor-pointer
                            ${job.isApplied 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 cursor-not-allowed shadow-none' 
                                : 'bg-[#FF6600] hover:bg-[#e05900] text-white hover:shadow-lg hover:shadow-orange-500/10'
                            }`}
                    >
                        {job.isApplied ? 'Applied' : (applying ? 'Applying...' : 'Apply Now')}
                    </button>
                </div>
            </section>

            {/* TABBED INTERFACE CONTAINER */}
            <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-12">
                {/* Tabs bar */}
                <div className="flex border-b border-gray-100 bg-gray-50/50">
                    {['overview', 'requirements', 'company'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`flex-grow sm:flex-none sm:w-40 py-4 text-center font-bold text-sm transition-all duration-200 border-b-2 cursor-pointer capitalize
                                ${activeTab === tab 
                                    ? 'border-[#FF6600] text-[#003087]' 
                                    : 'border-transparent text-[#6B7280] hover:text-[#1A1A2E]'
                                }`}
                        >
                            {tab === 'company' ? 'About Company' : tab}
                        </button>
                    ))}
                </div>

                {/* Tab content panel */}
                <div className="p-6 md:p-8 transition-opacity duration-300 ease-in-out min-h-[250px]">
                    
                    {/* OVERVIEW TAB */}
                    {activeTab === 'overview' && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="space-y-3">
                                <h3 className="text-lg font-extrabold text-[#003087]">Job Description</h3>
                                <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                                    {jobDescriptions[job.title] || job.description}
                                </p>
                            </div>

                            <div className="border-t border-gray-50 pt-5 space-y-4">
                                <h3 className="text-lg font-extrabold text-[#003087]">Key Responsibilities</h3>
                                <ul className="space-y-3">
                                    {(jobResponsibilities[job.title] || defaultResponsibilities).map((resp, idx) => (
                                        <li key={idx} className="flex items-start text-sm text-[#6B7280] font-semibold leading-relaxed">
                                            <div className="h-5 w-5 rounded-full bg-orange-50 text-[#FF6600] flex items-center justify-center mr-3 flex-shrink-0 mt-0.5 border border-orange-100">
                                                <Check className="w-3.5 h-3.5 stroke-[3px]" />
                                            </div>
                                            <span>{resp}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    )}

                    {/* REQUIREMENTS TAB */}
                    {activeTab === 'requirements' && (
                        <div className="space-y-6 animate-fadeIn">
                            {/* Skills Required */}
                            <div className="space-y-3">
                                <h3 className="text-lg font-extrabold text-[#003087]">Skills Required</h3>
                                <div className="flex flex-wrap gap-2.5 pt-1">
                                    {job.skills_required.split(',').map((skill, index) => (
                                        <span 
                                            key={index} 
                                            className="border-2 border-[#FF6600]/30 text-[#FF6600] text-xs font-bold px-4 py-2 rounded-full bg-orange-50/20 hover:bg-orange-50/50 transition-colors"
                                        >
                                            {skill.trim()}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Qualifications */}
                            <div className="border-t border-gray-50 pt-5 space-y-3">
                                <h3 className="text-lg font-extrabold text-[#003087]">Qualifications</h3>
                                <ul className="space-y-2">
                                    {(jobQualifications[job.title] || defaultQualifications).map((qual, idx) => (
                                        <li key={idx} className="flex items-start text-sm text-[#6B7280] font-semibold leading-relaxed">
                                            <div className="h-2 w-2 rounded-full bg-[#FF6600] mr-3 mt-2 flex-shrink-0" />
                                            <span>{qual}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Experience */}
                            <div className="border-t border-gray-50 pt-5 space-y-2">
                                <h3 className="text-lg font-extrabold text-[#003087]">Experience Required</h3>
                                <p className="text-sm font-bold text-gray-700 bg-gray-50 border border-gray-100 px-4 py-2 rounded-xl inline-block">
                                    {jobExperiences[job.title] || defaultExperience}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* ABOUT COMPANY TAB */}
                    {activeTab === 'company' && (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="space-y-3">
                                <h3 className="text-lg font-extrabold text-[#003087]">{job.company}</h3>
                                <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
                                    {companyDetails[job.company] || defaultCompanyBlurb}
                                </p>
                            </div>

                            <div className="border-t border-gray-50 pt-5 space-y-2 text-sm text-[#6B7280] font-semibold">
                                <p className="flex items-center gap-1.5">
                                    <MapPin className="w-4 h-4 text-[#FF6600]" />
                                    <span>Headquarters: <strong className="text-gray-800">{job.location}</strong></span>
                                </p>
                                <p className="flex items-center gap-1.5">
                                    <Briefcase className="w-4 h-4 text-[#003087]" />
                                    <span>Workplace Type: <strong className="text-gray-800 capitalize">{job.type}</strong></span>
                                </p>
                                
                                <div className="pt-2">
                                    <a 
                                        href="#" 
                                        onClick={(e) => { e.preventDefault(); showToast('Map view demo placeholder.', 'success'); }}
                                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FF6600] hover:underline"
                                    >
                                        <Map className="w-3.5 h-3.5" />
                                        <span>View on Map</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* SIMILAR JOBS SECTION */}
            {similarJobs.length > 0 && (
                <section className="space-y-6">
                    <h2 className="text-xl font-extrabold text-[#003087]">More Opportunities</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {similarJobs.map(simJob => (
                            <div 
                                key={simJob.id}
                                className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-all flex justify-between items-center gap-4"
                            >
                                <div className="flex items-center gap-4 truncate">
                                    {/* Company Avatar */}
                                    <div className="h-12 w-12 rounded-full bg-[#003087] text-white flex items-center justify-center font-bold text-base flex-shrink-0 shadow-inner">
                                        {getCompanyInitials(simJob.company)}
                                    </div>
                                    
                                    <div className="truncate space-y-0.5">
                                        <h3 className="font-bold text-gray-800 truncate text-sm sm:text-base leading-snug">{simJob.title}</h3>
                                        <span className="text-xs text-gray-400 font-semibold block">{simJob.company}</span>
                                        <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider mt-1 ${getTypeBadgeClass(simJob.type)}`}>
                                            {simJob.type}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={() => navigate(`/jobs/${simJob.id}`)}
                                    className="bg-[#003087]/5 hover:bg-[#003087] hover:text-white border border-[#003087]/10 text-[#003087] font-bold rounded-xl px-4 py-2 text-xs flex items-center gap-1 transition-all flex-shrink-0 cursor-pointer"
                                >
                                    <span>View</span>
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default JobDetail;
