'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Plus, Upload, Loader } from 'lucide-react';
import { useApp } from '@/lib/AppContext';
import BillCard from '@/components/BillCard';
import Modal from '@/components/Modal';
import Toast from '@/components/Toast';

export default function BillsPage() {
  const { bills, markBillPaid, addBill, members } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    total: '',
    splitWith: members,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate upload/processing delay
    setTimeout(() => {
      const myShare = parseFloat(formData.total) / formData.splitWith.length;

      addBill({
        title: formData.title,
        total: parseFloat(formData.total),
        myShare: parseFloat(myShare.toFixed(2)),
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        splitWith: formData.splitWith,
      });

      setIsLoading(false);
      setIsModalOpen(false);
      setFormData({ title: '', total: '', splitWith: members });
      setToastMessage('Bill added and housemates notified!');
      setShowToast(true);
    }, 1000);
  };

  const handleMemberToggle = (member) => {
    if (formData.splitWith.includes(member)) {
      setFormData({
        ...formData,
        splitWith: formData.splitWith.filter(m => m !== member),
      });
    } else {
      setFormData({
        ...formData,
        splitWith: [...formData.splitWith, member],
      });
    }
  };

  const handleMarkPaid = (billId) => {
    markBillPaid(billId);
    setToastMessage('Bill marked as paid!');
    setShowToast(true);
  };

  const unpaidBills = bills.filter(b => b.status === 'unpaid');
  const paidBills = bills.filter(b => b.status === 'paid');

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-700 p-4 text-white">
        <div className="flex items-center gap-3">
          <Link href="/">
            <button className="hover:bg-white/20 p-2 rounded-lg transition-all">
              <ArrowLeft size={24} />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold">Bills & Expenses</h1>
            <p className="text-sm text-purple-100">Split and track payments</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Add Bill Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="w-full bg-gradient-to-r from-primary to-secondary text-white p-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-lg transition-all active:scale-95"
        >
          <Upload size={20} />
          Upload Bill
        </button>

        {/* Unpaid Bills */}
        {unpaidBills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Unpaid Bills ({unpaidBills.length})
            </h2>
            <div className="space-y-3">
              {unpaidBills.map((bill) => (
                <BillCard
                  key={bill.id}
                  bill={bill}
                  onMarkPaid={handleMarkPaid}
                />
              ))}
            </div>
          </div>
        )}

        {/* Paid Bills */}
        {paidBills.length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">
              Paid Bills ({paidBills.length})
            </h2>
            <div className="space-y-3">
              {paidBills.map((bill) => (
                <BillCard
                  key={bill.id}
                  bill={bill}
                  onMarkPaid={handleMarkPaid}
                />
              ))}
            </div>
          </div>
        )}

        {bills.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No bills yet. Upload your first bill!</p>
          </div>
        )}
      </div>

      {/* Add Bill Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Upload New Bill"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bill Name
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
              placeholder="e.g., Electricity - Nov"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Total Amount ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.total}
              onChange={(e) => setFormData({ ...formData, total: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent text-gray-900 bg-white"
              placeholder="0.00"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Split With
            </label>
            <div className="space-y-2">
              {members.map((member) => (
                <label
                  key={member}
                  className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={formData.splitWith.includes(member)}
                    onChange={() => handleMemberToggle(member)}
                    className="w-4 h-4 text-primary rounded accent-primary"
                  />
                  <span className="!text-gray-900">{member}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Receipt Proof
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary transition-all cursor-pointer">
              <Upload className="mx-auto text-gray-400 mb-2" size={32} />
              <p className="text-sm text-gray-600">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-gray-400 mt-1">PNG, JPG, PDF up to 10MB</p>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading || formData.splitWith.length === 0}
            className="w-full bg-gradient-to-r from-primary to-primary-dark text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader className="animate-spin" size={20} />
                Processing...
              </>
            ) : (
              <>
                <Plus size={20} />
                Add Bill
              </>
            )}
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
