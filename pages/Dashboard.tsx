import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  BarChart3, 
  CreditCard, 
  Settings, 
  Bell, 
  Search, 
  Menu, 
  ChevronLeft, 
  ChevronRight, 
  Zap, 
  LogOut, 
  CheckCircle2, 
  AlertCircle, 
  Download,
  Plus,
  X,
  Clock,
  ShieldAlert,
  Copy,
  Check,
  RefreshCw
} from 'lucide-react';
import { APP_NAME } from '../constants';

interface DashboardProps {
  navigate: (path: string) => void;
  currentPath: string;
}

// --- SUB-COMPONENTS (VIEWS) ---

const MessagesView = () => {
  const logs = [
    { id: 'MSG-8921', to: '+62812...7890', status: 'Delivered', time: 'Just now', cost: 'Rp 180' },
    { id: 'MSG-8920', to: '+62811...3321', status: 'Delivered', time: '2 mins ago', cost: 'Rp 180' },
    { id: 'MSG-8919', to: '+62857...9988', status: 'Failed', time: '15 mins ago', cost: 'Rp 0' },
    { id: 'MSG-8918', to: '+62812...1122', status: 'Delivered', time: '1 hour ago', cost: 'Rp 180' },
    { id: 'MSG-8917', to: '+62813...4455', status: 'Delivered', time: '2 hours ago', cost: 'Rp 180' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      {/* Quota Card */}
      <div className="bg-gradient-to-r from-brand-900/40 to-black border border-brand-500/30 rounded-2xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <h2 className="text-lg font-medium text-brand-300 mb-1">Current Quota</h2>
          <div className="text-4xl font-bold text-white mb-2">1,000 <span className="text-lg font-normal text-gray-400">messages</span></div>
          <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden">
            <div className="bg-brand-500 h-full w-[85%] rounded-full"></div>
          </div>
          <p className="text-xs text-gray-500 mt-2">850 messages sent this month. Resets in 12 days.</p>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-[#0F0F10] border border-white/5 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <h3 className="font-semibold text-white">Recent Delivery Logs</h3>
          <button className="text-xs flex items-center gap-1 text-gray-400 hover:text-white transition-colors">
            <Download size={14} /> Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-white/5">
              <tr>
                <th className="px-6 py-3">ID</th>
                <th className="px-6 py-3">Recipient</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Time</th>
                <th className="px-6 py-3">Cost</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-mono text-gray-400">{log.id}</td>
                  <td className="px-6 py-4 text-white">{log.to}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${
                      log.status === 'Delivered' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-400">{log.time}</td>
                  <td className="px-6 py-4 text-gray-400">{log.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AnalyticsView = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#0F0F10] border border-white/5 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <MessageSquare size={16} />
            <span className="text-xs uppercase font-bold tracking-wider">Total Sent</span>
          </div>
          <div className="text-3xl font-bold text-white">45,231</div>
          <div className="text-xs text-green-500 mt-2 flex items-center gap-1">
             <Zap size={12} fill="currentColor"/> +12.5% this week
          </div>
        </div>

        <div className="bg-[#0F0F10] border border-white/5 p-6 rounded-2xl">
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <AlertCircle size={16} />
            <span className="text-xs uppercase font-bold tracking-wider">Quota Left</span>
          </div>
          <div className="text-3xl font-bold text-white">4,769</div>
          <div className="text-xs text-brand-400 mt-2 cursor-pointer hover:underline">
             Auto-refill enabled
          </div>
        </div>

        <div className="bg-[#0F0F10] border border-white/5 p-6 rounded-2xl">
           <div className="flex items-center gap-2 text-gray-400 mb-2">
            <CheckCircle2 size={16} />
            <span className="text-xs uppercase font-bold tracking-wider">Reach</span>
          </div>
          <div className="text-3xl font-bold text-white">12,504</div>
          <p className="text-xs text-gray-500 mt-2">Unique phone numbers reached</p>
        </div>
      </div>

      <div className="bg-[#0F0F10] border border-white/5 rounded-2xl p-6 h-64 flex items-center justify-center text-gray-500 flex-col gap-2">
        <BarChart3 size={48} className="opacity-20" />
        <p>Advanced Usage Analytics Chart Placeholder</p>
      </div>
    </div>
  );
};

const BillingView = () => {
  const [amount, setAmount] = useState(100000);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="grid md:grid-cols-2 gap-8">
        
        {/* Current Plan */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4">Your Plan</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-3xl font-bold text-brand-400">Growth</span>
            <span className="text-gray-400">/ Rp 180 per OTP</span>
          </div>
          <p className="text-gray-400 text-sm mb-6">Perfect for growing startups. Includes priority routes.</p>
          <button className="w-full bg-white text-black py-2.5 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors">
            Upgrade Plan
          </button>
        </div>

        {/* Top Up */}
        <div className="bg-brand-900/10 border border-brand-500/20 rounded-2xl p-6">
          <h3 className="text-lg font-bold mb-4">Buy Quota</h3>
          <div className="mb-6">
            <label className="text-xs text-gray-400 block mb-2">Amount (IDR)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-white focus:outline-none focus:border-brand-500"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
               <span>Est. Messages: {Math.floor(amount / 180).toLocaleString()}</span>
               <span>+ 11% tax</span>
            </div>
          </div>
          <button className="w-full bg-brand-600 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-brand-500 transition-colors flex items-center justify-center gap-2">
            <CreditCard size={16} /> Top Up Balance
          </button>
        </div>
      </div>

      <div className="bg-[#0F0F10] border border-white/5 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-white/5">
          <h3 className="font-semibold text-white">Billing History</h3>
        </div>
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-white/5">
            <tr>
              <th className="px-6 py-3">Invoice</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Amount</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="px-6 py-4 font-mono text-gray-400">INV-2024-001</td>
              <td className="px-6 py-4">Oct 24, 2024</td>
              <td className="px-6 py-4">Rp 500.000</td>
              <td className="px-6 py-4"><span className="text-green-500 text-xs bg-green-500/10 px-2 py-1 rounded-full">Paid</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

const SettingsView = () => {
  const [token, setToken] = useState('MTA1NzgyMjU1Nzc1NzI1NTc0MQ.GchZfg.GWpYXIr5rI8wHh6E5xwfpKwIy-z5b17Joq_vo8');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789._-';
    let result = '';
    for (let i = 0; i < 64; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setToken(result);
  };

  return (
    <div className="max-w-2xl animate-in fade-in duration-500 pb-10">
      <div className="bg-[#0F0F10] border border-white/5 rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-bold mb-1">Message Template</h3>
        <p className="text-gray-400 text-sm mb-6">Customize how your OTP messages look.</p>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-300 uppercase block mb-2">Template Content</label>
            <textarea 
              className="w-full h-32 bg-black/40 border border-white/10 rounded-xl p-4 text-white font-mono text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
              defaultValue="Your verification code for Kopi Kenangan is: {{otp}}. Do not share this code with anyone. Expires in 5 minutes."
            />
            <p className="text-xs text-gray-500 mt-2">
              Available variables: <code className="text-brand-400">{`{{otp}}`}</code>, <code className="text-brand-400">{`{{app_name}}`}</code>
            </p>
          </div>
          
          <div className="flex justify-end">
            <button className="bg-white text-black px-6 py-2 rounded-lg font-bold text-sm hover:bg-gray-200 transition-colors">
              Save Changes
            </button>
          </div>
        </div>
      </div>

      {/* Token Section */}
      <div className="bg-[#0F0F10] border border-white/5 rounded-2xl p-6 mb-6">
        <h3 className="text-lg font-bold mb-1">Token</h3>
        <p className="text-gray-400 text-sm mb-6">
          For security purposes, tokens can only be viewed once, when created. If you forgot or lost access to your token, please regenerate a new one.
        </p>

        <div className="bg-black/40 border border-white/10 rounded-xl p-4 mb-4 break-all font-mono text-sm text-gray-300">
          {token}
        </div>
        
        <div className="flex gap-3">
          <button 
            onClick={handleCopy}
            className="bg-brand-600 hover:bg-brand-500 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
           <button 
            onClick={handleReset}
            className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2 rounded-lg font-medium text-sm transition-colors flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Reset
          </button>
        </div>
      </div>
      
      <div className="bg-[#0F0F10] border border-red-500/20 rounded-2xl p-6">
        <h3 className="text-lg font-bold text-red-400 mb-1">Danger Zone</h3>
        <p className="text-gray-400 text-sm mb-4">Irreversible actions for your account.</p>
        <button className="border border-red-500/30 text-red-500 hover:bg-red-500/10 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
};

// --- MAIN DASHBOARD LAYOUT ---

const NotificationPanel = ({ onClose }: { onClose: () => void }) => {
  const notifications = [
    { id: 1, title: 'Low Balance Warning', desc: 'Your quota is below 200 messages.', type: 'alert', time: '2m ago' },
    { id: 2, title: 'System Maintenance', desc: 'Scheduled maintenance on Sunday 2 AM.', type: 'info', time: '1h ago' },
    { id: 3, title: 'Invoice Paid', desc: 'Successfully processed payment for INV-001.', type: 'success', time: '1d ago' },
  ];

  return (
    <div className="absolute right-0 top-12 w-80 sm:w-96 bg-[#0F0F10] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2">
      <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
        <h3 className="font-semibold text-white text-sm">Notifications</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
          <X size={16} />
        </button>
      </div>
      <div className="max-h-[300px] overflow-y-auto">
        {notifications.map((n) => (
          <div key={n.id} className="p-4 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="flex gap-3">
              <div className={`mt-0.5 w-2 h-2 rounded-full shrink-0 ${
                n.type === 'alert' ? 'bg-red-500' : n.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
              }`}></div>
              <div>
                <h4 className={`text-sm font-medium mb-1 group-hover:text-brand-400 transition-colors ${n.type === 'alert' ? 'text-red-400' : 'text-white'}`}>
                  {n.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed mb-2">{n.desc}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-500">
                   <Clock size={10} /> {n.time}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 bg-white/5 text-center border-t border-white/5">
        <button className="text-xs text-brand-400 hover:text-brand-300 font-medium">Mark all as read</button>
      </div>
    </div>
  );
};

const Dashboard: React.FC<DashboardProps> = ({ navigate, currentPath }) => {
  const [collapsed, setCollapsed] = useState(false); // Desktop collapsed state
  const [mobileOpen, setMobileOpen] = useState(false); // Mobile drawer state
  const [activeTab, setActiveTab] = useState('message');
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef<HTMLDivElement>(null);

  // Sync route with active tab
  useEffect(() => {
    const parts = currentPath.split('/');
    if (parts.length > 2) {
      setActiveTab(parts[2]);
    } else {
      navigate('/dashboard/message');
    }
  }, [currentPath, navigate]);

  // Click outside to close notifications
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (tab: string) => {
    setActiveTab(tab);
    navigate(`/dashboard/${tab}`);
    setMobileOpen(false);
  };

  const MENU_ITEMS = [
    { id: 'message', icon: MessageSquare, label: 'Message' },
    { id: 'analytics', icon: BarChart3, label: 'Analytics' },
    { id: 'billing', icon: CreditCard, label: 'Billing' },
    { id: 'setting', icon: Settings, label: 'Settings' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'message': return <MessagesView />;
      case 'analytics': return <AnalyticsView />;
      case 'billing': return <BillingView />;
      case 'setting': return <SettingsView />;
      default: return <MessagesView />;
    }
  };

  const getPageTitle = () => {
    const item = MENU_ITEMS.find(i => i.id === activeTab);
    return item ? item.label : 'Dashboard';
  };

  return (
    // Changed: h-screen and overflow-hidden to prevent whole page scrolling.
    <div className="h-screen w-full bg-[#09090b] flex overflow-hidden">
      
      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      {/* Changed: Fixed height implicit from parent h-screen. 
          Use md:static or keep as is but inside flex container it behaves nicely. 
          Added w-[280px] to make it slightly wider as requested "looks so small".
      */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-[#050505] border-r border-white/10 flex flex-col transition-all duration-300 ease-in-out md:static
        ${mobileOpen ? 'translate-x-0 w-[280px]' : '-translate-x-full md:translate-x-0'} 
        ${collapsed ? 'md:w-[80px]' : 'md:w-[280px]'}`}
      >
        {/* Sidebar Header - REMOVED DESKTOP TOGGLE BUTTON */}
        <div className={`h-16 flex items-center px-6 border-b border-white/5 ${collapsed ? 'justify-center' : 'justify-between'}`}>
          {!collapsed ? (
             <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-900/20">
                  <Zap className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-xl tracking-tight text-white">{APP_NAME}</span>
             </div>
          ) : (
             <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center shadow-lg shadow-brand-900/20">
                <Zap className="text-white w-5 h-5" />
             </div>
          )}
        </div>

        {/* Navigation - Added flex-1 and overflow-y-auto to handle scroll inside sidebar if needed */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {MENU_ITEMS.map((item) => (
            <button 
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all group relative ${
                activeTab === item.id
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/20' 
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              } ${collapsed ? 'justify-center' : ''}`}
              title={collapsed ? item.label : ''}
            >
              <item.icon size={20} className={activeTab === item.id ? 'text-white' : 'text-gray-400 group-hover:text-white'} />
              {!collapsed && <span>{item.label}</span>}
              
              {/* Active Indicator Strip for collapsed mode */}
              {collapsed && activeTab === item.id && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"></div>
              )}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer - mt-auto ensures it sticks to the bottom */}
        <div className={`p-4 border-t border-white/10 mt-auto bg-[#050505]`}>
           {!collapsed ? (
             <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/5 group">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shrink-0">
                  KK
                </div>
                <div className="overflow-hidden">
                  <div className="text-sm font-bold text-white truncate group-hover:text-brand-400 transition-colors">Kopi Kenangan</div>
                  <div className="text-xs text-gray-500 truncate">Admin Access</div>
                </div>
                <LogOut size={16} className="ml-auto text-gray-500 hover:text-red-400 transition-colors" onClick={(e) => { e.stopPropagation(); navigate('/'); }} />
             </div>
           ) : (
             <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-500 to-blue-500 flex items-center justify-center text-white font-bold text-sm shadow-lg cursor-pointer" title="Kopi Kenangan">
                  KK
                </div>
                <button onClick={() => navigate('/')} className="text-gray-500 hover:text-red-400 transition-colors">
                  <LogOut size={20} />
                </button>
             </div>
           )}
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#09090b]">
        
        {/* Top Header - Sticky */}
        <header className="h-16 border-b border-white/10 bg-[#09090b]/80 backdrop-blur px-4 md:px-8 flex items-center justify-between sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 text-gray-400 hover:text-white"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={20} />
            </button>
            
            {/* Desktop Toggle Button moved here */}
            <button 
              className="hidden md:flex p-2 text-gray-400 hover:text-white items-center justify-center rounded-lg hover:bg-white/5 transition-colors"
              onClick={() => setCollapsed(!collapsed)}
            >
               {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </button>
            
            <h1 className="text-lg font-bold text-white capitalize tracking-tight">{getPageTitle()}</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 focus-within:border-brand-500 transition-colors group">
              <Search size={14} className="text-gray-500 group-focus-within:text-brand-500" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-transparent border-none text-sm text-white focus:outline-none w-32 md:w-48 placeholder-gray-600"
              />
            </div>
            
            <div className="relative" ref={notificationRef}>
              <button 
                className={`p-2 transition-colors relative rounded-lg ${showNotifications ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-black pointer-events-none"></span>
              </button>
              
              {showNotifications && (
                <NotificationPanel onClose={() => setShowNotifications(false)} />
              )}
            </div>
          </div>
        </header>

        {/* Page Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          <div className="max-w-6xl mx-auto">
            {renderContent()}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;