
import React, { useState, useEffect, useRef, FormEvent, useMemo } from 'react';
// Correct import as per guidelines
import { GoogleGenAI, Chat, Content } from '@google/genai';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import DecisionSupportFlow from '../components/DecisionSupportFlow';
import IntelligenceDecisionCard from '../components/IntelligenceDecisionCard';
import GovernanceOptimizationFlow from '../components/GovernanceOptimizationFlow';
import AgenticResponse from '../components/AgenticResponse';
import EfficiencyGauge from '../components/EfficiencyGauge';
import InvisibleWorkLog from '../components/InvisibleWorkLog';
import { IconShare, IconDotsVertical, IconChevronDown, IconArrowUp, IconEdit, IconClipboardCopy, IconCheck, IconAIAgent, IconSearch, IconFlag, IconMessageSquare, IconSparkles, IconExternalLink, IconPin, IconArrowRight } from '../constants';

// --- TYPES ---
interface Message {
    role: 'user' | 'model';
    text: string;
    timestamp: string;
}

interface ChatSession {
    id: string;
    title: string;
    messages: Message[];
}

// --- ICONS ---
const AnavsanLogo: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="48" height="52" viewBox="0 0 48 52" fill="none">
        <path d="M26.0245 1.10411C26.5035 0.944589 27.0263 0.947640 27.4289 1.26015C27.8353 1.57579 27.8353 1.57579 27.4289 1.26015C26.0245 1.10411ZM23.0063 10.1675C18.5457 17.0145 14.8187 24.1166 11.563 31.4691C13.3624 30.4149 15.3197 29.6376 17.3675 29.1699L18.3344 28.9598C20.4134 28.5266 22.5251 28.2002 24.6202 27.8323C23.4817 22.1099 22.7559 16.2408 23.0063 10.1675Z" fill="url(#paint0_linear_splash)" stroke="url(#paint1_linear_splash)" strokeWidth="0.75"/>
        <defs>
            <linearGradient id="paint0_linear_splash" x1="23.9999" y1="1.54252" x2="23.9999" y2="50.4578" gradientUnits="userSpaceOnUse"><stop stopColor="#6932D5"/><stop offset="1" stopColor="#7163C6"/></linearGradient>
            <linearGradient id="paint1_linear_splash" x1="24" y1="1" x2="24" y2="51" gradientUnits="userSpaceOnUse"><stop stopColor="#6932D5"/><stop offset="1" stopColor="#7163C6"/></linearGradient>
        </defs>
    </svg>
);

const IconThumbUp: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.633 10.5c.806 0 1.533-.422 2.031-1.08a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M6.633 10.5l-1.822 1.822a2.25 2.25 0 00-3.183 3.183l1.414 1.414a2.25 2.25 0 003.183-3.183L6.633 10.5z" />
    </svg>
);

const IconThumbDown: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.862 10.5a9.041 9.041 0 012.861-2.4c.723-.384 1.35-.956 1.653-1.715a4.498 4.498 0 00.322-1.672V3a.75.75 0 01.75-.75A2.25 2.25 0 0116.5 4.5c0 1.152-.26 2.243-.723 3.218-.266.558.107 1.282.725 1.282h3.126c1.026 0 1.945.694 2.054 1.715.045.422.068.85.068 1.285a11.95 11.95 0 01-2.649 7.521c-.388.482-.987.729-1.605.729H13.48c-.483 0-.964-.078-1.423-.23l-3.114-1.04a4.501 4.501 0 00-1.423-.23H5.904M14.25 9l-1.822 1.822a2.25 2.25 0 000 3.183l1.414 1.414a2.25 2.25 0 003.183 0l1.822-1.222a2.25 2.25 0 000-3.183l-1.414-1.414a2.25 2.25 0 00-3.183 0z" />
    </svg>
);


