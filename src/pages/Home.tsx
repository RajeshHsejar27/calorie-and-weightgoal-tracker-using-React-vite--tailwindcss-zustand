import { useState } from 'react';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Home() {
  const { dayLogs, addDayLog, deleteDayLog, setSelectedDayLog, setCurrentPage } = useStore();
  const [showModal, setShowModal] = useState(false);
  const [newLogTitle, setNewLogTitle] = useState('');
  const [newLogDate, setNewLogDate] = useState('');

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLogTitle.trim() && newLogDate) {
      addDayLog(newLogTitle, newLogDate);
      setNewLogTitle('');
      setNewLogDate('');
      setShowModal(false);
    }
  };

  const handleOpenLog = (id: string) => {
    setSelectedDayLog(id);
    setCurrentPage('home');
  };

  const sortedLogs = [...dayLogs].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Day Logs</h2>
          <p className="text-slate-500 mt-1">Track your daily calorie intake</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span className="hidden sm:inline">New Day Log</span>
        </button>
      </div>

      {sortedLogs.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
          <Calendar size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-medium text-slate-700 mb-2">No day logs yet</h3>
          <p className="text-slate-500 mb-4">Create your first day log to start tracking calories</p>
          <button
            onClick={() => setShowModal(true)}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Create Day Log
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {sortedLogs.map((log) => (
            <div
              key={log.id}
              className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => handleOpenLog(log.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-slate-800 text-lg group-hover:text-blue-600 transition-colors">
                    {log.title}
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    {new Date(log.date).toLocaleDateString('en-US', {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm('Are you sure you want to delete this day log?')) {
                      deleteDayLog(log.id);
                    }
                  }}
                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                >
                  <Trash2 size={18} />
                </button>
              </div>
              <div className="bg-blue-50 rounded-lg p-3">
                <p className="text-2xl font-bold text-blue-600">
                  {Math.round(log.totalCalories)}
                  <span className="text-sm font-normal text-slate-600 ml-1">kcal</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Create New Day Log</h3>
            <form onSubmit={handleCreateLog}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={newLogTitle}
                  onChange={(e) => setNewLogTitle(e.target.value)}
                  placeholder="e.g., Day 1 - June 1"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={newLogDate}
                  onChange={(e) => setNewLogDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  required
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
