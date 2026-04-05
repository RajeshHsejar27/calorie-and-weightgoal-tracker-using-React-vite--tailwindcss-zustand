import { Download, Upload, Trash2, AlertCircle } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Settings() {
  const { exportData, importData, clearAllData, dayLogs, foodEntries, weightEntries } = useStore();

  const handleExport = () => {
    const data = exportData();

    const dayLogsCSV = [
      ['Day Logs'],
      ['ID', 'Title', 'Date', 'Total Calories'],
      ...data.dayLogs.map(log => [log.id, log.title, log.date, log.totalCalories.toString()]),
      [],
    ];

    const foodEntriesCSV = [
      ['Food Entries'],
      ['ID', 'Day Log ID', 'Name', 'Quantity', 'Unit', 'Calories Per Unit', 'Total Calories'],
      ...data.foodEntries.map(entry => [
        entry.id,
        entry.dayLogId,
        entry.name,
        entry.quantity.toString(),
        entry.unit,
        entry.caloriesPerUnit.toString(),
        entry.totalCalories.toString(),
      ]),
      [],
    ];

    const weightEntriesCSV = [
      ['Weight Entries'],
      ['ID', 'Date', 'Weight'],
      ...data.weightEntries.map(entry => [entry.id, entry.date, entry.weight.toString()]),
      [],
    ];

    const targetWeightCSV = [
      ['Target Weight'],
      [data.targetWeight?.toString() || 'Not set'],
    ];

    const allRows = [
      ...dayLogsCSV,
      ...foodEntriesCSV,
      ...weightEntriesCSV,
      ...targetWeightCSV,
    ];

    const csvContent = allRows.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `caltrack-export-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const lines = text.split('\n').map(line => line.split(','));

        const dayLogsStart = lines.findIndex(line => line[0] === 'Day Logs');
        const foodEntriesStart = lines.findIndex(line => line[0] === 'Food Entries');
        const weightEntriesStart = lines.findIndex(line => line[0] === 'Weight Entries');
        const targetWeightStart = lines.findIndex(line => line[0] === 'Target Weight');

        const parsedDayLogs = [];
        if (dayLogsStart !== -1) {
          for (let i = dayLogsStart + 2; i < lines.length && lines[i][0]; i++) {
            if (lines[i].length < 4) break;
            parsedDayLogs.push({
              id: lines[i][0],
              title: lines[i][1],
              date: lines[i][2],
              totalCalories: parseFloat(lines[i][3]),
            });
          }
        }

        const parsedFoodEntries = [];
        if (foodEntriesStart !== -1) {
          for (let i = foodEntriesStart + 2; i < lines.length && lines[i][0]; i++) {
            if (lines[i].length < 7) break;
            parsedFoodEntries.push({
              id: lines[i][0],
              dayLogId: lines[i][1],
              name: lines[i][2],
              quantity: parseFloat(lines[i][3]),
              unit: lines[i][4] as 'g' | 'ml' | 'pieces',
              caloriesPerUnit: parseFloat(lines[i][5]),
              totalCalories: parseFloat(lines[i][6]),
            });
          }
        }

        const parsedWeightEntries = [];
        if (weightEntriesStart !== -1) {
          for (let i = weightEntriesStart + 2; i < lines.length && lines[i][0]; i++) {
            if (lines[i].length < 3) break;
            parsedWeightEntries.push({
              id: lines[i][0],
              date: lines[i][1],
              weight: parseFloat(lines[i][2]),
            });
          }
        }

        let parsedTargetWeight = null;
        if (targetWeightStart !== -1 && lines[targetWeightStart + 1]) {
          const value = lines[targetWeightStart + 1][0];
          if (value && value !== 'Not set') {
            parsedTargetWeight = parseFloat(value);
          }
        }

        if (confirm('Replace existing data with imported data?')) {
          importData({
            dayLogs: parsedDayLogs,
            foodEntries: parsedFoodEntries,
            weightEntries: parsedWeightEntries,
            targetWeight: parsedTargetWeight,
          });
          alert('Data imported successfully!');
        }
      } catch (error) {
        alert('Failed to import data. Please check the file format.');
        console.error(error);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClearData = () => {
    if (
      confirm(
        'Are you sure you want to clear all data? This action cannot be undone. Consider exporting your data first.'
      )
    ) {
      if (confirm('This will delete ALL your data. Are you absolutely sure?')) {
        clearAllData();
        alert('All data has been cleared.');
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800">Settings</h2>
        <p className="text-slate-500 mt-1">Manage your data and preferences</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Data Overview</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Day Logs</p>
            <p className="text-2xl font-bold text-blue-600">{dayLogs.length}</p>
          </div>
          <div className="bg-green-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Food Entries</p>
            <p className="text-2xl font-bold text-green-600">{foodEntries.length}</p>
          </div>
          <div className="bg-purple-50 rounded-lg p-4">
            <p className="text-sm text-slate-600 mb-1">Weight Entries</p>
            <p className="text-2xl font-bold text-purple-600">{weightEntries.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Export & Import</h3>
        <div className="space-y-4">
          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Download className="text-blue-600" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-slate-800 mb-1">Export Data</h4>
              <p className="text-sm text-slate-600 mb-3">
                Download all your data as a CSV file for backup or transfer
              </p>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Download CSV
              </button>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-lg">
            <div className="p-2 bg-green-100 rounded-lg">
              <Upload className="text-green-600" size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-slate-800 mb-1">Import Data</h4>
              <p className="text-sm text-slate-600 mb-3">
                Upload a CSV file to restore or merge your data
              </p>
              <label className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium cursor-pointer">
                Upload CSV
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-red-200 p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
          <AlertCircle className="text-red-500" size={20} />
          Danger Zone
        </h3>
        <div className="flex items-start gap-4 p-4 bg-red-50 rounded-lg">
          <div className="p-2 bg-red-100 rounded-lg">
            <Trash2 className="text-red-600" size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-medium text-slate-800 mb-1">Clear All Data</h4>
            <p className="text-sm text-slate-600 mb-3">
              Permanently delete all your data. This action cannot be undone.
            </p>
            <button
              onClick={handleClearData}
              className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
            >
              Clear All Data
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
        <h4 className="font-medium text-slate-800 mb-2">About CalTracker</h4>
        <p className="text-sm text-slate-600">
          CalTracker is a local-only calorie tracking application. All your data is stored in your
          browser's local storage and never sent to any server. Your privacy is our priority.
        </p>
        <p className="text-xs text-slate-500 mt-2">Version 1.0.0</p>
      </div>
    </div>
  );
}
