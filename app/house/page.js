'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Edit, Plus, Check, X } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import MemberRow from '@/components/MemberRow';
import Toast from '@/components/Toast';

export default function HousePage() {
  const { houseName, setHouseName, members, addMember, removeMember } = useApp();
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(houseName);
  const [newMemberName, setNewMemberName] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleUpdateName = () => {
    if (tempName.trim()) {
      setHouseName(tempName.trim());
      setIsEditingName(false);
      setToastMessage('House name updated!');
      setShowToast(true);
    }
  };

  const handleCancelEdit = () => {
    setTempName(houseName);
    setIsEditingName(false);
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    const name = newMemberName.trim();

    if (name) {
      if (members.includes(name)) {
        setToastMessage('Member already exists!');
        setShowToast(true);
      } else {
        addMember(name);
        setNewMemberName('');
        setToastMessage(`${name} added to the house!`);
        setShowToast(true);
      }
    }
  };

  const handleRemoveMember = (name) => {
    removeMember(name);
    setToastMessage(`${name} removed from the house`);
    setShowToast(true);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-500 to-cyan-700 p-4 text-white">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="hover:bg-white/20 p-2 rounded-lg transition-all">
              <ArrowLeft size={24} />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">House Management</h1>
            <p className="text-sm text-cyan-100">Manage your household</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-6">
        {/* House Name Section */}
        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border-2 border-purple-200">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">HOUSE NAME</h2>

          {isEditingName ? (
            <div className="space-y-3">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="w-full px-4 py-2 border-2 border-primary rounded-lg text-lg font-bold focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
                placeholder="Enter house name"
                autoFocus
              />
              <div className="flex gap-2">
                <button
                  onClick={handleUpdateName}
                  className="flex-1 bg-gradient-to-r from-primary to-primary-dark text-white py-2 rounded-lg font-semibold hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                  <Check size={18} />
                  Save
                </button>
                <button
                  onClick={handleCancelEdit}
                  className="px-4 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all active:scale-95"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                {houseName}
              </h3>
              <button
                onClick={() => setIsEditingName(true)}
                className="bg-white text-primary p-2 rounded-lg hover:bg-purple-50 transition-all active:scale-95"
              >
                <Edit size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Members Section */}
        <div>
          <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
            Housemates
            <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
              {members.length}
            </span>
          </h2>

          <div className="space-y-3 mb-4">
            {members.map((member) => (
              <MemberRow
                key={member}
                name={member}
                onRemove={handleRemoveMember}
              />
            ))}
          </div>

          {/* Add Member Form */}
          <form onSubmit={handleAddMember} className="flex gap-2">
            <input
              type="text"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
              placeholder="Enter name..."
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-primary to-primary-dark text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all active:scale-95 flex items-center gap-2"
            >
              <Plus size={20} />
              Add
            </button>
          </form>
        </div>

        {/* House Stats */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-4">
          <h2 className="text-sm font-semibold text-gray-600 mb-3">QUICK STATS</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{members.length}</p>
              <p className="text-sm text-gray-600">Members</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-pink-500">
                {new Date().toLocaleDateString('en-US', { month: 'short' })}
              </p>
              <p className="text-sm text-gray-600">Current Month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
