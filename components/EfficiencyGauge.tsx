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
            <svg className="w-24 h-24 transform -rotate-90">
                {/* Background Circle */}
                <circle
                    cx="48"
                    cy="48"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-[#E5E7EB]"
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
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
                <span className="text-xl font-bold text-[#161616]">{value}%</span>
                <span className="text-[9px] font-bold text-[#6B7280] uppercase tracking-wider">Efficiency</span>
            </div>
        </div>
    );
};

export default EfficiencyGauge;
