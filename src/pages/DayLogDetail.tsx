// import { useState } from 'react';
// import { ArrowLeft, Plus, Trash2, CreditCard as Edit2, Check, X } from 'lucide-react';
// import { useStore } from '../store/useStore';
// import { FoodEntry } from '../types';

// import foodDatabase from '../data/foodDatabase.json';
// import { findBestMatch } from '../utils/searchFood';

// export function DayLogDetail() {
//   const {
//     selectedDayLogId,
//     dayLogs,
//     foodEntries,
//     addFoodEntry,
//     updateFoodEntry,
//     deleteFoodEntry,
//     setSelectedDayLog,
//   } = useStore();

//   const [newFood, setNewFood] = useState({
//     name: '',
//     quantity: 1,
//     unit: 'g' as const,
//     caloriesPerUnit: 0,
//   });
//   const [editingId, setEditingId] = useState<string | null>(null);
//   const [editValues, setEditValues] = useState<Partial<FoodEntry>>({});
//   const [isSearching, setIsSearching] = useState(false);
//   const [apiError, setApiError] = useState('');

//   const currentLog = dayLogs.find((log) => log.id === selectedDayLogId);
//   const logFoodEntries = foodEntries.filter((entry) => entry.dayLogId === selectedDayLogId);

//   if (!currentLog) {
//     return (
//       <div className="max-w-4xl mx-auto text-center py-12">
//         <p className="text-slate-500">Day log not found</p>
//         <button
//           onClick={() => setSelectedDayLog(null)}
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
//         >
//           Back to Home
//         </button>
//       </div>
//     );
//   }

//   // ---------------------- CALORIE FETCH ----------------------
// const handleSearchFood = (foodName: string) => {
//   if (!foodName.trim()) return;

//   setIsSearching(true);
//   setApiError('');

//   try {
//     const match = findBestMatch(foodName, foodDatabase);

//     if (match) {
//       setNewFood((prev) => ({
//         ...prev,
//         caloriesPerUnit: match.caloriesPerUnit,
//         unit: match.unit || prev.unit,
//       }));
//     } else {
//       setApiError('Food not found. Please enter calories manually.');
//     }
//   } catch (error) {
//     console.log('Local search error:', error);
//     setApiError('Error searching food.');
//   } finally {
//     setIsSearching(false);
//   }
// };

//   // ---------------------- ADD FOOD ----------------------
//   const handleAddFood = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (newFood.name.trim() && selectedDayLogId) {
//       addFoodEntry({
//         dayLogId: selectedDayLogId,
//         name: newFood.name,
//         quantity: newFood.quantity,
//         unit: newFood.unit,
//         caloriesPerUnit: newFood.caloriesPerUnit,
//       });

//       setNewFood({
//         name: '',
//         quantity: 1,
//         unit: 'g',
//         caloriesPerUnit: 0,
//       });
//     }
//   };

//   // ---------------------- EDIT FOOD ----------------------
//   const startEditing = (entry: FoodEntry) => {
//     setEditingId(entry.id);
//     setEditValues(entry);
//   };

//   const saveEdit = () => {
//     if (editingId && editValues) {
//       updateFoodEntry(editingId, editValues);
//       setEditingId(null);
//       setEditValues({});
//     }
//   };

//   const cancelEdit = () => {
//     setEditingId(null);
//     setEditValues({});
//   };

//   // ---------------------- TOTAL CALORIES ----------------------
//   const totalCalories = logFoodEntries.reduce(
//     (sum, entry) => sum + entry.quantity * entry.caloriesPerUnit,
//     0
//   );

//   return (
//     <div className="max-w-6xl mx-auto">
//       {/* Header */}
//       <div className="mb-6">
//         <button
//           onClick={() => setSelectedDayLog(null)}
//           className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 transition-colors"
//         >
//           <ArrowLeft size={20} />
//           <span>Back to Day Logs</span>
//         </button>

