import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, User, CheckCircle2, ShieldCheck, UserPlus, ArrowRight } from 'lucide-react';

interface AgenticResponseProps {
    accountName: string;
    why: string;
    resource: string;
    ownerName: string;
    actionQuestion: string;
    policyType: string;
}

const AgenticResponse: React.FC<AgenticResponseProps> = ({
    accountName,
    why,
    resource,
    ownerName,
    actionQuestion,
    policyType
}) => {
    const [status, setStatus] = useState<'idle' | 'assigned' | 'drafted'>('idle');

    return (
        <div className="flex flex-col gap-4 font-sans text-[14px] leading-[1.6]">
            {/* SECTION 1: THE IDENTITY */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center text-[#6A38EB]">
                        <Lightbulb className="w-4 h-4" />
                    </div>
                    <span className="font-bold text-[#161616] text-[14px]">Mission: {policyType || 'Optimization'}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-bold text-[#6B7280] uppercase tracking-wider bg-[#F3F4F6] px-2 py-0.5 rounded">
                    <ShieldCheck className="w-3 h-3" />
                    Verified
                </div>
            </div>

            {/* SECTION 2: THE LOGIC (THE "WHY") */}
            <div className="text-[#374151] leading-relaxed">
                {why}
            </div>

            <div className="flex flex-wrap items-center gap-4 py-2 border-y border-[#F3F4F6]">
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-wider">Target</span>
                    <code className="text-[12px] font-mono text-[#6A38EB] font-bold">{resource}</code>
                </div>
                <div className="flex flex-col gap-0.5">
                    <span className="text-[10px] text-[#9CA3AF] font-bold uppercase tracking-wider">Lead</span>
                    <span className="text-[12px] font-bold text-[#161616]">{ownerName}</span>
                </div>
            </div>

            {/* SECTION 3: THE ACTIVE DECISION */}
            <div className="pt-2">
                <AnimatePresence mode="wait">
                    {status !== 'idle' ? (
                        <motion.div 
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2 px-4 py-3 bg-[#ECFDF5] border border-[#D1FAE5] rounded-xl text-[#065F46] font-bold text-[13px]"
                        >
                            <CheckCircle2 className="w-4 h-4" />
                            {status === 'assigned' ? `Task active. Assigned to ${ownerName}. ✨` : 'Policy active. Projected savings added to dashboard. ✨'}
                        </motion.div>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            <button 
                                onClick={() => setStatus('assigned')}
                                className="flex items-center gap-2 px-4 py-2 bg-[#6A38EB] hover:bg-[#5829D6] text-white rounded-lg font-bold text-[13px] transition-all active:scale-95 shadow-sm"
                            >
                                <UserPlus className="w-4 h-4" />
                                Assign to {ownerName}
                            </button>
                            <button 
                                onClick={() => setStatus('drafted')}
                                className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E5E7EB] text-[#374151] hover:bg-[#F9FAFB] rounded-lg font-bold text-[13px] transition-all active:scale-95"
                            >
                                <ShieldCheck className="w-4 h-4" />
                                Review & Deploy
                            </button>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default AgenticResponse;
