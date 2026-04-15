import React from 'react';
import { motion } from 'framer-motion';

interface EfficiencyGaugeProps {
    value: number; // 0 to 100
    className?: string;
}

const EfficiencyGauge: React.FC<EfficiencyGaugeProps> = ({ value, className }) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className={`relative flex flex-col items-center justify-center ${className}`}>
            <svg 
                viewBox="0 0 96 96" 
                className="w-24 h-24"
            >
                <g className="transform -rotate-90 origin-center">
                    {/* Background Circle */}
                    <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-[#F3F4F6]"
                    />
                    {/* Progress Circle */}
                    <motion.circle
                        cx="48"
                        cy="48"
                        r={radius}
                        stroke="#6A38EB"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset: offset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                    />
                </g>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-1 pointer-events-none">
                <span className="text-xl font-black text-[#161616] leading-none">{value}%</span>
                <span className="text-[9px] font-black text-[#9CA3AF] uppercase tracking-widest mt-1">Efficiency</span>
            </div>
        </div>
    );
};

export default EfficiencyGauge;