//         <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <div>
//             <h2 className="text-3xl font-bold text-slate-800">{currentLog.title}</h2>
//             <p className="text-slate-500 mt-1">
//               {new Date(currentLog.date).toLocaleDateString('en-US', {
//                 weekday: 'long',
//                 month: 'long',
//                 day: 'numeric',
//                 year: 'numeric',
//               })}
//             </p>
//           </div>
//           <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl px-6 py-4 shadow-lg">
//             <p className="text-sm opacity-90">Total Calories</p>
//             <p className="text-3xl font-bold">{Math.round(totalCalories)}</p>
//           </div>
//         </div>
//       </div>

//       {/* Add Food Form */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
//         <h3 className="text-lg font-semibold text-slate-800 mb-4">Add Food Entry</h3>
//       <form
//   onSubmit={handleAddFood}
//   className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 items-end"
// >
//   {/* Food Name */}
//   <div className="md:col-span-5 sm:col-span-2">
//     <label className="text-xs text-slate-500 mb-1 block">Food Name</label>
//     <input
//       type="text"
//       value={newFood.name}
//       onChange={(e) => setNewFood({ ...newFood, name: e.target.value })}
//       onBlur={() => handleSearchFood(newFood.name)}
//       placeholder="Food name"
//       className="w-full h-11 px-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//       required
//     />
//     {apiError && <p className="text-xs text-red-500 mt-1">{apiError}</p>}
//   </div>

//   {/* Quantity */}
//   <div className="md:col-span-2">
//     <label className="text-xs text-slate-500 mb-1 block">Quantity</label>
//     <input
//       type="number"
//       value={newFood.quantity}
//       onChange={(e) =>
//         setNewFood({ ...newFood, quantity: parseFloat(e.target.value) || 0 })
//       }
//       step="0.01"
//       min="0"
//       className="w-full h-11 px-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//       required
//     />
//   </div>

//   {/* Unit */}
//   <div className="md:col-span-2">
//     <label className="text-xs text-slate-500 mb-1 block">Unit</label>
//     <select
//       value={newFood.unit}
//       onChange={(e) => setNewFood({ ...newFood, unit: e.target.value as any })}
//       className="w-full h-11 px-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//     >
//       <option value="g">grams (g)</option>
//       <option value="ml">milliliters (ml)</option>
//       <option value="pieces">pieces</option>
//     </select>
//   </div>

//   {/* Calories */}
//   <div className="md:col-span-2">
//     <label className="text-xs text-slate-500 mb-1 block">Cal / Unit</label>
//     <input
//       type="number"
//       value={newFood.caloriesPerUnit}
//       onChange={(e) =>
//         setNewFood({
//           ...newFood,
//           caloriesPerUnit: parseFloat(e.target.value) || 0,
//         })
//       }
//       step="0.01"
//       min="0"
//       className="w-full h-11 px-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
//       required
//     />
//   </div>

//   {/* Add Button */}
//   <div className="md:col-span-1 flex justify-end">
//     <button
//       type="submit"
//       disabled={isSearching}
//       className="h-11 w-full md:w-11 flex items-center justify-center bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
//     >
//       <Plus size={20} />
//     </button>
//   </div>
// </form>
//         {isSearching && <p className="text-sm text-blue-600 mt-2">Searching nutrition database...</p>}
//       </div>

