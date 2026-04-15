
import React, { useState } from 'react';
import { Recommendation } from '../types';
import { 
    TrendingUp, 
    Zap, 
    CheckCircle2, 
    Clock, 
    Database, 
    Activity, 
    ShieldCheck, 
    ArrowRight,
    AlertCircle,
    Code,
    Terminal,
    User,
    ChevronLeft,
    Sparkles,
    Info,
    Calendar,
    Hash
} from 'lucide-react';
import { motion } from 'framer-motion';
import ConfirmationModal from './ConfirmationModal';

interface RecommendationDetailViewProps {
    recommendation: Recommendation;
    onBack: () => void;
    onExecuteFix: (id: string) => void;
    onAssignTask: (recommendation: Recommendation) => void;
    breadcrumbItems?: any[];
}

export const SeverityBadge: React.FC<{ severity: string }> = ({ severity }) => {
    const getSeverityColor = (severity: string) => {
        switch (severity) {
            case 'High': return 'text-status-error bg-status-error/10 border-status-error/20';
            case 'Medium': return 'text-status-warning bg-status-warning/10 border-status-warning/20';
            case 'Low': return 'text-status-info bg-status-info/10 border-status-info/20';
            case 'Cost Saving': return 'text-status-success bg-status-success/10 border-status-success/20';
            default: return 'text-text-secondary bg-surface-nested border-border-light';
        }
    };

    return (
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getSeverityColor(severity)}`}>
            {severity}
        </span>
    );
};

const RecommendationDetailView: React.FC<RecommendationDetailViewProps> = ({ 
    recommendation, 
    onBack, 
    onExecuteFix,
    onAssignTask,
    breadcrumbItems
}) => {
    const [optimizationStrategy, setOptimizationStrategy] = useState<'BALANCED' | 'PERFORMANCE' | 'COST'>('BALANCED');
    const [workflowStatus, setWorkflowStatus] = useState(recommendation.status || 'New');
    const [showDetailedExplanation, setShowDetailedExplanation] = useState(false);
    const [showFixConfirmation, setShowFixConfirmation] = useState(false);

    const statuses = ['New', 'Read', 'In Progress', 'Resolved', 'Archived'];

    const handleFixNow = () => {
        setShowFixConfirmation(false);
        onExecuteFix(recommendation.id);
    };

    return (
        <div className="flex flex-col h-full bg-[#F3F2F8] overflow-y-auto no-scrollbar font-sans relative">
            {/* Header Section */}
            <div className="px-8 py-8 mb-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button 
                        onClick={onBack}
                        className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-all shadow-sm"
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-[#1E1E2D] tracking-tight">Recommendations</h1>
                        <p className="text-sm text-gray-500 font-medium">Ref: {recommendation.id}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => onAssignTask(recommendation)}
                        className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-gray-50 transition-all shadow-sm active:scale-95"
                    >
                        <User className="w-4 h-4" />
                        Assign Task
                    </button>
                    {workflowStatus === 'Resolved' ? (
                        <div className="flex items-center gap-2 bg-[#ECFDF5] text-[#059669] px-6 py-2.5 rounded-xl font-bold text-sm border border-[#10B981]/30 opacity-80 cursor-default">
                            <CheckCircle2 className="w-4 h-4" />
                            FIXED
                        </div>
                    ) : (
                        <button 
                            onClick={() => setShowFixConfirmation(true)}
                            className="flex items-center gap-2 bg-[#6A38EB] text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-[#5829D6] transition-all shadow-lg shadow-primary/20 active:scale-95"
                        >
                            <Zap className="w-4 h-4" />
                            Fix Now
                        </button>
                    )}
                </div>
            </div>

            <div className="px-8 pb-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content Column */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Workflow Status Card */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Workflow Status</p>
                        <div className="flex flex-wrap gap-2">
                            {statuses.map(status => (
                                <button
                                    key={status}
                                    onClick={() => setWorkflowStatus(status)}
                                    className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase border transition-all ${
                                        workflowStatus === status 
                                        ? (
                                            status === 'Resolved' ? 'bg-[#ECFDF5] text-[#059669] border-[#10B981]/50 shadow-sm' :
                                            status === 'In Progress' ? 'bg-[#FFFBEB] text-[#92400E] border-[#F59E0B]/50 shadow-sm' :
                                            status === 'Read' ? 'bg-[#EFF6FF] text-[#2563EB] border-[#3B82F6]/50 shadow-sm' :
                                            status === 'Archived' ? 'bg-[#F9FAFB] text-[#6B7280] border-[#D1D5DB]/50 shadow-sm' :
                                            'bg-[#EEF2FF] text-[#4F46E5] border-[#6366F1]/50 shadow-sm'
                                          )
                                        : 'bg-white text-gray-400 border-gray-200 hover:border-gray-300'
                                    }`}
                                >
                                    {status === 'Resolved' ? 'RESOLVED' : status}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Unified Analysis Card (Message, Suggestion, Explanation) */}
                    <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm space-y-6">
                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Message</p>
                            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-100">
                                <p className="text-sm font-bold text-[#1E1E2D] leading-relaxed">
                                    {recommendation.message}
                                </p>
                                <button 
                                    onClick={() => setShowDetailedExplanation(!showDetailedExplanation)}
                                    className="mt-3 text-[11px] font-bold text-[#6A38EB] hover:underline flex items-center gap-1"
                                >
                                    {showDetailedExplanation ? 'Show less' : 'More details'}
                                </button>
                            </div>
                        </div>

                        {showDetailedExplanation && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-100"
                            >
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Detailed Explanation</p>
                                <p className="text-sm text-gray-600 font-medium leading-relaxed">
                                    {recommendation.detailedExplanation || "Historical analysis over the last 14 days indicates that this resource is undersized for the current query volume. This results in significant queuing and degraded end-user experience during morning reporting windows."}
                                </p>
                            </motion.div>
                        )}

                        <div>
                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Suggestion</p>
                            <div className="p-4 bg-[#F9FAFB] rounded-xl border border-gray-100">
                                <p className="text-sm font-medium text-[#1E1E2D] leading-relaxed italic mb-4">
                                    "{recommendation.suggestion || "Apply the recommended configuration changes to optimize resource utilization."}"
                                </p>
                                {workflowStatus === 'Resolved' ? (
                                    <div className="inline-flex items-center gap-2 bg-[#ECFDF5] text-[#059669] px-4 py-2 rounded-lg font-bold text-xs border border-[#10B981]/30 opacity-80 cursor-default">
                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                        FIXED
                                    </div>
                                ) : (
                                    <button 
                                        onClick={() => setShowFixConfirmation(true)}
                                        className="flex items-center gap-2 bg-[#6A38EB] text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-[#5829D6] transition-all shadow-md active:scale-95"
                                    >
                                        <Zap className="w-3.5 h-3.5" />
                                        Fix Now
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Column */}
                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-sm h-fit">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8">Details</p>
                        
                        <div className="space-y-8">
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">Insight Type</p>
                                <p className="text-sm font-bold text-[#6A38EB]">{recommendation.insightType}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 flex items-center gap-1.5">
                                    <Database className="w-3 h-3" /> Warehouse
                                </p>
                                <p className="text-sm font-bold text-[#1E1E2D]">{recommendation.warehouseName || 'COMPUTE_WH'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 flex items-center gap-1.5">
                                    <User className="w-3 h-3" /> User
                                </p>
                                <p className="text-sm font-bold text-[#1E1E2D]">{recommendation.userName || 'Unknown'}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">Account</p>
                                <p className="text-sm font-bold text-[#1E1E2D]">{recommendation.accountName}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">Resource Type</p>
                                <p className="text-sm font-bold text-[#1E1E2D]">{recommendation.resourceType}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5 flex items-center gap-1.5">
                                    <Clock className="w-3 h-3" /> Detected At
                                </p>
                                <p className="text-sm font-bold text-[#1E1E2D]">
                                    {new Date(recommendation.timestamp).toLocaleString('en-US', { 
                                        month: 'short', 
                                        day: 'numeric', 
                                        year: 'numeric', 
                                        hour: 'numeric', 
                                        minute: '2-digit', 
                                        hour12: true 
                                    })}
                                </p>
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-gray-400 uppercase mb-1.5">Resource Identifier</p>
                                <p className="text-xs font-bold text-[#1E1E2D] font-mono">{recommendation.affectedResource}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <ConfirmationModal 
                isOpen={showFixConfirmation}
                onClose={() => setShowFixConfirmation(false)}
                onConfirm={handleFixNow}
                title="Execute Optimization"
                message={
                    <div className="space-y-4">
                        <p>Are you sure you want to execute this optimization in your Snowflake account?</p>
                        <div className="p-4 bg-[#F9F7FE] border border-[#E2DDEB] rounded-xl flex items-start gap-3">
                            <Sparkles className="w-5 h-5 text-[#6A38EB] shrink-0 mt-0.5" />
                            <p className="text-xs text-[#1E1E2D] leading-relaxed">
                                <span className="font-bold text-[#6A38EB]">Cortex AI Engine:</span> We are using Cortex AI to automatically generate and execute the necessary SQL for this fix. This process is safe and follows Snowflake best practices.
                            </p>
                        </div>
                    </div>
                }
                confirmText="Execute Fix"
                confirmVariant="primary"
            />
        </div>
    );
};

export default RecommendationDetailView;

