import React from 'react';
import { Check, CheckCircle2 } from 'lucide-react';

export const TaskChecklist = ({ tasks, completedMap, onToggle }) => {
    const totalTasks = tasks.length;
    const completedCount = Object.values(completedMap).filter(Boolean).length;
    const percentage = totalTasks > 0 ? Math.round((completedCount / totalTasks) * 100) : 0;

    return (
        <div className="space-y-6">
            {/* Section Heading & Progress Indicator */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-xl font-bold text-[#003087]">Course Curriculum</h3>
                <span className="text-sm font-bold text-gray-500 bg-gray-100 px-3 py-1 rounded-full self-start sm:self-auto">
                    {completedCount} / {totalTasks} completed
                </span>
            </div>

            {/* Progress Bar */}
            <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold text-[#6B7280]">
                    <span>Overall Progress</span>
                    <span className="text-[#FF6600]">{percentage}% Complete</span>
                </div>
                <div className="w-full bg-gray-200/75 rounded-full h-3 overflow-hidden">
                    <div 
                        className="bg-[#FF6600] h-3 rounded-full transition-all duration-300 ease-out"
                        style={{ width: `${percentage}%` }}
                    />
                </div>
            </div>

            {/* Checklist of Tasks */}
            <div className="space-y-3 pt-2">
                {tasks.map((taskText, idx) => {
                    const isChecked = !!completedMap[idx];
                    return (
                        <div
                            key={idx}
                            onClick={() => onToggle(idx)}
                            className={`flex items-center justify-between p-4 rounded-2xl border transition-all duration-200 cursor-pointer select-none group
                                ${isChecked 
                                    ? 'bg-[#10B981]/5 border-[#10B981]/25 hover:border-[#10B981]/40' 
                                    : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md'
                                }`}
                        >
                            <div className="flex items-center space-x-3.5 pr-4 flex-grow">
                                {/* Custom animated checkbox */}
                                <div className="flex-shrink-0">
                                    {isChecked ? (
                                        <div className="w-5.5 h-5.5 rounded-full bg-[#FF6600] flex items-center justify-center scale-100 transition-all duration-200">
                                            <Check className="w-3.5 h-3.5 text-white stroke-[3px]" />
                                        </div>
                                    ) : (
                                        <div className="w-5.5 h-5.5 rounded-full border-2 border-gray-300 bg-white group-hover:border-[#FF6600] transition-colors duration-200" />
                                    )}
                                </div>

                                {/* Task Text */}
                                <span className={`text-sm font-semibold transition-all duration-200 leading-relaxed
                                    ${isChecked 
                                        ? 'line-through text-gray-400 font-medium' 
                                        : 'text-[#1A1A2E]'
                                    }`}
                                >
                                    {taskText}
                                </span>
                            </div>

                            {/* Task number badge */}
                            <div className={`h-6 w-6 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0 transition-colors
                                ${isChecked 
                                    ? 'bg-[#10B981]/15 text-[#10B981]' 
                                    : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200/75 group-hover:text-gray-500'
                                }`}
                            >
                                {idx + 1}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default TaskChecklist;