//       {/* Food Entries Table */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead className="bg-slate-50 border-b border-slate-200">
//               <tr>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Food Name</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Quantity</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Unit</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Cal/Unit</th>
//                 <th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">Total Cal</th>
//                 <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="divide-y divide-slate-100">
//               {logFoodEntries.length === 0 ? (
//                 <tr>
//                   <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
//                     No food entries yet. Add your first entry above.
//                   </td>
//                 </tr>
//               ) : (
//                 logFoodEntries.map((entry) => {
//                   const isEditing = editingId === entry.id;
//                   return (
//                     <tr key={entry.id} className="hover:bg-slate-50">
//                       <td className="px-4 py-3">
//                         {isEditing ? (
//                           <input
//                             type="text"
//                             value={editValues.name || ''}
//                             onChange={(e) => setEditValues({ ...editValues, name: e.target.value })}
//                             className="w-full px-2 py-1 border border-slate-300 rounded"
//                           />
//                         ) : (
//                           <span className="text-slate-800">{entry.name}</span>
//                         )}
//                       </td>
//                       <td className="px-4 py-3">
//                         {isEditing ? (
//                           <input
//                             type="number"
//                             value={editValues.quantity || 0}
//                             onChange={(e) =>
//                               setEditValues({ ...editValues, quantity: parseFloat(e.target.value) || 0 })
//                             }
//                             step="0.01"
//                             className="w-20 px-2 py-1 border border-slate-300 rounded"
//                           />
//                         ) : (
//                           <span className="text-slate-700">{entry.quantity}</span>
//                         )}
//                       </td>
//                       <td className="px-4 py-3">
//                         {isEditing ? (
//                           <select
//                             value={editValues.unit || 'g'}
//                             onChange={(e) => setEditValues({ ...editValues, unit: e.target.value as any })}
//                             className="px-2 py-1 border border-slate-300 rounded"
//                           >
//                             <option value="g">g</option>
//                             <option value="ml">ml</option>
//                             <option value="pieces">pieces</option>
//                           </select>
//                         ) : (
//                           <span className="text-slate-600">{entry.unit}</span>
//                         )}
//                       </td>
//                       <td className="px-4 py-3">
//                         {isEditing ? (
//                           <input
//                             type="number"
//                             value={editValues.caloriesPerUnit || 0}
//                             onChange={(e) =>
//                               setEditValues({
//                                 ...editValues,
//                                 caloriesPerUnit: parseFloat(e.target.value) || 0,
//                               })
//                             }
//                             step="0.01"
//                             className="w-20 px-2 py-1 border border-slate-300 rounded"
//                           />
//                         ) : (
//                           <span className="text-slate-700">{entry.caloriesPerUnit}</span>
//                         )}
//                       </td>
//                       <td className="px-4 py-3">
//                         <span className="font-semibold text-blue-600">
//                           {Math.round(entry.quantity * entry.caloriesPerUnit)}
//                         </span>
//                       </td>
//                       <td className="px-4 py-3">
//                         <div className="flex items-center justify-center gap-2">
//                           {isEditing ? (
//                             <>
//                               <button
//                                 onClick={saveEdit}
//                                 className="p-1 text-green-600 hover:text-green-700"
//                               >
//                                 <Check size={18} />
//                               </button>
//                               <button
//                                 onClick={cancelEdit}
//                                 className="p-1 text-slate-400 hover:text-slate-600"
//                               >
//                                 <X size={18} />
//                               </button>
//                             </>
//                           ) : (
//                             <>
//                               <button
//                                 onClick={() => startEditing(entry)}
//                                 className="p-1 text-blue-600 hover:text-blue-700"
//                               >
//                                 <Edit2 size={18} />
//                               </button>
//                               <button
//                                 onClick={() => {
//                                   if (confirm('Delete this food entry?')) {
//                                     deleteFoodEntry(entry.id);
//                                   }
//                                 }}
//                                 className="p-1 text-red-500 hover:text-red-600"
//                               >
//                                 <Trash2 size={18} />
//                               </button>
//                             </>
//                           )}
//                         </div>
//                       </td>
//                     </tr>
//                   );
//                 })
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from 'react';
import { ArrowLeft, Plus, Trash2, CreditCard as Edit2, Check, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { FoodEntry } from '../types';

import foodDatabase from '../data/foodDatabase.json';
import { findBestMatch } from '../utils/searchFood';

export function DayLogDetail() {
  const {
    selectedDayLogId,
    dayLogs,
    foodEntries,
    addFoodEntry,
    updateFoodEntry,
    deleteFoodEntry,
    setSelectedDayLog,
  } = useStore();

  const [newFood, setNewFood] = useState({
    name: '',
    quantity: 1,
    unit: 'g' as const,
    caloriesPerUnit: 0,
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<Partial<FoodEntry>>({});
  const [isSearching, setIsSearching] = useState(false);
  const [apiError, setApiError] = useState('');

  const currentLog = dayLogs.find((log) => log.id === selectedDayLogId);
  const logFoodEntries = foodEntries.filter(
    (entry) => entry.dayLogId === selectedDayLogId
  );

  if (!currentLog) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <p className="text-slate-500">Day log not found</p>
        <button
          onClick={() => setSelectedDayLog(null)}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Back to Home
        </button>
      </div>
    );
  }

  // ---------------------- CALORIE FETCH ----------------------
  const handleSearchFood = (foodName: string) => {
    if (!foodName.trim()) return;

    setIsSearching(true);
    setApiError('');

    try {
      console.log("Searching:", foodName);

      const match = findBestMatch(foodName, foodDatabase);

      console.log("Match:", match);

      if (match) {
        setNewFood((prev) => ({
          ...prev,
          caloriesPerUnit: match.caloriesPerUnit,
          unit: match.unit || prev.unit,
        }));
      } else {
        setApiError('Food not found. Please enter calories manually.');
      }
    } catch (error) {
      console.log('Local search error:', error);
      setApiError('Error searching food.');
    } finally {
      setIsSearching(false);
    }
  };

  // ---------------------- ADD FOOD ----------------------
  const handleAddFood = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newFood.name.trim() || !selectedDayLogId) return;

    let calories = newFood.caloriesPerUnit;

    if (calories === 0) {
      console.log("Calories missing, performing lookup before add...");

      try {
        const match = findBestMatch(newFood.name, foodDatabase);
        console.log("Match during add:", match);

        if (match) {
          calories = match.caloriesPerUnit;
        } else {
          console.log("No match found during add");
        }
      } catch (error) {
        console.log("Error during fallback lookup:", error);
      }
    }

    addFoodEntry({
      dayLogId: selectedDayLogId,
      name: newFood.name,
      quantity: newFood.quantity,
      unit: newFood.unit,
      caloriesPerUnit: calories,
    });

    setNewFood({
      name: '',
      quantity: 1,
      unit: 'g',
      caloriesPerUnit: 0,
    });
  };

  // ---------------------- EDIT FOOD ----------------------
  const startEditing = (entry: FoodEntry) => {
    setEditingId(entry.id);
    setEditValues(entry);
  };

  const saveEdit = () => {
    if (editingId && editValues) {
      updateFoodEntry(editingId, editValues);
      setEditingId(null);
      setEditValues({});
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValues({});
  };

  // ---------------------- TOTAL CALORIES ----------------------
  const totalCalories = logFoodEntries.reduce(
    (sum, entry) => sum + entry.quantity * entry.caloriesPerUnit,
    0
  );

  // ---------------------- SUGGESTIONS ----------------------
  const suggestions = foodDatabase
    .filter((item) =>
      item.name.toLowerCase().includes(newFood.name.toLowerCase())
    )
    .slice(0, 5);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <button
          onClick={() => setSelectedDayLog(null)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 transition-colors"
        >
          <ArrowLeft size={20} />
          <span>Back to Day Logs</span>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              {currentLog.title}
            </h2>
            <p className="text-slate-500 mt-1">
              {new Date(currentLog.date).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </p>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl px-6 py-4 shadow-lg">
            <p className="text-sm opacity-90">Total Calories</p>
            <p className="text-3xl font-bold">
              {Math.round(totalCalories)}
            </p>
          </div>
        </div>
      </div>

      {/* Add Food Form */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">
          Add Food Entry
        </h3>

        <form
          onSubmit={handleAddFood}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-3 items-end"
        >
          <div className="md:col-span-5 sm:col-span-2 relative">
            <label className="text-xs text-slate-500 mb-1 block">
              Food Name
            </label>

            <input
              type="text"
              value={newFood.name}
              onChange={(e) =>
                setNewFood({ ...newFood, name: e.target.value })
              }
              onBlur={() => handleSearchFood(newFood.name)}
              className="w-full h-11 px-4 border border-slate-300 rounded-lg"
              required
            />

            {/* ✅ DROPDOWN */}
            {newFood.name && suggestions.length > 0 && (
              <div className="absolute z-20 bg-white border border-slate-300 w-full mt-1 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                {suggestions.map((item, index) => (
                  <div
                    key={index}
                    onMouseDown={() => {
                      console.log("Selected:", item);
                      setNewFood((prev) => ({
                        ...prev,
                        name: item.name,
                        caloriesPerUnit: item.caloriesPerUnit,
                        unit: item.unit || prev.unit,
                      }));
                    }}
                    className="px-4 py-2 hover:bg-blue-100 cursor-pointer text-sm"
                  >
                    {item.name}
                  </div>
                ))}
              </div>
            )}

            {apiError && (
              <p className="text-xs text-red-500 mt-1">{apiError}</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="text-xs text-slate-500 mb-1 block">
              Quantity
            </label>
            <input
              type="number"
              value={newFood.quantity}
              onChange={(e) =>
                setNewFood({
                  ...newFood,
                  quantity: parseFloat(e.target.value) || 0,
                })
              }
              step="0.01"
              className="w-full h-11 px-3 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-xs text-slate-500 mb-1 block">
              Unit
            </label>
            <select
              value={newFood.unit}
              onChange={(e) =>
                setNewFood({ ...newFood, unit: e.target.value as any })
              }
              className="w-full h-11 px-3 border border-slate-300 rounded-lg"
            >
              <option value="g">g</option>
              <option value="ml">ml</option>
              <option value="pieces">pieces</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="text-xs text-slate-500 mb-1 block">
              Cal / Unit
            </label>
            <input
              type="number"
              value={newFood.caloriesPerUnit}
              onChange={(e) =>
                setNewFood({
                  ...newFood,
                  caloriesPerUnit:
                    parseFloat(e.target.value) || 0,
                })
              }
              step="0.01"
              className="w-full h-11 px-3 border border-slate-300 rounded-lg"
            />
          </div>

          <div className="md:col-span-1 flex justify-end">
            <button
              type="submit"
              className="h-11 w-full md:w-11 flex items-center justify-center bg-blue-600 text-white rounded-lg"
            >
              <Plus size={20} />
            </button>
          </div>
        </form>
      </div>

      {/* TABLE (UNCHANGED) */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b">
              <tr>
                <th className="px-4 py-3 text-left">Food</th>
                <th className="px-4 py-3 text-left">Qty</th>
                <th className="px-4 py-3 text-left">Unit</th>
                <th className="px-4 py-3 text-left">Cal/Unit</th>
                <th className="px-4 py-3 text-left">Total</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {logFoodEntries.map((entry) => {
                const isEditing = editingId === entry.id;

                return (
                  <tr key={entry.id}>
                    <td className="px-4 py-3">
                      {isEditing ? (
                        <input
                          value={editValues.name || ''}
                          onChange={(e) =>
                            setEditValues({ ...editValues, name: e.target.value })
                          }
                        />
                      ) : (
                        entry.name
                      )}
                    </td>

                    <td className="px-4 py-3">
                      {isEditing ? (
                        <input
                          type="number"
                          value={editValues.quantity || 0}
                          onChange={(e) =>
                            setEditValues({
                              ...editValues,
                              quantity: parseFloat(e.target.value) || 0,
                            })
                          }
                        />
                      ) : (
                        entry.quantity
                      )}
                    </td>

                    <td className="px-4 py-3">{entry.unit}</td>

                    <td className="px-4 py-3">
                      {entry.caloriesPerUnit}
                    </td>

                    <td className="px-4 py-3 font-semibold">
                      {Math.round(entry.quantity * entry.caloriesPerUnit)}
                    </td>

                    <td className="px-4 py-3 text-center flex gap-2 justify-center">
                      <button onClick={() => startEditing(entry)}>
                        <Edit2 size={16} />
                      </button>
                      <button onClick={() => deleteFoodEntry(entry.id)}>
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}