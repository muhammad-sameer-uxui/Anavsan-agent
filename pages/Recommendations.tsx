import React, { useState, useMemo, useEffect } from 'react';
import { Recommendation, Account, RecommendationStatus, User, QueryListItem, Warehouse } from '../types';
import { recommendationsData as initialData } from '../data/dummyData';
import { TrendingUp, Zap as LucideZap, CheckCircle2, UserPlus, Sparkles as LucideSparkles } from 'lucide-react';
import { 
    IconSearch, 
    IconInfo, 
    IconChevronLeft, 
    IconClose, 
    IconCheck, 
    IconDatabase, 
    IconZap, 
    IconSparkles, 
    IconShieldCheck,
    IconTerminal,
    IconActivity,
    IconArrowRight,
    IconLockClosed
} from '../constants';
import Pagination from '../components/Pagination';
import MultiSelectDropdown from '../components/MultiSelectDropdown';
import OptimizationWorkspace from '../components/OptimizationWorkspace';
import InfoTooltip from '../components/InfoTooltip';
import { motion, AnimatePresence } from 'framer-motion';

const KPILabel: React.FC<{ label: string; value: string; variant?: 'default' | 'savings'; icon?: React.ReactNode }> = ({ label, value, variant = 'default', icon }) => (
    <div className={`px-5 py-2.5 rounded-full border shadow-sm flex items-center gap-2 flex-shrink-0 transition-all ${
        variant === 'savings' 
        ? 'bg-white border-[#E5E7EB] hover:border-[#10B981]/30' 
        : 'bg-white border-border-light hover:border-primary/30'
    }`}>
        {icon && <div className={variant === 'savings' ? 'text-[#10B981]' : 'text-primary'}>{icon}</div>}
        <span className={`text-[13px] font-normal whitespace-nowrap ${
            variant === 'savings' ? 'text-[#6B7280]' : 'text-text-secondary'
        }`}>{label}:</span>
        <span className={`text-[14px] font-bold whitespace-nowrap ${
            variant === 'savings' ? 'text-[#10B981]' : 'text-text-strong'
        }`}>{value}</span>
    </div>
);

// --- CLOUD ICONS ---
const IconAWS = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M15.186 16.532c-1.242.828-3.042 1.242-4.554 1.242-2.139 0-3.864-.69-5.106-2.07-.345-.345-.069-.69.276-.483 1.518.897 3.381 1.38 5.106 1.38 1.311 0 2.829-.345 4.002-1.035.345-.207.621.138.276.441v-.001-.004zm1.518-1.035c-.138-.207-.483-.138-.414.138.069.483.138 1.035.138 1.587 0 .276.276.414.483.207.207-.207.69-.69.897-1.104.138-.207-.069-.483-.345-.414-.276.069-.621.138-.759.138v-.552zm.897 3.104c-.207.207-.483.069-.414-.138.138-.552.414-1.587.414-2.139 0-.276.276-.414.483-.207.207.207.69.69.897 1.104.138.207-.069.483-.345.414-.276.069-.621.138-.759.138-.276.828-.276.828-.276.828zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
    </svg>
);

const IconAzure = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M5.42 19.5h5.36l2.9-4.92-2.9-4.92H5.42l2.9 4.92-2.9 4.92zm13.16 0h-5.36l-2.9-4.92 2.9-4.92h5.36l-2.9 4.92 2.9 4.92zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
    </svg>
);

const IconGCP = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v2h-2zm0 4h2v6h-2z"/>
    </svg>
);

// --- MAIN PAGE COMPONENT ---