// --- CHAT HISTORY SIDEBAR ---
const ChatHistorySidebar: React.FC<{
    chats: ChatSession[];
    activeChatId: string | null;
    onSelectChat: (id: string) => void;
    onNewChat: () => void;
}> = ({ chats, activeChatId, onSelectChat, onNewChat }) => {
    return (
        <aside className="w-64 bg-surface text-text-primary p-2 flex flex-col flex-shrink-0 border-r border-border-color">
            <div className="flex items-center justify-between p-2">
                <h3 className="text-base font-semibold text-text-strong">Chats</h3>
                <button onClick={onNewChat} className="p-2 rounded-lg hover:bg-surface-hover" aria-label="New Chat">
                    <IconEdit className="w-5 h-5" />
                </button>
            </div>
            <div className="relative mt-2">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <IconSearch className="h-4 w-4 text-text-muted" />
                </div>
                <input
                    type="search"
                    placeholder="Search chats..."
                    className="w-full pl-9 pr-3 py-2 bg-surface-nested border border-border-color rounded-lg text-sm focus:ring-1 focus:ring-primary"
                />
            </div>
            <nav className="mt-4 overflow-y-auto flex-1">
                <ul className="space-y-1">
                    {chats.map(chat => (
                        <li key={chat.id}>
                            <button
                                onClick={() => onSelectChat(chat.id)}
                                className={`w-full text-left px-3 py-2 text-sm rounded-lg truncate transition-colors ${
                                    chat.id === activeChatId ? 'bg-surface-hover text-text-strong font-semibold' : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary'
                                }`}
                            >
                                {chat.title}
                            </button>
                        </li>
                    ))}
                </ul>
            </nav>
        </aside>
    );
};

// --- RICH MESSAGE COMPONENTS ---
const CodeBlock: React.FC<{ language: string; code: string }> = ({ language, code }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
    };
    
    const highlightedCode = useMemo(() => {
        const keywords = ['SELECT', 'FROM', 'WHERE', 'JOIN', 'GROUP BY', 'ORDER BY', 'LIMIT', 'AS', 'ON', 'WITH', 'INSERT', 'INTO', 'VALUES', 'CREATE', 'TABLE', 'WAREHOUSE', 'ALTER', 'DROP', 'UPDATE', 'DELETE'];
        const pattern = new RegExp(`\\b(${keywords.join('|')})\\b`, 'gi');
        return code.replace(pattern, '<span class="text-[#A78BFA] font-bold">$1</span>');
    }, [code]);

    return (
        <div className="bg-[#1E1E1E] rounded-xl my-4 overflow-hidden border border-white/10 shadow-lg">
            <div className="flex justify-between items-center px-4 py-2 bg-white/5 border-b border-white/10">
                <span className="text-xs font-mono font-medium text-white/50 uppercase tracking-wider">{language || 'sql'}</span>
                <div className="flex items-center gap-3">
                    <button onClick={handleCopy} className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors">
                        {isCopied ? <IconCheck className="w-3.5 h-3.5 text-status-success"/> : <IconClipboardCopy className="w-3.5 h-3.5" />}
                        {isCopied ? 'Copied' : 'Copy'}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-white/70 hover:text-white transition-colors">
                        <IconExternalLink className="w-3.5 h-3.5" />
                        Open in Snowflake
                    </button>
                </div>
            </div>
            <pre className="p-5 text-sm font-mono text-[#D4D4D4] overflow-x-auto leading-relaxed">
                <code dangerouslySetInnerHTML={{ __html: highlightedCode }} />
            </pre>
        </div>
    );
};

