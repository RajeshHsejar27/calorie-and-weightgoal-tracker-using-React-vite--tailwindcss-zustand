import { useState } from 'react';
import { Plus, Trash2, TrendingDown, TrendingUp, Target } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Progress() {
  const { weightEntries, targetWeight, addWeightEntry, deleteWeightEntry, setTargetWeight } =
    useStore();

  const [newWeight, setNewWeight] = useState('');
  const [newDate, setNewDate] = useState('');
  const [targetInput, setTargetInput] = useState(targetWeight?.toString() || '');
  const [isEditingTarget, setIsEditingTarget] = useState(false);

  const handleAddWeight = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWeight && newDate) {
      addWeightEntry(newDate, parseFloat(newWeight));
      setNewWeight('');
      setNewDate('');
    }
  };

  const handleSetTarget = () => {
    if (targetInput) {
      setTargetWeight(parseFloat(targetInput));
      setIsEditingTarget(false);
    }
  };

  const currentWeight = weightEntries.length > 0 ? weightEntries[weightEntries.length - 1].weight : null;
  const startWeight = weightEntries.length > 0 ? weightEntries[0].weight : null;

  const difference = currentWeight && targetWeight ? currentWeight - targetWeight : null;
  const totalProgress = startWeight && targetWeight ? startWeight - targetWeight : null;
  const progressPercentage =
    totalProgress && difference !== null
      ? Math.min(100, Math.max(0, ((totalProgress - difference) / totalProgress) * 100))
      : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800">Progress Tracking</h2>
        <p className="text-slate-500 mt-1">Monitor your weight journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Target className="text-blue-600" size={24} />
            </div>
            <h3 className="font-semibold text-slate-700">Target Weight</h3>
          </div>
          {isEditingTarget ? (
            <div className="flex gap-2 mt-3">
              <input
                type="number"
                value={targetInput}
                onChange={(e) => setTargetInput(e.target.value)}
                step="0.1"
                placeholder="kg"
                className="flex-1 px-3 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSetTarget}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          ) : (
            <div className="flex items-baseline justify-between mt-3">
              <p className="text-3xl font-bold text-slate-800">
                {targetWeight ? `${targetWeight} kg` : 'Not set'}
              </p>
              <button
                onClick={() => setIsEditingTarget(true)}
                className="text-sm text-blue-600 hover:text-blue-700"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-green-100 rounded-lg">
              <TrendingDown className="text-green-600" size={24} />
            </div>
            <h3 className="font-semibold text-slate-700">Current Weight</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-3">
            {currentWeight ? `${currentWeight} kg` : '-'}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-purple-100 rounded-lg">
              <TrendingUp className="text-purple-600" size={24} />
            </div>
            <h3 className="font-semibold text-slate-700">Difference</h3>
          </div>
          <p className="text-3xl font-bold text-slate-800 mt-3">
            {difference !== null ? (
              <>
                {difference > 0 ? '+' : ''}
                {difference.toFixed(1)} kg
              </>
            ) : (
              '-'
            )}
          </p>
        </div>
      </div>

      {targetWeight && totalProgress !== null && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
          <h3 className="font-semibold text-slate-700 mb-3">Overall Progress</h3>
          <div className="mb-2">
            <div className="flex justify-between text-sm text-slate-600 mb-1">
              <span>Progress to goal</span>
              <span className="font-medium">{Math.round(progressPercentage)}%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
          <p className="text-sm text-slate-500 mt-2">
            {difference !== null && difference > 0
              ? `${difference.toFixed(1)} kg to go`
              : difference !== null && difference <= 0
              ? 'Goal achieved!'
              : ''}
          </p>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Add Weight Entry</h3>
        <form onSubmit={handleAddWeight} className="flex flex-col sm:flex-row gap-3">
          <input
            type="date"
            value={newDate}
            onChange={(e) => setNewDate(e.target.value)}
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
          <input
            type="number"
            value={newWeight}
            onChange={(e) => setNewWeight(e.target.value)}
            placeholder="Weight (kg)"
            step="0.1"
            min="0"
            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            required
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            <span>Add Entry</span>
          </button>
        </form>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-800">Weight History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Weight</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-700">Change</th>
                <th className="px-6 py-3 text-center text-sm font-semibold text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {weightEntries.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-slate-500">
                    No weight entries yet. Add your first entry above.
                  </td>
                </tr>
              ) : (
                weightEntries.map((entry, index) => {
                  const previousWeight = index > 0 ? weightEntries[index - 1].weight : null;
                  const change = previousWeight ? entry.weight - previousWeight : null;

                  return (
                    <tr key={entry.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 text-slate-700">
                        {new Date(entry.date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td className="px-6 py-4">
                        <span className="font-semibold text-slate-800">{entry.weight} kg</span>
                      </td>
                      <td className="px-6 py-4">
                        {change !== null ? (
                          <span
                            className={`inline-flex items-center gap-1 ${
                              change > 0 ? 'text-red-600' : change < 0 ? 'text-green-600' : 'text-slate-500'
                            }`}
                          >
                            {change > 0 ? '+' : ''}
                            {change.toFixed(1)} kg
                          </span>
                        ) : (
                          <span className="text-slate-400">-</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button
                          onClick={() => {
                            if (confirm('Delete this weight entry?')) {
                              deleteWeightEntry(entry.id);
                            }
                          }}
                          className="text-red-500 hover:text-red-600 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
