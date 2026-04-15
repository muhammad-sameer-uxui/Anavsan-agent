import React from 'react';
import { motion } from 'framer-motion';

interface LogEntry {
    id: string;
    icon: string;
    text: string;
    timestamp: string;
}

const InvisibleWorkLog: React.FC = () => {
    const logs: LogEntry[] = [
        { id: '1', icon: '🤖', text: 'Auto-suspended DEV_WH at 02:15 AM (Saved 2.4 cr).', timestamp: '2h ago' },
        { id: '2', icon: '🔍', text: 'Analyzed 4.2M query signals for cost signatures.', timestamp: '3h ago' },
        { id: '3', icon: '✅', text: 'Verified $420 savings for TASK-Q-948.', timestamp: '5h ago' },
        { id: '4', icon: '🛡️', text: 'Enforced governance policy on FINTECH_PROD.', timestamp: '6h ago' },
        { id: '5', icon: '📊', text: 'Updated efficiency metrics for 8 accounts.', timestamp: '8h ago' },
    ];

    return (
        <div className="w-64 flex flex-col h-full border-l border-[#E5E7EB] bg-white p-4 overflow-hidden">
            <h3 className="text-[11px] font-bold text-[#6B7280] uppercase tracking-[0.1em] mb-4">Autonomous Activity</h3>
            <div className="flex-1 overflow-y-auto no-scrollbar space-y-4">
                {logs.map((log, index) => (
                    <motion.div 
                        key={log.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex gap-3"
                    >
                        <span className="text-lg flex-shrink-0">{log.icon}</span>
                        <div className="flex flex-col gap-0.5">
                            <p className="text-[12px] text-[#374151] leading-tight">{log.text}</p>
                            <span className="text-[10px] text-[#9CA3AF]">{log.timestamp}</span>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="mt-4 pt-4 border-t border-[#F3F4F6]">
                <div className="flex items-center justify-between text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                    <span>System Status</span>
                    <span className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-[#10B981] rounded-full animate-pulse"></span>
                        Live
                    </span>
                </div>
            </div>
        </div>
    );
};

export default InvisibleWorkLog;