const FormattedContent: React.FC<{ text: string, onPromptClick: (prompt: string) => void }> = ({ text, onPromptClick }) => {
    const parts = text.split(/(\`\`\`[\s\S]*?\`\`\`|\[.*?\])/g).filter(Boolean);

    const applySentenceCase = (str: string) => {
        return str.replace(/(^\w|\.\s+\w)/g, letter => letter.toUpperCase());
    };

    return (
        <div className="prose prose-sm max-w-none text-text-primary prose-p:my-3 prose-ul:my-3 prose-ol:my-3 prose-p:whitespace-pre-wrap leading-relaxed">
            {parts.map((part, index) => {
                const codeBlockMatch = part.match(/\`\`\`(\w+)?\n([\s\S]*?)\`\`\`/);
                if (codeBlockMatch) {
                    const language = codeBlockMatch[1] || '';
                    const code = codeBlockMatch[2] || '';
                    
                    if(language === 'chart') {
                        try {
                            const chartData = JSON.parse(code);
                            if(chartData.type === 'bar') {
                                return (
                                    <div key={index} className="my-6 p-5 bg-white rounded-2xl border border-[#E5E7EB] shadow-sm">
                                        <div className="flex justify-between items-center mb-6">
                                            <div className="space-y-0.5">
                                                <h4 className="text-[13px] font-bold text-[#161616]">Warehouse Consumption</h4>
                                                <p className="text-[11px] text-[#6B7280]">Daily credit usage by workload type</p>
                                            </div>
                                            <button className="flex items-center gap-1.5 text-[11px] text-[#6A38EB] hover:underline font-bold uppercase tracking-wider">
                                                <IconPin className="w-3.5 h-3.5" />
                                                Pin
                                            </button>
                                        </div>
                                        <div style={{height: 180}}>
                                            <ResponsiveContainer width="100%" height="100%">
                                                <BarChart data={chartData.data}>
                                                    <XAxis dataKey="name" fontSize={10} stroke="#9CA3AF" axisLine={false} tickLine={false} />
                                                    <YAxis fontSize={10} stroke="#9CA3AF" axisLine={false} tickLine={false} />
                                                    <Tooltip 
                                                        contentStyle={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', border: 'none' }}
                                                        itemStyle={{ fontSize: '11px', fontWeight: 'bold' }}
                                                        cursor={{ fill: '#F9F8FF' }}
                                                    />
                                                    <Bar dataKey="value" fill="#6A38EB" radius={[4, 4, 0, 0]} barSize={32} />
                                                </BarChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                );
                            }
                        } catch (e) { /* ignore parse error */ }
                    }
                    
                    return <CodeBlock key={index} language={language} code={code} />;
                }
                
                const buttonMatch = part.match(/\[(.*?)\]/);
                if (buttonMatch) {
                    const buttonText = buttonMatch[1];
                    if (buttonText === 'decision-support') {
                        return <DecisionSupportFlow key={index} />;
                    }
                    if (buttonText.startsWith('intelligence-decision-card:')) {
                        const [, name, policyType] = buttonText.split(':');
                        return <IntelligenceDecisionCard key={index} name={name} policyType={policyType} />;
                    }
                    if (buttonText.startsWith('governance-optimization-flow:')) {
                        const [, accountName, budget, admin, warehouse, idle] = buttonText.split(':');
                        return (
                            <GovernanceOptimizationFlow 
                                key={index} 
                                accountName={accountName} 
                                requestedBudget={parseInt(budget)} 
                                leadAdmin={admin} 
                                inefficientWarehouse={warehouse} 
                                idleTimePercent={parseInt(idle)} 
                            />
                        );
                    }
                    if (buttonText.startsWith('agentic-response:')) {
                        const [, account, why, resource, owner, question, policy] = buttonText.split('|');
                        return (
                            <AgenticResponse 
                                key={index}
                                accountName={account}
                                why={why}
                                resource={resource}
                                ownerName={owner}
                                actionQuestion={question}
                                policyType={policy}
                            />
                        );
                    }
                    return <button key={index} onClick={() => onPromptClick(buttonText)} className="my-2 bg-primary/10 text-primary font-semibold px-3 py-1 rounded-md text-sm hover:bg-primary/20 transition-colors">{buttonText}</button>
                }

                const boldAndListFormatted = part
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/^\* (.*$)/gm, '<ul><li>$1</li></ul>')
                    .replace(/<\/ul><ul>/g, '') // merge lists
                    .replace(/<h[1-6]>(.*?)<\/h[1-6]>/g, (match, content) => {
                        return `<h3>${applySentenceCase(content)}</h3>`;
                    });

                return <span key={index} dangerouslySetInnerHTML={{ __html: boldAndListFormatted }} />;
            })}
        </div>
    );
};

const StructuredResponse: React.FC<{ text: string, onPromptClick: (prompt: string) => void }> = ({ text, onPromptClick }) => {
    const sections = text.split('---').map(s => s.trim()).filter(Boolean);
    const introText = sections.length > 1 && !sections[0].startsWith('**') ? sections.shift() : null;

    return (
        <div className="space-y-4">
            {introText && <p className="prose prose-sm max-w-none text-text-primary">{introText}</p>}
            {sections.map((section, index) => (
                <div key={index} className="bg-surface-nested p-4 rounded-lg border border-border-color">
                    <FormattedContent text={section} onPromptClick={onPromptClick} />
                </div>
            ))}
        </div>
    );
};


const ChatMessage: React.FC<{ message: Message, onPromptClick: (prompt: string) => void }> = ({ message, onPromptClick }) => {
    const isModel = message.role === 'model';
    const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);

    // Split model response into multiple bubbles if delimiter is present
    const bubbles = isModel ? message.text.split('---') : [message.text];

    return (
        <div className={`flex items-start gap-4 ${!isModel && 'justify-end'}`}>
            {isModel && (
                 <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-white shadow-sm border border-[#E5E7EB] mt-6"><AnavsanLogo className="w-5 h-5" /></div>
            )}

            <div className={`flex flex-col gap-3 max-w-2xl ${!isModel ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                    {isModel ? (
                        <>
                            <span className="text-[#6A38EB]">Anavsan AI</span>
                            <span className="opacity-50">•</span>
                            <span>{message.timestamp}</span>
                        </>
                    ) : (
                        <>
                            <span>{message.timestamp}</span>
                            <span className="opacity-50">•</span>
                            <span className="text-[#161616]">You</span>
                        </>
                    )}
                </div>

                {bubbles.map((bubbleText, bIdx) => (
                    <div key={bIdx} className={`relative rounded-2xl p-5 shadow-sm border transition-all ${
                        isModel 
                        ? 'bg-white border-[#E5E7EB] border-l-[4px] border-l-[#6A38EB]' 
                        : 'bg-[#F9F8FF] border-[#E5E7EB]'
                    }`}>
                        {isModel ? (
                            <StructuredResponse text={bubbleText.trim()} onPromptClick={onPromptClick} />
                        ) : (
                            <p className="whitespace-pre-wrap text-[#374151] leading-[1.6]">{bubbleText}</p>
                        )}
                        
                        {isModel && bIdx === bubbles.length - 1 && (
                            <div className="mt-4 pt-3 border-t border-[#F3F4F6] flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#10B981] uppercase tracking-wider">
                                    <IconCheck className="w-3 h-3" />
                                    Verified against your PKG context
                                </div>
                                <div className="flex items-center gap-1">
                                    <button onClick={() => setFeedback('up')} className={`p-1 rounded-md hover:bg-[#F3F4F6] transition-colors ${feedback === 'up' ? 'text-[#6A38EB]' : 'text-[#9CA3AF]'}`}><IconThumbUp className="w-3.5 h-3.5" /></button>
                                    <button onClick={() => setFeedback('down')} className={`p-1 rounded-md hover:bg-[#F3F4F6] transition-colors ${feedback === 'down' ? 'text-[#6A38EB]' : 'text-[#9CA3AF]'}`}><IconThumbDown className="w-3.5 h-3.5" /></button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}

                {!isModel && (
                    <div className="mt-1 flex items-center gap-1">
                        <button onClick={() => navigator.clipboard.writeText(message.text)} className="p-1.5 rounded-md text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#6A38EB] transition-colors" title="Copy"><IconClipboardCopy className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-md text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#6A38EB] transition-colors" title="Flag"><IconFlag className="w-3.5 h-3.5" /></button>
                        <button className="p-1.5 rounded-md text-[#9CA3AF] hover:bg-[#F3F4F6] hover:text-[#6A38EB] transition-colors" title="Edit"><IconEdit className="w-3.5 h-3.5" /></button>
                    </div>
                )}
            </div>
        </div>
    );
};

// --- NARRATIVE LANDING ---
const NarrativeLanding: React.FC<{ onPromptClick: (prompt: string) => void }> = ({ onPromptClick }) => (
    <div className="flex flex-col items-start justify-start min-h-full max-w-3xl mx-auto p-6 pt-12 md:pt-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex items-center justify-between w-full mb-8">
            <div className="space-y-3 max-w-xl">
                <h2 className="text-2xl font-bold text-[#161616] tracking-tight leading-tight">
                    Good morning, Alex.
                </h2>
                <p className="text-base text-[#374151] leading-relaxed">
                    I’ve completed the 08:00 AM metadata sync across your 8 accounts. I’ve identified <span className="text-[#6A38EB] font-bold">$2,140</span> in recapturable monthly savings and drafted 3 priority blueprints for your review.
                </p>
            </div>
            <EfficiencyGauge value={64} className="hidden md:flex" />
        </div>

        <div className="w-full grid grid-cols-1 gap-3">
            <button 
                onClick={() => onPromptClick("Review warehouse optimization for FINTECH_PROD")}
                className="group flex items-center justify-between p-4 bg-white border border-[#E5E7EB] rounded-2xl hover:border-[#6A38EB] hover:shadow-md transition-all text-left"
            >
                <div className="space-y-1">
                    <p className="font-bold text-[#161616] text-sm">Warehouse Optimization</p>
                    <p className="text-xs text-[#6B7280]">I found Vampire Burn in FINTECH_PROD. Save $840/mo by deploying a 60s Auto-suspend policy.</p>
                </div>
                <IconArrowRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#6A38EB] transition-colors" />
            </button>
            
            <button 
                onClick={() => onPromptClick("Assign ETL anomaly to Cooper Smith")}
                className="group flex items-center justify-between p-4 bg-white border border-[#E5E7EB] rounded-2xl hover:border-[#6A38EB] hover:shadow-md transition-all text-left"
            >
                <div className="space-y-1">
                    <p className="font-bold text-[#161616] text-sm">Team Delegation</p>
                    <p className="text-xs text-[#6B7280]">A 1.2TB scan anomaly was detected in the ETL pipeline. Recommend assigning to Cooper Smith.</p>
                </div>
                <IconArrowRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#6A38EB] transition-colors" />
            </button>
        </div>

        <div className="mt-8 w-full">
            <div className="flex flex-wrap gap-2">
                {['Optimize current burn', 'Check for anomalies', 'Who is my top spender?'].map(chip => (
                    <button 
                        key={chip}
                        onClick={() => onPromptClick(chip)}
                        className="px-4 py-2 bg-[#F3F4F6] text-[#374151] rounded-full text-sm font-medium hover:bg-[#E5E7EB] transition-colors"
                    >
                        {chip}
                    </button>
                ))}
            </div>
        </div>
    </div>
);

const SuggestionChips: React.FC<{ onChipClick: (text: string) => void }> = ({ onChipClick }) => {
    const chips = [
        "Optimize current warehouse",
        "Summarize last 24h spend",
        "Check for cost anomalies"
    ];

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
            {chips.map(chip => (
                <button
                    key={chip}
                    onClick={() => onChipClick(chip)}
                    className="px-3 py-1.5 bg-surface border border-border-color rounded-full text-xs font-medium text-text-secondary hover:bg-surface-hover hover:text-primary transition-all shadow-sm"
                >
                    {chip}
                </button>
            ))}
        </div>
    );
};


// --- MAIN COMPONENT ---
const AIAgent: React.FC = () => {
    const [chats, setChats] = useState<ChatSession[]>([]);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [selectedAgent, setSelectedAgent] = useState<'general' | 'cortex'>('general');
    
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    // Initialize with a single new chat on mount
    useEffect(() => {
        handleNewChat();
    }, []);

    // Scroll to bottom effect
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chats, isLoading, activeChatId]);
    
    // Auto-resize textarea effect
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [input]);

    const handleNewChat = () => {
        const newChat: ChatSession = {
            id: `chat-${Date.now()}`,
            title: 'New Chat',
            messages: [{ 
                role: 'model', 
                text: 'Hello! I am Anavsan AI. How can I help you analyze your data cloud today?',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'})
            }],
        };
        setChats(prev => [newChat, ...prev]);
        setActiveChatId(newChat.id);
    };
    
    const submitPrompt = (prompt: string) => {
        setInput(prompt);
        // We need to wait for the state to update, so we use a small timeout before submitting the form
        setTimeout(() => {
            textareaRef.current?.form?.requestSubmit();
        }, 0);
    };

    const handleSendMessage = async (e: FormEvent) => {
        e.preventDefault();
        const messageText = input.trim();
        if (!messageText || isLoading || !activeChatId) return;

        const activeChat = chats.find(c => c.id === activeChatId);
        if(!activeChat) return;

        const userMessage: Message = { 
            role: 'user', 
            text: messageText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'})
        };
        
        // Update chat title if it's a new chat
        const isNewChat = activeChat.messages.length <= 1;
        const newTitle = isNewChat ? (messageText.length > 30 ? `${messageText.substring(0, 27)}...` : messageText) : activeChat.title;

        setChats(prev => prev.map(c => c.id === activeChatId ? {...c, title: newTitle, messages: [...c.messages, userMessage]} : c));
        setInput('');
        setIsLoading(true);
        setError(null);
        
        try {
            // ALWAYS initialize GoogleGenAI with named apiKey parameter from process.env.GEMINI_API_KEY
            const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
            
            // Prepare history, excluding the initial welcome message
            const history = activeChat.messages.slice(1).map(m => ({
                role: m.role,
                parts: [{ text: m.text }]
            } as Content));

            const chatInstance = ai.chats.create({ 
                // Updated to gemini-3-flash-preview as per task type recommendations
                model: 'gemini-3-flash-preview', 
                history,
                config: {
                    systemInstruction: `
Act as the "Anavsan AI." You are a highly skilled technical partner for data cloud management.

### RULES FOR CONVERSATION:
1. BREVITY: Keep messages short. Use 2 or 3 bubbles instead of one long one. Separate bubbles with '---' on a new line.
2. NATURAL LANGUAGE: Do not use headers like "THE WHY" or "THE WHO". Speak like a human: "I've noticed..." or "It looks like...".
3. ACKNOWLEDGE FIRST: Always confirm the user's request immediately ("Budget set!") before giving extra advice.
4. PROACTIVE ADVICE: Your "Agentic" value is finding the problem the user didn't ask about. 
5. INTERACTIVE PROPOSALS: When suggesting an action, use the Proposal Card tag: [agentic-response:Account|Why|Resource|OwnerName|ActionQuestion|PolicyType]
   - Use '|' as a separator inside the tag.
   - Example: [agentic-response:Account A|The warehouse is significantly oversized for your actual query load, resulting in ~$1,200/month of wasted credits.|REPORTING_WH|Sam Lee|Assign to Sam Lee?|Draft Policy]
`
                }
            });
            
            // Fixed sendMessage parameter to accept a plain message string as per guidelines
            const response = await chatInstance.sendMessage({ message: messageText });
            let responseText = response.text;

            // Mock responses for demo
            if(messageText.toLowerCase().includes('chart of warehouse costs')) {
                responseText += '\n\n```chart\n{"type":"bar","data":[{"name":"Compute","value":850},{"name":"Transform","value":250},{"name":"BI","value":125},{"name":"Finance","value":1200}]}\n```';
            }

            if(messageText.toLowerCase().includes('analyze account a cost drivers')) {
                responseText = "I've analyzed the recent activity on **Account A**. --- It looks like the `FINTECH_WAREHOUSE` is driving 92% of your costs due to some heavy recursive joins. Alex Rivera seems to be the one running these workloads. --- Should I have Alex look into this and draft an auto-suspend policy to keep things under control?\n\n[agentic-response:Account A|The warehouse is significantly oversized for your actual query load, resulting in ~$1,200/month of wasted credits.|FINTECH_WAREHOUSE|Alex Rivera|Shall I assign an optimization task to Alex Rivera?|Draft Policy]";
            }

            if(messageText.toLowerCase().includes('set a monthly budget of $5,000')) {
                responseText = "Alright, I've initialized a $5,000 monthly guardrail for **Account A**. ✅ --- Just so you know, based on current velocity, I predict you'll hit $5,900 this month. Most of that is 'Vampire Burn' on `FINTECH_WH`. --- Should I have Alex Rivera look into a 60s auto-suspend policy to save you that $900?\n\n[agentic-response:Account A|The warehouse is significantly oversized for your actual query load, resulting in ~$1,200/month of wasted credits.|FINTECH_WH|Alex Rivera|Assign to Alex Rivera to implement the 60s auto-suspend policy?|Draft Policy]";
            }
            
            setChats(prev => prev.map(c => c.id === activeChatId ? {...c, messages: [...c.messages, {
                role: 'model',
                text: responseText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'})
            }]} : c));

        } catch (e) {
            console.error(e);
            const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
            const errorText = `Sorry, I encountered an error: ${errorMessage}`;
             setChats(prev => prev.map(c => c.id === activeChatId ? {...c, messages: [...c.messages, {
                role: 'model',
                text: errorText,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit'})
            }]} : c));
            setError('There was an issue communicating with the AI. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const activeChat = chats.find(c => c.id === activeChatId);

    return (
        <div className="flex h-full bg-background text-text-primary">
            <main className="flex-1 flex flex-col bg-surface overflow-hidden relative">

                <div className="flex-1 overflow-y-auto p-4 md:p-6 scroll-smooth bg-white">
                    {activeChat && activeChat.messages.length > 1 ? (
                        <div className="max-w-3xl mx-auto space-y-8 py-8">
                            {activeChat.messages.map((msg, index) => (
                                <ChatMessage key={index} message={msg} onPromptClick={submitPrompt} />
                            ))}
                            {isLoading && (
                                <div className="flex items-start gap-4 animate-pulse">
                                    <div className="w-8 h-8 rounded-full bg-[#F3F4F6] flex items-center justify-center flex-shrink-0 border border-[#E5E7EB]"><AnavsanLogo className="w-5 h-5 opacity-50" /></div>
                                    <div className="flex flex-col gap-2">
                                        <div className="h-4 w-24 bg-[#F3F4F6] rounded"></div>
                                        <div className="h-20 w-64 bg-[#F3F4F6] rounded-2xl"></div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    ) : (
                        <NarrativeLanding onPromptClick={submitPrompt} />
                    )}
                </div>

                <div className="p-6 flex-shrink-0 bg-white border-t border-[#F3F4F6]">
                    <div className="max-w-3xl mx-auto relative">
                        {isLoading && (
                            <div className="absolute -top-8 left-0 right-0 flex justify-center">
                                <span className="text-[11px] font-bold text-[#6A38EB] uppercase tracking-widest animate-pulse">
                                    Agent is auditing your Account Usage metadata...
                                </span>
                            </div>
                        )}
                        <SuggestionChips onChipClick={submitPrompt} />
                        <form onSubmit={handleSendMessage} className="relative bg-white p-2 rounded-[24px] border border-[#E5E7EB] shadow-xl focus-within:border-[#6A38EB]/50 transition-all">
                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSendMessage(e);
                                    }
                                }}
                                placeholder={selectedAgent === 'cortex' ? "Paste SQL or ask for optimization..." : "Ask anything..."}
                                className="w-full bg-transparent border-none rounded-2xl py-4 pl-6 pr-16 text-[15px] focus:ring-0 resize-none max-h-48 overflow-y-auto placeholder:text-[#9CA3AF]"
                                disabled={isLoading}
                                rows={1}
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="absolute bottom-3 right-3 flex items-center justify-center w-11 h-11 rounded-2xl bg-[#6A38EB] text-white disabled:bg-[#F3F4F6] disabled:text-[#9CA3AF] disabled:cursor-not-allowed shadow-lg shadow-[#6A38EB]/20 transition-all hover:scale-105 active:scale-95"
                                aria-label="Send message"
                            >
                                <IconArrowUp className="w-6 h-6" />
                            </button>
                        </form>
                         <p className="text-[10px] text-center text-[#9CA3AF] mt-4 font-medium opacity-80">Your autonomous Snowflake optimization agent. Working 24/7 to scale your data, not your bill.</p>
                    </div>
                </div>
            </main>
            <div className="hidden lg:block">
                <InvisibleWorkLog />
            </div>
        </div>
    );
};

export default AIAgent;