const Recommendations: React.FC<{ 
    accounts: Account[];
    currentUser: User | null;
    initialFilters?: { search?: string; account?: string; status?: string; selectedId?: string };
    onNavigateToQuery: (query: Partial<QueryListItem>) => void;
    onNavigateToWarehouse: (warehouse: Partial<Warehouse>) => void;
    onAssignTask?: (recommendation: Recommendation) => void;
    onOptimizeRecommendation?: (recommendation: Recommendation) => void;
    selectedRecommendation: Recommendation | null;
    onSelectRecommendation: (rec: Recommendation | null) => void;
    onPreviewQuery?: (query: Partial<QueryListItem>) => void;
    onBackToSource?: () => void;
    returnContext?: { account: Account; page: string; warehouse?: Warehouse | null } | null;
}> = ({ accounts, currentUser, initialFilters, onNavigateToQuery, onNavigateToWarehouse, onAssignTask, onOptimizeRecommendation, selectedRecommendation, onSelectRecommendation, onPreviewQuery, onBackToSource, returnContext }) => {
    const [data, setData] = useState<Recommendation[]>(initialData);
    const [search, setSearch] = useState('');
    const [isContextual, setIsContextual] = useState(false);
    const [resourceTypeFilter, setResourceTypeFilter] = useState<string[]>([]);
    const [statusFilter, setStatusFilter] = useState<string[]>([]);
    const [accountFilter, setAccountFilter] = useState<string[]>([]);
    const [insightTypeFilter, setInsightTypeFilter] = useState<string[]>([]);
    
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);
    
    const [sortConfig, setSortConfig] = useState<{ key: keyof Recommendation; direction: 'ascending' | 'descending' } | null>({ key: 'timestamp', direction: 'descending' });
    
    const [workspaceRec, setWorkspaceRec] = useState<Recommendation | null>(null);

    useEffect(() => {
        if (initialFilters) {
            if (initialFilters.search || initialFilters.account || initialFilters.status) {
                if (initialFilters.search) setSearch(initialFilters.search);
                if (initialFilters.account) setAccountFilter([initialFilters.account]);
                if (initialFilters.status) setStatusFilter([initialFilters.status]);
                
                setIsContextual(true);
                setCurrentPage(1); 
            }

            if (initialFilters.selectedId) {
                const rec = initialData.find(r => r.id === initialFilters.selectedId);
                if (rec) {
                    onSelectRecommendation(rec);
                }
            }
        }
    }, [initialFilters, onSelectRecommendation]);

    const handleClearContext = () => {
        setSearch('');
        setAccountFilter([]);
        setInsightTypeFilter([]);
        setResourceTypeFilter([]);
        setStatusFilter([]);
        setIsContextual(false);
        setCurrentPage(1);
    };

    const filteredAndSortedData = useMemo(() => {
        let filtered = data.filter(rec => {
            const searchLower = search.toLowerCase();
            
            if (isContextual && search) {
                const matchesResource = rec.affectedResource.toLowerCase().includes(searchLower);
                const matchesAccount = rec.accountName.toLowerCase().includes(searchLower);
                if (!matchesResource && !matchesAccount) return false;
            } else if (search && !(
                rec.affectedResource.toLowerCase().includes(searchLower) ||
                rec.message.toLowerCase().includes(searchLower) ||
                rec.insightType.toLowerCase().includes(searchLower) ||
                rec.resourceType.toLowerCase().includes(searchLower) ||
                rec.accountName.toLowerCase().includes(searchLower)
            )) return false;

            if (resourceTypeFilter.length > 0 && !resourceTypeFilter.includes(rec.resourceType)) return false;
            if (statusFilter.length > 0 && !statusFilter.includes(rec.status)) return false;
            if (accountFilter.length > 0 && !accountFilter.includes(rec.accountName)) return false;
            if (insightTypeFilter.length > 0 && !insightTypeFilter.includes(rec.insightType)) return false;

            return true;
        });

        if (sortConfig !== null) {
            filtered.sort((a, b) => {
                if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'ascending' ? -1 : 1;
                if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'ascending' ? 1 : -1;
                return 0;
            });
        }
        return filtered;
    }, [data, search, resourceTypeFilter, statusFilter, accountFilter, insightTypeFilter, sortConfig, isContextual]);

    const totalPages = Math.ceil(filteredAndSortedData.length / itemsPerPage);
    
    const paginatedData = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAndSortedData.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAndSortedData, currentPage, itemsPerPage]);

    const handleUpdateStatus = (id: string, status: RecommendationStatus) => {
        setData(prev => prev.map(rec => rec.id === id ? { ...rec, status } : rec));
        if (selectedRecommendation?.id === id) {
            onSelectRecommendation({ ...selectedRecommendation, status });
        }
    };

    const handleExecuteFix = (id: string) => {
        setData(prev => prev.map(rec => rec.id === id ? { ...rec, status: 'Resolved' } : rec));
        setWorkspaceRec(null);
    };

    const handleSearchChange = (val: string) => {
        setSearch(val);
        setCurrentPage(1);
    };

    const insightTypeOptions = useMemo(() => [...new Set(initialData.map(d => d.insightType))], []);

    const getCloudIcon = (accountName: string) => {
        if (accountName.includes('Finance')) return <IconAzure className="w-4 h-4 text-[#0089D6]" />;
        if (accountName.includes('Account B')) return <IconAWS className="w-4 h-4 text-[#FF9900]" />;
        return <IconGCP className="w-4 h-4 text-[#4285F4]" />;
    };

    return (
        <div className="flex flex-col h-full bg-[#F4F1F9] gap-6 p-8 pb-12 overflow-y-auto no-scrollbar font-sans">
            {workspaceRec && (
                <OptimizationWorkspace 
                    recommendation={workspaceRec}
                    onBack={() => setWorkspaceRec(null)}
                    onExecute={() => handleExecuteFix(workspaceRec.id)}
                />
            )}

            {/* TOP SUMMARY BAR */}
            <div className="flex flex-wrap items-center gap-3 overflow-x-auto no-scrollbar flex-shrink-0">
                <KPILabel 
                    label="Monthly savings potential" 
                    value="$14,580" 
                    variant="savings"
                    icon={<TrendingUp className="w-4 h-4" />}
                />
                <KPILabel 
                    label="Automated fixes ready" 
                    value="12" 
                    icon={<LucideZap className="w-4 h-4" />}
                />
                <KPILabel 
                    label="Realized ROI" 
                    value="4.2x" 
                    icon={<CheckCircle2 className="w-4 h-4" />}
                />
            </div>

            <div className="bg-white rounded-[12px] border border-border-light shadow-sm flex flex-col overflow-hidden">
                <div className="px-6 py-4 flex items-center justify-between border-b border-border-light bg-white sticky top-0 z-20">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <MultiSelectDropdown 
                                label="Account" 
                                options={accounts.map(a => a.name)} 
                                selectedOptions={accountFilter} 
                                onChange={setAccountFilter} 
                                selectionMode="single"
                                layout="inline"
                            />
                            <div className="w-px h-4 bg-border-light"></div>
                            <MultiSelectDropdown 
                                label="Resource" 
                                options={['Query', 'Warehouse', 'Storage', 'Database', 'User', 'Application', 'Account']} 
                                selectedOptions={resourceTypeFilter} 
                                onChange={setResourceTypeFilter} 
                                selectionMode="single"
                                layout="inline"
                            />
                            <div className="w-px h-4 bg-border-light"></div>
                            <MultiSelectDropdown 
                                label="Type" 
                                options={insightTypeOptions} 
                                selectedOptions={insightTypeFilter} 
                                onChange={setInsightTypeFilter} 
                                selectionMode="single"
                                layout="inline"
                            />
                        </div>
                    </div>
                    
                    <div className="relative">
                        <IconSearch className="h-4 w-4 text-text-muted absolute right-3 top-1/2 -translate-y-1/2" />
                        <input 
                            type="search" 
                            value={search} 
                            onChange={e => handleSearchChange(e.target.value)} 
                            placeholder="Search resources..." 
                            className="bg-transparent border-none text-sm font-medium focus:ring-0 outline-none pr-8 placeholder:text-text-muted w-64 text-right"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto overflow-y-auto max-h-[600px] no-scrollbar">
                    <table className="w-full text-left border-separate border-spacing-0">
                        <thead className="bg-[#F8F9FA] sticky top-0 z-10">
                            <tr>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light select-none hover:text-primary transition-colors">Account Name</th>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light select-none hover:text-primary transition-colors">Resource ID</th>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light select-none hover:text-primary transition-colors">Monthly Savings</th>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light select-none hover:text-primary transition-colors">Optimization Blueprint</th>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light select-none hover:text-primary transition-colors">Status</th>
                                <th className="px-6 py-4 text-[12px] font-semibold text-text-muted border-b border-border-light text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border-light">
                            {paginatedData.length > 0 ? paginatedData.map((rec) => (
                                <tr 
                                    key={rec.id} 
                                    onClick={() => onSelectRecommendation(rec)}
                                    className="hover:bg-surface-nested transition-all group cursor-pointer"
                                >
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <span className="text-sm font-bold text-text-strong">{rec.accountName}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-black text-text-muted uppercase tracking-tighter mb-0.5">{rec.resourceType}</span>
                                            <span className="text-sm font-mono text-text-strong font-bold">{rec.affectedResource}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <span className="text-sm font-black text-status-success">
                                            ${(rec.metrics?.estimatedSavings || (Math.random() * 1000 + 200)).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })} <span className="text-[10px] text-text-muted uppercase tracking-tighter">/mo</span>
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="max-w-md">
                                            <div className="flex items-center gap-1.5">
                                                <p className="text-sm font-bold text-text-strong leading-snug">{rec.insightType}</p>
                                                <InfoTooltip text={rec.suggestion || rec.message} position="bottom" />
                                            </div>
                                            <p className="text-xs text-text-secondary font-medium mt-1 line-clamp-1">{rec.suggestion || rec.message}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className={`inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase border ${
                                            rec.status === 'Resolved' ? 'bg-[#ECFDF5] text-[#059669] border-[#10B981]/30' :
                                            rec.status === 'In Progress' ? 'bg-[#FFFBEB] text-[#92400E] border-[#F59E0B]/30' :
                                            rec.status === 'Read' ? 'bg-[#EFF6FF] text-[#2563EB] border-[#3B82F6]/30' :
                                            rec.status === 'Archived' ? 'bg-[#F9FAFB] text-[#6B7280] border-[#D1D5DB]/30' :
                                            'bg-[#EEF2FF] text-[#4F46E5] border-[#6366F1]/30'
                                        }`}>
                                            {rec.status === 'Resolved' ? 'RESOLVED' : rec.status || 'New'}
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-right">
                                        <div className="flex items-center justify-end gap-3">
                                            <div className="relative group/assign">
                                                <button className="p-2 text-text-muted hover:text-primary hover:bg-primary/5 rounded-lg transition-all">
                                                    <UserPlus className="w-4 h-4" />
                                                </button>
                                                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-sidebar-topbar text-white text-[10px] font-bold rounded opacity-0 invisible group-hover/assign:opacity-100 group-hover/assign:visible transition-all whitespace-nowrap z-50">
                                                    Assign to team member
                                                </div>
                                            </div>
                                            {rec.status === 'Resolved' ? (
                                                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#ECFDF5] text-[#059669] text-xs font-bold uppercase tracking-wider border border-[#10B981]/30 opacity-80 cursor-default">
                                                    <IconCheck className="w-4 h-4" />
                                                    FIXED
                                                </div>
                                            ) : (
                                                <button 
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setWorkspaceRec(rec);
                                                    }}
                                                    className="inline-flex items-center gap-1.5 bg-[#6A38EB] text-white px-4 py-2 rounded-full hover:bg-[#5829D6] transition-all shadow-md active:scale-95 group/insight"
                                                >
                                                    <span className="text-[10px] font-bold uppercase tracking-wider">Fix Now</span>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="py-32 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-20 h-20 bg-surface-nested rounded-full flex items-center justify-center border border-border-light">
                                                <IconSearch className="w-10 h-10 text-text-muted" />
                                            </div>
                                            <div className="space-y-1">
                                                <h3 className="text-xl font-black text-text-strong">No optimizations found</h3>
                                                <p className="text-sm text-text-secondary font-medium">Try adjusting your filters to see more opportunities.</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="px-6 py-4 border-t border-border-light bg-white">
                    <Pagination 
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalItems={filteredAndSortedData.length}
                        itemsPerPage={itemsPerPage}
                        onPageChange={(page) => setCurrentPage(page)}
                        onItemsPerPageChange={(size) => {
                            setItemsPerPage(size);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>
        </div>
    );
};

export default Recommendations;