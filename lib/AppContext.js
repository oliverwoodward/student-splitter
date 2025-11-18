'use client';

import { createContext, useContext, useState } from 'react';
import { initialData } from './data';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [houseName, setHouseName] = useState(initialData.houseName);
  const [members, setMembers] = useState(initialData.members);
  const [bills, setBills] = useState(initialData.bills);
  const [chores, setChores] = useState(initialData.chores);

  // Bill actions
  const markBillPaid = (billId) => {
    setBills(bills.map(bill =>
      bill.id === billId ? { ...bill, status: 'paid' } : bill
    ));
  };

  const addBill = (newBill) => {
    const bill = {
      ...newBill,
      id: Math.max(...bills.map(b => b.id), 0) + 1,
      status: 'unpaid',
    };
    setBills([bill, ...bills]);
  };

  // Chore actions
  const toggleChore = (choreId) => {
    setChores(chores.map(chore =>
      chore.id === choreId ? { ...chore, completed: !chore.completed } : chore
    ));
  };

  const addChore = (newChore) => {
    const chore = {
      ...newChore,
      id: Math.max(...chores.map(c => c.id), 0) + 1,
      completed: false,
    };
    setChores([chore, ...chores]);
  };

  // Member actions
  const addMember = (name) => {
    if (name && !members.includes(name)) {
      setMembers([...members, name]);
    }
  };

  const removeMember = (name) => {
    setMembers(members.filter(m => m !== name));
  };

  const value = {
    houseName,
    setHouseName,
    members,
    addMember,
    removeMember,
    bills,
    markBillPaid,
    addBill,
    chores,
    toggleChore,
    addChore,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
