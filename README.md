# Student Splitter

A mobile-first web application prototype for students in shared housing to manage chores and split bills.

## Features

### 📱 Dashboard
- Clean navigation with three main sections
- Modern purple-themed gradient design
- Mobile-first responsive layout

### 💰 Bills & Expenses
- View and manage household bills
- Mark bills as paid/unpaid
- Split bills among housemates
- Add new bills with receipt upload (visual only)
- Automatic share calculation
- Success notifications

### ✅ Chore Checklist
- Track household chores
- Distinguish between "My Chores" and "House Chores"
- Mark chores as complete/incomplete
- Add new chores and assign to housemates
- Real-time stats (pending vs. completed)

### 🏠 House Management
- Edit house name
- Manage housemates (add/remove)
- View household stats
- Protected "You" member (cannot be removed)

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **State Management**: React Context API
- **Language**: JavaScript

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd student-splitter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
student-splitter/
├── app/
│   ├── bills/
│   │   └── page.js          # Bills management page
│   ├── chores/
│   │   └── page.js          # Chores checklist page
│   ├── house/
│   │   └── page.js          # House management page
│   ├── layout.js            # Root layout with mobile wrapper
│   ├── page.js              # Dashboard/Home page
│   ├── providers.js         # Context provider wrapper
│   └── globals.css          # Global styles with theme
├── components/
│   ├── BillCard.js          # Bill display component
│   ├── ChoreItem.js         # Chore checkbox component
│   ├── MemberRow.js         # Housemate row component
│   ├── Modal.js             # Reusable modal component
│   └── Toast.js             # Success notification component
└── lib/
    ├── data.js              # Initial hardcoded data
    └── AppContext.js        # Global state management
```

## Features Implementation

### Data Management
- All data is hardcoded and stored in React state
- No backend or database required
- State persists during navigation (resets on page refresh)

### Visual Feedback
- 1-second loading spinner on bill upload simulation
- Toast notifications for all actions
- Smooth transitions and hover effects
- Active/pressed button states

### Mobile-First Design
- Centered mobile viewport (max-width: 28rem)
- Touch-friendly interactive elements
- Responsive layouts
- Purple/pink gradient theme

## Color Scheme

- **Primary**: Purple (#8b5cf6)
- **Secondary**: Pink (#ec4899)
- **Accent**: Cyan (#06b6d4)
- **Success**: Green (#10b981)
- **Background**: White with purple/pink gradients

## Notes

- This is a **prototype** with no backend
- All actions are simulated with local state
- File uploads are visual only
- Perfect for demonstration and user testing

## Future Enhancements

- Real backend integration
- Authentication system
- Push notifications
- Receipt OCR for automatic bill parsing
- Recurring bills and chores
- Payment integration
- Dark mode support

---

Made with 💜 for students
