# Bill Splitter Lite 💰

A modern, responsive bill splitting application built with React and JavaScript.

## Features ✨

- ✅ **Participant Management** - Add friends manually or from contacts
- ✅ **Expense Tracking** - Track who paid what
- ✅ **Dual Split Modes**
  - **Interactive Slider** - Visual sliders with lock/unlock functionality
  - **Custom Split** - Manual input with smart auto-fill
- ✅ **Settlement Optimization** - Minimizes number of transactions
- ✅ **Split Breakdown** - Detailed table showing who owes whom
- ✅ **Payment Tracking** - Mark settlements as paid
- ✅ **Responsive Design** - Works on mobile, tablet, and desktop

## Tech Stack 🛠️

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - Component library
- **Lucide React** - Icons
- **Sonner** - Toast notifications

## Getting Started 🚀

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn


## Project Structure 📁

```
bill-splitter-lite/
├── components/           # Feature components
│   ├── Header.jsx
│   ├── ParticipantCard.jsx
│   ├── ExpenseCard.jsx
│   ├── SplitTypeToggle.jsx
│   ├── CustomSplitInput.jsx
│   ├── InteractiveSplitSlider.jsx
│   ├── ContactsDialog.jsx
│   ├── SettlementTracker.jsx
│   ├── SplitBreakdownTable.jsx
│   ├── ResultRow.jsx
│   └── ui/              # shadcn/ui components
├── lib/
│   └── utils.js         # Utility functions
├── styles/
│   └── globals.css      # Global styles
├── App.jsx              # Main app component
├── main.jsx             # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
└── vite.config.js       # Vite configuration
```

## Usage Guide 📖

### 1. Add Participants
- Enter names manually or select from contacts
- Each participant gets a unique color

### 2. Add Expenses
- Select who paid
- Enter the amount
- Add optional description

### 3. Choose Split Method

**Interactive Slider:**
- Drag sliders to adjust amounts
- Lock individual amounts
- Others adjust automatically

**Custom Split:**
- Enter amounts manually
- Auto-fill for last participant

### 4. Calculate Split
- See detailed breakdown table
- View optimized settlements
- Track payment progress


## Contributing 🤝

Contributions are welcome! Feel free to open issues or submit pull requests.

## License 📄

This project is open source and available under the MIT License.

