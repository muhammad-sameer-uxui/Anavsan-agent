import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, ShieldCheck, User, Zap } from 'lucide-react';

interface Directive {
    id: string;
    type: 'Governance' | 'Automation' | 'Delegation';
    title: string;
    text: string;
    actionLabel: string;
}

const AICommandCenter: React.FC = () => {
    const [directives, setDirectives] = useState<Directive[]>([
        {
            id: '1',
            type: 'Governance',
            title: 'Global Budget Drafted',
            text: 'I\'ve drafted a $5,000 monthly budget based on your history.',
            actionLabel: 'Confirm & Activate'
        },
        {
            id: '2',
            type: 'Automation',
            title: 'Auto-Scaling Policy',
            text: 'New policy for FINANCE_WH to reduce idle waste by 40%.',
            actionLabel: 'Review & Deploy'
        },
        {
            id: '3',
            type: 'Delegation',
            title: 'High-Impact Refactor',
            text: 'Detected technical debt in ETL workload. Suggesting Alex Rivera for fix.',
            actionLabel: 'Assign to Alex'
        }
    ]);

    const handleAction = (id: string) => {
        setDirectives(prev => prev.filter(d => d.id !== id));
    };

    const isOptimized = directives.length === 0;

    return (
        <div className="w-full mb-6">
            <AnimatePresence mode="wait">
                {!isOptimized ? (
                    <motion.div
                        key="active-directives"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="space-y-4"
                    >
                        <div className="flex items-center gap-2 px-1">
                            <h2 className="text-[14px] font-black text-[#161616] uppercase tracking-widest flex items-center gap-2">
                                AI DIRECTIVES
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <AnimatePresence>
                                {directives.map((directive) => (
                                    <motion.div
                                        key={directive.id}
                                        layout
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -100, transition: { duration: 0.3 } }}
                                        className="bg-white p-5 rounded-[12px] border border-[#E5E7EB] shadow-sm hover:shadow-md transition-shadow flex flex-col h-full relative group"
                                    >
                                        <div className="flex justify-between items-start mb-3">
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-black text-[#9A9AB2] uppercase tracking-widest">
                                                    {directive.type}
                                                </span>
                                            </div>
                                            <div className="bg-[#FFFBEB] text-[#F59E0B] text-[9px] font-black px-2 py-0.5 rounded-full border border-[#FEF3C7] uppercase tracking-widest">
                                                High Impact
                                            </div>
                                        </div>

                                        <h3 className="text-[14px] font-bold text-[#161616] mb-2 leading-tight">
                                            {directive.title}
                                        </h3>
                                        <p className="text-[13px] text-[#5A5A72] leading-relaxed mb-6 flex-grow font-medium">
                                            {directive.text}
                                        </p>

                                        <button
                                            onClick={() => handleAction(directive.id)}
                                            className="w-full bg-[#6A38EB] hover:bg-[#5829D6] text-white py-2.5 rounded-lg text-[13px] font-bold transition-all active:scale-[0.98] flex items-center justify-center gap-2 group/btn"
                                            title={directive.type === 'Delegation' ? "AI selected Alex as the primary owner of this workload." : undefined}
                                        >
                                            {directive.actionLabel}
                                            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                                        </button>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="fully-optimized"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white border border-[#E5E7EB] rounded-[12px] p-6 shadow-sm relative overflow-hidden group"
                    >
                        <div className="absolute top-3 right-3 flex items-center gap-2">
                            <div className="flex items-center gap-1.5 px-2 py-1 bg-[#ECFDF5] border border-[#D1FAE5] rounded-full">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></div>
                                <span className="text-[9px] font-black text-[#10B981] uppercase tracking-widest">Active Monitoring</span>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-[#ECFDF5] rounded-2xl flex items-center justify-center border border-[#D1FAE5] shrink-0">
                                <CheckCircle2 className="w-8 h-8 text-[#10B981]" />
                            </div>
                            
                            <div className="flex-grow">
                                <h3 className="text-[16px] font-black text-[#161616] mb-1">
                                    Environment fully optimized
                                </h3>
                                <p className="text-[13px] text-[#5A5A72] font-medium max-w-2xl leading-relaxed">
                                    I've analyzed your 8 accounts. No new waste or bottlenecks detected. Your active guardrails are maintaining peak efficiency.
                                </p>
                                <div className="flex items-center gap-4 mt-3">
                                    <span className="text-[10px] font-bold text-[#9A9AB2] uppercase tracking-widest">
                                        Last full audit: 12 mins ago
                                    </span>
                                    <button className="text-[11px] font-black text-[#6A38EB] hover:underline flex items-center gap-1">
                                        View last scan report <ArrowRight className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Subtle background decoration */}
                        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-[#ECFDF5]/30 rounded-full blur-3xl pointer-events-none"></div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AICommandCenter;
