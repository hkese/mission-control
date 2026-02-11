import { ClipboardList } from 'lucide-react'

interface TaskCardProps {
  task: {
    _id: string;
    title: string;
    description: string;
    status: string;
  }
}

const statusColors: Record<string, string> = {
  inbox: 'bg-slate-100 text-slate-700',
  assigned: 'bg-blue-100 text-blue-700',
  in_progress: 'bg-indigo-100 text-indigo-700',
  review: 'bg-yellow-100 text-yellow-700',
  done: 'bg-green-100 text-green-700',
  blocked: 'bg-rose-100 text-rose-700',
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all cursor-pointer group">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-3">
            <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider ${statusColors[task.status] || statusColors.inbox}`}>
              {task.status.replace('_', ' ')}
            </span>
            <span className="text-slate-400 text-[10px] font-mono">#{task._id.slice(-6).toUpperCase()}</span>
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">{task.title}</h3>
          <p className="text-slate-500 text-sm line-clamp-2 leading-relaxed">{task.description}</p>
        </div>
        <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-300 group-hover:bg-indigo-50 group-hover:text-indigo-200 transition-colors">
          <ClipboardList size={20} />
        </div>
      </div>
      
      <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
        <div className="flex -space-x-2">
          {/* Placeholder for assignees */}
          <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400">?</div>
        </div>
        <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300"></div>
            <span className="text-slate-400 text-[10px]">Unassigned</span>
        </div>
      </div>
    </div>
  )
}
