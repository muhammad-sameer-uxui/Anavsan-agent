
import React, { useState } from 'react';
import { 
    MessageSquare, 
    Mail, 
    MessageCircle, 
    Github, 
    Database, 
    Cpu, 
    CheckCircle2, 
    ExternalLink,
    Zap
} from 'lucide-react';
import SidePanel from '../../components/SidePanel';
import ConfigureGitHubPanel from '../../components/ConfigureGitHubPanel';

interface IntegrationCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    isActive?: boolean;
    onConnect?: () => void;
    statusText?: string;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ 
    title, 
    description, 
    icon, 
    isActive = false, 
    onConnect,
    statusText
}) => (
    <div className="bg-white border border-[#E5E7EB] rounded-2xl p-6 flex flex-col h-full transition-all hover:shadow-md">
        <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-[#F9FAFB] rounded-xl text-[#374151]">
                {icon}
            </div>
            {isActive && (
                <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#ECFDF5] text-[#059669] rounded-full text-[10px] font-bold uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {statusText || 'Active'}
                </div>
            )}
        </div>
        <h3 className="text-base font-bold text-[#161616] mb-1">{title}</h3>
        <p className="text-sm text-[#6B7280] leading-relaxed mb-6 flex-grow">
            {description}
        </p>
        <button 
            onClick={onConnect}
            disabled={isActive}
            className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all ${
                isActive 
                ? 'bg-[#F3F4F6] text-[#9CA3AF] cursor-not-allowed' 
                : 'bg-[#6A38EB] text-white hover:bg-[#582dc4] shadow-sm shadow-[#6A38EB]/20'
            }`}
        >
            {isActive ? 'Connected' : 'Connect'}
        </button>
    </div>
);

interface IntegrationsPageProps {
    onDisconnect: (onConfirm: () => void) => void;
}

const IntegrationsPage: React.FC<IntegrationsPageProps> = ({ onDisconnect }) => {
    const [githubState, setGithubState] = useState<{ isConnected: boolean; repoFullName: string | null; filePath: string | null }>({
        isConnected: false,
        repoFullName: null,
        filePath: null,
    });
    const [isPanelOpen, setIsPanelOpen] = useState(false);
    const [aiAutoConfig, setAiAutoConfig] = useState(true);

    const handleSaveConnection = (repoFullName: string, filePath: string | null) => {
        setGithubState({ isConnected: true, repoFullName, filePath });
        setIsPanelOpen(false);
    };

    const handleDisconnect = () => {
        onDisconnect(() => {
            setGithubState({ isConnected: false, repoFullName: null, filePath: null });
        });
    };

    return (
        <div className="max-w-6xl mx-auto p-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-3xl font-bold text-[#161616] tracking-tight mb-2">Integrations</h1>
                <p className="text-base text-[#6B7280] max-w-2xl">
                    Connect Anavsan to your messaging apps and developer tools to close the accountability loop.
                </p>
            </div>

            {/* Agentic Feature Banner */}
            <div className="mb-12 p-6 bg-[#F9F7FF] border border-[#E9E4FF] rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                    <div className="p-2.5 bg-[#6A38EB]/10 rounded-xl text-[#6A38EB]">
                        <Zap className="w-6 h-6" />
                    </div>
                    <div>
                        <h4 className="font-bold text-[#161616]">AI Auto-Configuration</h4>
                        <p className="text-sm text-[#6B7280]">Let Anavsan automatically select the best notification channel based on alert severity.</p>
                    </div>
                </div>
                <button 
                    onClick={() => setAiAutoConfig(!aiAutoConfig)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${aiAutoConfig ? 'bg-[#6A38EB]' : 'bg-[#E5E7EB]'}`}
                >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${aiAutoConfig ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
            </div>

            <div className="space-y-12">
                {/* Group 1: Communication */}
                <section>
                    <h2 className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.2em] mb-6">Communication Tools</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <IntegrationCard 
                            title="Slack"
                            description="Push real-time cost anomalies and optimization blueprints directly to your team channels."
                            icon={<MessageSquare className="w-6 h-6" />}
                        />
                        <IntegrationCard 
                            title="Email"
                            description="Receive daily executive summaries and weekly QBR reports in your inbox."
                            icon={<Mail className="w-6 h-6" />}
                        />
                        <IntegrationCard 
                            title="WhatsApp"
                            description="Receive critical budget breach alerts and urgent AI directives via mobile."
                            icon={<MessageCircle className="w-6 h-6" />}
                        />
                    </div>
                </section>

                {/* Group 2: Developer Tools */}
                <section>
                    <h2 className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.2em] mb-6">Developer Tools</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <IntegrationCard 
                            title="MCP (Model Context Protocol)"
                            description="The context bridge for Claude Code and VS Code. Injects organizational fix patterns into your IDE."
                            icon={<Cpu className="w-6 h-6" />}
                        />
                        <IntegrationCard 
                            title="GitHub"
                            description="Sync queries, automate workflows, and enhance collaboration via pull requests."
                            icon={<Github className="w-6 h-6" />}
                            isActive={githubState.isConnected}
                            onConnect={() => setIsPanelOpen(true)}
                            statusText={githubState.repoFullName || 'Connected'}
                        />
                    </div>
                </section>

                {/* Group 3: Data Platforms */}
                <section>
                    <h2 className="text-[11px] font-bold text-[#9CA3AF] uppercase tracking-[0.2em] mb-6">Data Platforms</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <IntegrationCard 
                            title="Snowflake"
                            description="The core data platform. Anavsan monitors metadata and optimizes compute in real-time."
                            icon={<Database className="w-6 h-6" />}
                            isActive={true}
                            statusText="Active"
                        />
                    </div>
                </section>
            </div>

            <SidePanel
                isOpen={isPanelOpen}
                onClose={() => setIsPanelOpen(false)}
                title="Configure GitHub Integration"
            >
                <ConfigureGitHubPanel
                    onCancel={() => setIsPanelOpen(false)}
                    onSave={handleSaveConnection}
                    connectedRepo={githubState.repoFullName}
                    connectedFilePath={githubState.filePath}
                />
            </SidePanel>
        </div>
    );
};

export default IntegrationsPage;
