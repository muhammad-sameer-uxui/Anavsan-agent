
import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Legend 
} from 'recharts';
import { 
  Download, 
  CheckCircle2, 
  TrendingUp, 
  DollarSign, 
  Zap, 
  Sparkles, 
  Bot, 
  Calendar, 
  Filter,
  User,
  ArrowUpRight
} from 'lucide-react';

const Reports: React.FC = () => {
  const [resolverFilter, setResolverFilter] = useState('All');
  const [dateRange, setDateRange] = useState('Last 30 days');

  // Dummy data for Efficiency Score Trend (6 months)
  const trendData = [
    { month: 'Oct', score: 68 },
    { month: 'Nov', score: 72 },
    { month: 'Dec', score: 75 },
    { month: 'Jan', score: 82 },
    { month: 'Feb', score: 88 },
    { month: 'Mar', score: 94 },
  ];

  // Dummy data for Savings by Category
  const categoryData = [
    { name: 'Compute', value: 32400, color: '#6A38EB' },
    { name: 'Storage', value: 12500, color: '#10B981' },
    { name: 'Services', value: 5520, color: '#F59E0B' },
  ];

  // New data for Workforce Split
  const workforceData = [
    { name: 'Autonomous (AI)', value: 64, color: '#10B981' },
    { name: 'Manual (Engineer)', value: 36, color: '#6A38EB' },
  ];

  // Dummy data for Resolution Audit Trail
  const auditTrail = [
    { id: 'TASK-882', fix: 'Warehouse auto-suspend reduced from 10m to 1m', resolver: 'Anavsan AI', policy: 'Idle-Guard', saved: '$4,200', status: 'Verified', type: 'AI' },
    { id: 'TASK-741', fix: 'Optimized partition filtering on core sales table', resolver: 'Alex Rivera', saved: '$12,800', status: 'Verified', type: 'Human' },
    { id: 'TASK-612', fix: 'Removed 4.2TB of unused transient tables', resolver: 'Anavsan AI', policy: 'Storage-Janitor', saved: '$2,400', status: 'Verified', type: 'AI' },
    { id: 'TASK-559', fix: 'Migrated legacy ETL to incremental loading', resolver: 'Sarah Chen', saved: '$8,150', status: 'Verified', type: 'Human' },
    { id: 'TASK-420', fix: 'Cortex spend guardrail applied to marketing', resolver: 'Anavsan AI', policy: 'Spend-Guard', saved: '$5,600', status: 'Verified', type: 'AI' },
  ];

  const filteredAuditTrail = auditTrail.filter(row => {
    if (resolverFilter === 'All') return true;
    if (resolverFilter === 'Anavsan AI') return row.type === 'AI';
    if (resolverFilter === 'Human Team') return row.type === 'Human';
    return true;
  });

  return (
    <div className="p-8 bg-[#F4F1F9] min-h-full space-y-8 font-sans">
      {/* Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-[#1E1E2D] tracking-tight">Reports & ROI</h1>
          <p className="text-[#5A5A72] mt-1 font-medium">Financial audit and performance efficiency tracking.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#E2DDEB] rounded-lg text-sm font-semibold text-[#1E1E2D] hover:bg-gray-50 transition-colors">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#6A38EB] rounded-lg text-sm font-semibold text-white hover:bg-[#5A28BE] transition-colors shadow-sm">
            <Download className="w-4 h-4" />
            Export PDF
          </button>
        </div>
      </div>

      {/* 1. TOP SECTION: THE SAVINGS HERO */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-[#E2DDEB] shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <TrendingUp className="w-48 h-48 text-[#10B981]" />
          </div>
          <div className="relative z-10">
            <p className="text-sm font-bold text-[#5A5A72] uppercase tracking-wider">Total realized savings</p>
            <div className="flex items-baseline gap-4 mt-2">
              <h2 className="text-6xl font-black text-[#10B981] tracking-tighter">$50,420</h2>
              <div className="flex items-center gap-1 px-2 py-1 bg-[#D1FAE5] text-[#059669] rounded-md text-sm font-bold">
                <TrendingUp className="w-4 h-4" />
                +12.4%
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-8 pt-8 border-t border-[#F4F1F9]">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-[#10B981]" />
                  <p className="text-xs font-bold text-[#5A5A72] uppercase tracking-wider">Savings by Anavsan agent</p>
                </div>
                <p className="text-2xl font-black text-[#10B981]">$32,150</p>
                <p className="text-[10px] text-[#5A5A72] font-bold mt-1 uppercase tracking-tighter">64% of total savings</p>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <User className="w-4 h-4 text-[#6A38EB]" />
                  <p className="text-xs font-bold text-[#5A5A72] uppercase tracking-wider">Savings by engineering team</p>
                </div>
                <p className="text-2xl font-black text-[#6A38EB]">$18,270</p>
                <p className="text-[10px] text-[#5A5A72] font-bold mt-1 uppercase tracking-tighter">36% of total savings</p>
              </div>
            </div>
          </div>
        </div>

        {/* Workforce split donut */}
        <div className="bg-white rounded-2xl p-6 border border-[#E2DDEB] shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-[#1E1E2D]">Workforce split</h3>
            <div className="text-[10px] font-bold text-[#5A5A72] bg-[#F4F1F9] px-2 py-1 rounded uppercase tracking-wider">Automation ROI</div>
          </div>
          <div className="h-[200px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={workforceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {workforceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-black text-[#1E1E2D]">64%</span>
              <span className="text-[10px] font-bold text-[#5A5A72] uppercase">Autonomous</span>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {workforceData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-[#5A5A72]">{item.name}</span>
                </div>
                <span className="text-xs font-black text-[#1E1E2D]">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. MIDDLE SECTION: WORKLOAD ANALYTICS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* LEFT: Efficiency score trend */}
        <div className="bg-white rounded-2xl p-6 border border-[#E2DDEB] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[#1E1E2D]">Efficiency score trend</h3>
            <div className="text-xs font-bold text-[#5A5A72] bg-[#F4F1F9] px-2 py-1 rounded">Last 6 months</div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2DDEB" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#5A5A72', fontSize: 12, fontWeight: 500 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#5A5A72', fontSize: 12, fontWeight: 500 }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#6A38EB" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#6A38EB', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RIGHT: Savings by category */}
        <div className="bg-white rounded-2xl p-6 border border-[#E2DDEB] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[#1E1E2D]">Savings by category</h3>
            <div className="text-xs font-bold text-[#5A5A72] bg-[#F4F1F9] px-2 py-1 rounded">All time</div>
          </div>
          <div className="h-[300px] w-full flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend 
                  verticalAlign="middle" 
                  align="right" 
                  layout="vertical"
                  iconType="circle"
                  formatter={(value) => <span className="text-sm font-bold text-[#5A5A72] ml-2">{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM SECTION: THE ACCOUNTABILITY LEDGER */}
      <div className="space-y-4">
        {/* GLOBAL FILTERS */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-[#E2DDEB] shadow-sm">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#F4F1F9] rounded-lg border border-[#E2DDEB]">
            <Calendar className="w-4 h-4 text-[#5A5A72]" />
            <select 
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-transparent text-sm font-bold text-[#1E1E2D] outline-none border-none p-0"
            >
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
              <option>Year to date</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-[#F4F1F9] rounded-lg border border-[#E2DDEB]">
            <Filter className="w-4 h-4 text-[#5A5A72]" />
            <span className="text-xs font-bold text-[#5A5A72] uppercase tracking-wider mr-1">Resolver:</span>
            <select 
              value={resolverFilter}
              onChange={(e) => setResolverFilter(e.target.value)}
              className="bg-transparent text-sm font-bold text-[#1E1E2D] outline-none border-none p-0"
            >
              <option>All</option>
              <option>Anavsan AI</option>
              <option>Human Team</option>
            </select>
          </div>
          
          <div className="ml-auto text-xs font-bold text-[#5A5A72] uppercase tracking-widest">
            Showing {filteredAuditTrail.length} verified resolutions
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E2DDEB] shadow-sm overflow-hidden">
          <div className="p-6 border-b border-[#E2DDEB] flex justify-between items-center bg-white">
            <h3 className="text-lg font-bold text-[#1E1E2D]">Resolution audit trail</h3>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-gray-50 rounded-lg transition-colors text-[#5A5A72]">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-separate border-spacing-0">
              <thead>
                <tr className="bg-[#F9F7FE] text-[#5A5A72] text-[10px] font-black uppercase tracking-widest border-b border-[#E2DDEB]">
                  <th className="px-6 py-4">Task id</th>
                  <th className="px-6 py-4">Technical fix</th>
                  <th className="px-6 py-4">Resolver</th>
                  <th className="px-6 py-4">Credits saved</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DDEB]">
                {filteredAuditTrail.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-5 text-sm font-bold text-[#6A38EB]">{row.id}</td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm text-[#1E1E2D] font-bold">{row.fix}</span>
                        {row.type === 'AI' && (
                          <span className="text-[10px] text-[#10B981] font-black uppercase tracking-tighter mt-1 flex items-center gap-1">
                            <Bot className="w-3 h-3" />
                            Anavsan AI - Policy: {row.policy}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        {row.type === 'AI' ? (
                          <div className="flex items-center gap-1.5 px-2 py-0.5 bg-[#F5F2FF] border border-[#6A38EB]/20 rounded-full">
                            <Sparkles className="w-3 h-3 text-[#6A38EB]" />
                            <span className="text-[10px] font-black text-[#6A38EB] uppercase tracking-wider">Anavsan AI</span>
                          </div>
                        ) : (
                          <span className="text-sm text-[#5A5A72] font-bold">{row.resolver}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1">
                        <span className={`text-sm font-black ${row.type === 'AI' ? 'text-[#10B981]' : 'text-[#6A38EB]'}`}>
                          {row.saved}
                        </span>
                        <ArrowUpRight className={`w-3 h-3 ${row.type === 'AI' ? 'text-[#10B981]' : 'text-[#6A38EB]'}`} />
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1.5 text-[#059669] font-black text-[10px] bg-[#D1FAE5] px-2.5 py-1 rounded-full w-fit uppercase tracking-wider border border-[#10B981]/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {row.status}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;


