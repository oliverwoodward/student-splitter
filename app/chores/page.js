'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import ChoreItem from '@/components/ChoreItem';
import Modal from '@/components/Modal';
import Toast from '@/components/Toast';

export default function ChoresPage() {
  const { chores, toggleChore, addChore, members } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    assignee: 'You',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addChore({
      title: formData.title,
      assignee: formData.assignee,
      dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    });

    setIsModalOpen(false);
    setFormData({ title: '', assignee: 'You' });
    setToastMessage('Chore added successfully!');
    setShowToast(true);
  };

  const handleToggle = (choreId) => {
    toggleChore(choreId);
    const chore = chores.find(c => c.id === choreId);
    if (chore) {
      setToastMessage(
        chore.completed ? 'Chore marked as incomplete' : 'Chore completed! 🎉'
      );
      setShowToast(true);
    }
  };

  const myChores = chores.filter(c => c.assignee === 'You');
  const otherChores = chores.filter(c => c.assignee !== 'You');
  const pendingChores = chores.filter(c => !c.completed);
  const completedChores = chores.filter(c => c.completed);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-500 to-pink-700 p-4 text-white">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="hover:bg-white/20 p-2 rounded-lg transition-all">
              <ArrowLeft size={24} />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Chore Checklist</h1>
            <p className="text-sm text-pink-100">Keep the house clean together</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Add Chore Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-gradient-to-r from-pink-500 to-pink-700 text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95"
        >
          <Plus size={20} />
          Add New Chore
        </button>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-purple-50 p-3 rounded-xl border-2 border-purple-200">
            <p className="text-sm text-gray-600">Pending</p>
            <p className="text-2xl font-bold text-purple-600">{pendingChores.length}</p>
          </div>
          <div className="bg-green-50 p-3 rounded-xl border-2 border-green-200">
            <p className="text-sm text-gray-600">Completed</p>
            <p className="text-2xl font-bold text-green-600">{completedChores.length}</p>
          </div>
        </div>

        {/* My Chores */}
        {myChores.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
              My Chores
              <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
                {myChores.filter(c => !c.completed).length}
              </span>
            </h2>
            <div className="space-y-3">
              {myChores.map((chore) => (
                <ChoreItem
                  key={chore.id}
                  chore={chore}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          </div>
        )}

        {/* House Chores */}
        {otherChores.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              House Chores
            </h2>
            <div className="space-y-3">
              {otherChores.map((chore) => (
                <ChoreItem
                  key={chore.id}
                  chore={chore}
                  onToggle={handleToggle}
                />
              ))}
            </div>
          </div>
        )}

        {chores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No chores yet. Add your first chore!</p>
          </div>
        )}
      </div>

      {/* Add Chore Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add New Chore"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Chore Name
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
              placeholder="e.g., Clean the kitchen"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Assign To
            </label>
            <select
              value={formData.assignee}
              onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
            >
              {members.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-pink-500 to-pink-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Add Chore
          </button>
        </form>
      </Modal>

      {/* Toast */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  );
}
