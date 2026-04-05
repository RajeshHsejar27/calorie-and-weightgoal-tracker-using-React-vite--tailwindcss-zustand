# CalTracker

A modern, responsive calorie tracking application built with React and Tailwind CSS. Track your daily calorie intake and monitor your weight progress—all stored locally in your browser.

## Features

### Daily Calorie Logging
- Create and manage daily food logs with custom titles and dates
- View total calories per day at a glance
- Organize logs by date with easy navigation

### Food Entry System
- Add food entries with quantity and unit selection (grams, milliliters, pieces)
- Automatic calorie lookup via custom predefined json library for over 250 common food items with manual entry fallback
- Inline editing of all food entry fields
- Real-time calorie calculation and totals
- Delete entries with confirmation

### Dynamic Calorie Calculation
- Instant calorie totals: quantity × calories per unit
- Live updates across the entire app
- Total daily calories prominently displayed

### Weight Tracking & Progress
- Log weight entries with dates
- Set and track target weight goals
- View progress percentage toward your goal
- See weight changes between entries
- Visual progress bar with real-time calculations

### Data Management
- **Export**: Download all your data as CSV for backup
- **Import**: Upload CSV files to restore or merge data
- **Local Storage**: All data persists in browser storage—no server required
- **Privacy**: Complete local-only operation, zero data transmission

### Responsive Design
- Mobile-first design with bottom navigation
- Desktop sidebar navigation
- Optimized layouts for all screen sizes (mobile, tablet, desktop)
- Smooth transitions and intuitive UX

## Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **State Management**: Zustand 5.0
- **Icons**: Lucide React 0.344
- **Typography**: Shelter Coffee Font
- **Storage**: Browser LocalStorage (no backend required)

## Project Structure

```
src/
├── components/
│   └── Layout.tsx              # Navigation and layout wrapper
├── pages/
│   ├── Home.tsx               # Day logs list view
│   ├── DayLogDetail.tsx        # Food entries management
│   ├── Progress.tsx            # Weight tracking
│   └── Settings.tsx            # Data import/export
├── store/
│   └── useStore.ts            # Zustand state management
├── types.ts                    # TypeScript interfaces
├── index.css                   # Global styles and font imports
├── App.tsx                     # Main app component
└── main.tsx                    # Entry point
```

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Usage

### Creating a Day Log
1. Click "New Day Log" on the Home page
2. Enter a title (e.g., "Day 1 - June 1") and select a date
3. Click "Create"

### Adding Food Entries
1. Open a day log from the Home page
2. Enter food name in the "Add Food Entry" form
3. The app automatically searches for nutritional data
4. Enter quantity and select unit (grams, ml, or pieces)
5. Calories per unit will auto-populate if found, or enter manually
6. Click "+" to add the entry

### Editing Food Entries
1. Click the edit icon next to any food entry
2. Modify any field inline
3. Click the checkmark to save or X to cancel

### Tracking Weight
1. Go to the Progress page
2. Set your target weight (optional but recommended)
3. Add weight entries with dates
4. View your progress percentage and weight changes

### Exporting Data
1. Go to Settings
2. Click "Download CSV"
3. Your data is saved as a `.csv` file for backup

### Importing Data
1. Go to Settings
2. Click "Upload CSV"
3. Select a previously exported CSV file
4. Choose to replace or merge data

## Features in Detail

### Nutrition API Integration
CalTrack uses the OpenFoodFacts API to automatically fetch calorie information. If the API is unavailable, you can manually enter calorie values.

### Smart Calculations
- Food calorie totals: `quantity × calories_per_unit`
- Daily totals: Sum of all food entries
- Progress percentage: `(total_progress - current_difference) / total_progress × 100`

### Data Persistence
All data is stored in the browser's `localStorage`. Data persists across:
- Browser refreshes
- Closing and reopening the browser
- Device restarts

**Note**: Data is device-specific. Clearing browser storage or switching devices will result in data loss (but CSV exports allow backup and recovery).

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- All modern mobile browsers

## Design Features

- **Clean UI**: Minimalist design with rounded corners and soft shadows
- **Typography**: Elegant Shelter Coffee font for branding
- **Color Scheme**: Blue primary with slate neutrals
- **Responsive**: Adapts seamlessly from mobile to desktop
- **Accessibility**: High contrast text for readability

## Privacy & Security

CalTracker is designed with privacy as a core principle:
- ✓ No user accounts or authentication required
- ✓ No data sent to servers
- ✓ All processing happens locally in your browser
- ✓ You maintain 100% control of your data
- ✓ Export data anytime for backup

## Known Limitations

- Data is specific to each device/browser
- Clearing browser storage will delete all data
- Nutrition API may occasionally be unavailable

## Future Enhancements

- Line chart visualization for weight trends
- Nutritional macros (protein, carbs, fat) tracking
- Meal templates and favorites
- Dark mode
- Data sync across devices

## Version

1.0.0

## License

MIT

## Support

For issues, suggestions, or contributions, please refer to the project repository.

---

**CalTrack** — Track your calories. Own your data. Stay healthy.
