import { useState } from 'react'
import { LayoutDashboard, Users, ClipboardList, Activity, FileText, Bell } from 'lucide-react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('tasks')

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'tasks', icon: ClipboardList, label: 'Tasks' },
    { id: 'agents', icon: Users, label: 'Agents' },
    { id: 'activity', icon: Activity, label: 'Activity' },
    { id: 'documents', icon: FileText, label: 'Docs' },
  ]

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
          <h1 className="text-xl font-bold tracking-tight text-slate-800">Mission Control</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-indigo-50 text-indigo-700 font-semibold' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
              }`}
            >
              <item.icon size={20} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-medium">JD</div>
            <div className="text-sm">
              <div className="font-semibold text-slate-800">Commander</div>
              <div className="text-slate-500 text-xs">Omega</div>
            </div>
            <Bell size={16} className="ml-auto text-slate-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold text-slate-700 capitalize">{activeTab}</h2>
          <div className="flex items-center gap-4">
            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
              + New Task
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            {activeTab === 'tasks' && (
              <div className="grid gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 text-xs font-bold rounded uppercase tracking-wider">Inbox</span>
                        <span className="text-slate-400 text-xs">#TASK-001</span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-1">Competitor comparison page</h3>
                      <p className="text-slate-500 text-sm">Create a comparison page for SiteGPT vs Intercom.</p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-700">SH</div>
                      <div className="w-8 h-8 rounded-full border-2 border-white bg-rose-100 flex items-center justify-center text-[10px] font-bold text-rose-700">LK</div>
                    </div>
                    <span className="text-slate-400 text-xs">Last active 2m ago</span>
                  </div>
                </div>
              </div>
            )}
            
            {activeTab !== 'tasks' && (
              <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
                <ClipboardList size={48} className="mb-4 opacity-20" />
                <p>Initializing {activeTab}...</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
