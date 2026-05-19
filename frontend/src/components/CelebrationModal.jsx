import React from 'react';
import { Award, Download, LayoutDashboard, Sparkles, X } from 'lucide-react';

const CelebrationModal = ({ isOpen, onClose, courseTitle, certificateId, certificateNumber, onDownload, navigateToDashboard }) => {
    if (!isOpen) return null;

    // 12 confetti pieces with random positions, delays, and background colors
    const confettiColors = ['bg-amber-400', 'bg-rose-500', 'bg-emerald-400', 'bg-blue-400', 'bg-pink-400', 'bg-purple-400'];
    const confettiPieces = Array.from({ length: 12 }).map((_, idx) => {
        const left = `${Math.floor(Math.random() * 90) + 5}%`;
        const delay = `${(idx * 0.25).toFixed(2)}s`;
        const duration = `${(Math.random() * 2 + 2).toFixed(2)}s`;
        const colorClass = confettiColors[idx % confettiColors.length];
        return { left, delay, duration, colorClass };
    });

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#001c51]/80 backdrop-blur-md transition-opacity" onClick={onClose} />

            {/* Confetti Container */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <style dangerouslySetInnerHTML={{__html: `
                    @keyframes fall {
                        0% { transform: translateY(-50px) rotate(0deg); opacity: 1; }
                        100% { transform: translateY(105vh) rotate(720deg); opacity: 0; }
                    }
                    .confetti-piece {
                        position: absolute;
                        top: -20px;
                        width: 12px;
                        height: 12px;
                        animation: fall 3s linear infinite;
                    }
                `}} />
                {confettiPieces.map((piece, i) => (
                    <div
                        key={i}
                        className={`confetti-piece rounded-sm ${piece.colorClass}`}
                        style={{
                            left: piece.left,
                            animationDelay: piece.delay,
                            animationDuration: piece.duration
                        }}
                    />
                ))}
            </div>

            {/* Modal Card */}
            <div className="relative bg-white rounded-3xl p-8 md:p-10 shadow-2xl max-w-md w-full text-center border border-gray-100 z-10 transform scale-100 transition-all duration-300 animate-fadeIn">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-50"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Main Content */}
                <div className="space-y-6 flex flex-col items-center">
                    {/* Floating gold medal seal */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-amber-400 rounded-full animate-ping opacity-20 scale-125" />
                        <div className="relative h-24 w-24 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-500 rounded-full shadow-lg flex items-center justify-center border-4 border-white">
                            <Award className="w-12 h-12 text-white" />
                        </div>
                        <div className="absolute -top-1 -right-1 bg-rose-500 text-white rounded-full p-1 shadow-md">
                            <Sparkles className="w-4 h-4 animate-pulse" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <h2 className="text-3xl font-extrabold text-[#003087]">Certificate Earned!</h2>
                        <p className="text-[#6B7280] font-semibold text-sm">
                            You have successfully completed all lessons and practical assessments for:
                        </p>
                    </div>

                    <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 w-full">
                        <h3 className="font-extrabold text-gray-800 text-lg">{courseTitle}</h3>
                        <p className="text-xs font-mono text-gray-500 mt-2">ID: {certificateNumber}</p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 w-full pt-4">
                        <button
                            onClick={() => onDownload(certificateId)}
                            className="flex-grow bg-[#FF6600] hover:bg-[#e05900] text-white font-bold rounded-xl px-5 py-3 text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-sm shadow-orange-500/10 cursor-pointer"
                        >
                            <Download className="w-4 h-4" />
                            <span>Download PDF</span>
                        </button>
                        <button
                            onClick={navigateToDashboard}
                            className="flex-grow bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 font-bold rounded-xl px-5 py-3 text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-sm cursor-pointer"
                        >
                            <LayoutDashboard className="w-4 h-4 text-[#003087]" />
                            <span>View Dashboard</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CelebrationModal;
