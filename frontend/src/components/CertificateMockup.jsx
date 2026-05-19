import React from 'react';
import { Award, ShieldCheck, Flame, Star, Sparkles } from 'lucide-react';

export const CertificateMockup = () => {
    return (
        <div className="relative group select-none">
            {/* Ambient glow effects behind the card */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-[#FF6600] to-[#003087] rounded-3xl blur-xl opacity-25 group-hover:opacity-40 transition duration-1000" />
            
            {/* The Certificate Container */}
            <div className="relative w-full max-w-lg aspect-[1.414/1] bg-white text-slate-800 rounded-2xl p-6 md:p-8 shadow-2xl border-8 border-double border-[#003087]/20 flex flex-col justify-between overflow-hidden">
                
                {/* Background decorative watermark */}
                <div className="absolute -bottom-10 -right-10 text-gray-50 opacity-[0.03] rotate-12 pointer-events-none select-none">
                    <Flame className="w-96 h-96" />
                </div>
                
                {/* Corner designs */}
                <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#FF6600]/40" />
                <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#FF6600]/40" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#FF6600]/40" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#FF6600]/40" />

                {/* Header */}
                <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-1.5">
                        <Flame className="w-5 h-5 text-[#FF6600]" fill="currentColor" />
                        <span className="font-bold text-xs tracking-wider text-[#003087] uppercase">SkillBridge India</span>
                    </div>
                    <div className="flex items-center space-x-1 text-[#FF6600]">
                        <Sparkles className="w-4 h-4 animate-pulse" />
                        <span className="text-[10px] font-bold uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-full border border-orange-100">Verified</span>
                    </div>
                </div>

                {/* Main Content */}
                <div className="text-center my-auto space-y-4">
                    <div className="space-y-1">
                        <h4 className="text-[10px] font-bold tracking-widest text-[#6B7280] uppercase">Skill Development Initiative</h4>
                        <h2 className="font-serif text-2xl md:text-3xl font-extrabold text-[#003087]">Certificate of Completion</h2>
                    </div>
                    
                    <div className="h-0.5 bg-gradient-to-r from-transparent via-[#FF6600]/30 to-transparent w-3/4 mx-auto" />

                    <div className="space-y-1">
                        <p className="text-xs text-[#6B7280] italic">This is proudly presented to</p>
                        <p className="font-serif text-lg md:text-xl font-bold text-gray-900 border-b border-gray-100 pb-1 w-2/3 mx-auto">
                            Aarav Sharma
                        </p>
                    </div>

                    <p className="text-[10px] md:text-xs text-[#6B7280] leading-relaxed max-w-sm mx-auto">
                        for successfully completing all curriculum requirements and practical assessments for the skill certification program.
                    </p>
                </div>

                {/* Footer of Certificate */}
                <div className="flex justify-between items-end pt-4 border-t border-gray-100">
                    <div className="text-left space-y-1">
                        <div className="font-mono text-[9px] text-[#6B7280]">ID: SB-9883-X10</div>
                        <div className="text-[10px] font-semibold text-gray-800">Date: {new Date().toLocaleDateString('en-IN', {month: 'long', year: 'numeric'})}</div>
                    </div>

                    {/* Gold Medal Seal */}
                    <div className="relative flex items-center justify-center -translate-y-2">
                        <div className="absolute w-12 h-12 bg-amber-400 rounded-full animate-ping opacity-10" />
                        <div className="absolute w-12 h-12 bg-gradient-to-br from-amber-300 to-amber-500 rounded-full shadow-md flex items-center justify-center border-2 border-white">
                            <Award className="w-6 h-6 text-white" />
                        </div>
                        {/* Ribbons */}
                        <div className="absolute top-10 left-3 w-3 h-6 bg-[#FF6600] rounded-b-sm transform -rotate-12 shadow-sm" />
                        <div className="absolute top-10 right-3 w-3 h-6 bg-[#003087] rounded-b-sm transform rotate-12 shadow-sm" />
                    </div>

                    <div className="text-right space-y-1">
                        <div className="font-serif text-xs italic text-gray-800">SkillBridge India</div>
                        <div className="text-[9px] font-bold text-[#6B7280] uppercase tracking-wider">Authorized Signatory</div>
                    </div>
                </div>

                {/* Floating gold stars in background */}
                <Star className="absolute top-12 left-10 w-4 h-4 text-amber-400/20 fill-amber-400/20" />
                <Star className="absolute bottom-16 right-12 w-3.5 h-3.5 text-amber-400/30 fill-amber-400/30" />
                <Star className="absolute top-24 right-16 w-3 h-3 text-amber-400/25 fill-amber-400/25" />
            </div>
        </div>
    );
};
