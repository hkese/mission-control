import { useState } from 'react'
import { LayoutDashboard, Users, ClipboardList, Activity, FileText, Bell, Plus, Search, Filter } from 'lucide-react'
import { TaskCard } from './components/TaskCard'
import './App.css'

// Mock data until Convex is fully wired
const MOCK_TASKS = [
  { _id: '1', title: 'Competitor comparison page', description: 'Create a comparison page for SiteGPT vs Intercom. Focus on pricing and UI simplicity.', status: 'inbox' },
  { _id: '2', title: 'Onboarding Email Sequence', description: 'Draft 5 emails for the new user journey. Pepper to review.', status: 'in_progress' },
  { _id: '3', title: 'API Documentation Audit', description: 'Check if all new endpoints are documented in GitBook.', status: 'review' },
]

function App() {
  const [activeTab, setActiveTab] = useState('tasks')
  const [tasks] = useState(MOCK_TASKS)

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'tasks', icon: ClipboardList, label: 'Tasks' },
    { id: 'agents', icon: Users, label: 'Agents' },
    { id: 'activity', icon: Activity, label: 'Activity' },
    { id: 'documents', icon: FileText, label: 'Docs' },
  ]

  return (
    <div className="flex h-screen bg-[#FDFDFD] text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 flex flex-col">
        <div className="p-8 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl rotate-3 flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <LayoutDashboard size={22} className="-rotate-3" />
          </div>
          <h1 className="text-xl font-black tracking-tight text-slate-900">MISSION<span className="text-indigo-600">.</span></h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-4">Navigation</div>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-200 ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-bold' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-6">
          <div className="p-4 rounded-3xl bg-slate-900 text-white relative overflow-hidden group">
            <div className="relative z-10">
              <div className="text-xs font-bold text-indigo-400 mb-1 uppercase tracking-tighter">System Status</div>
              <div className="text-sm font-medium mb-4">All Agents Online</div>
              <div className="flex -space-x-2">
                 {[1,2,3,4].map(i => (
                   <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[8px] font-bold">A{i}</div>
                 ))}
              </div>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-24 bg-white/80 backdrop-blur-md border-b border-slate-100 flex items-center justify-between px-12 sticky top-0 z-20">
          <div>
            <h2 className="text-2xl font-black text-slate-900 capitalize tracking-tight">{activeTab}</h2>
            <p className="text-slate-400 text-xs font-medium">Manage your agent squad and active missions</p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
              <input 
                type="text" 
                placeholder="Search missions..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-100 transition-all outline-none w-64"
              />
            </div>
            <button className="p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-colors border border-slate-100">
              <Filter size={18} />
            </button>
            <div className="w-px h-6 bg-slate-100 mx-2"></div>
            <button className="bg-indigo-600 text-white pl-3 pr-5 py-2.5 rounded-2xl text-sm font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]">
              <Plus size={18} strokeWidth={3} />
              <span>New Mission</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#FAFAFA] px-12 py-10">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'tasks' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tasks.map(task => (
                  <TaskCard key={task._id} task={task} />
                ))}
                
                {/* Empty State / Call to Action */}
                <button className="border-2 border-dashed border-slate-200 rounded-2xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-200 hover:bg-indigo-50/30 transition-all group">
                   <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3 group-hover:bg-white transition-colors">
                     <Plus size={24} />
                   </div>
                   <span className="text-sm font-bold">Add another task</span>
                </button>
              </div>
            )}
            
            {activeTab !== 'tasks' && (
              <div className="flex flex-col items-center justify-center h-[50vh]">
                <div className="w-20 h-20 bg-indigo-50 rounded-3xl flex items-center justify-center text-indigo-200 mb-6">
                  <Activity size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2 capitalize">{activeTab} Overview</h3>
                <p className="text-slate-400 text-center max-w-sm">The {activeTab} module is being synchronized with the Mission Control database. Hang tight.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
