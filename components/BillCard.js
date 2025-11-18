'use client';

import { DollarSign, Check } from 'lucide-react';

export default function BillCard({ bill, onMarkPaid }) {
  const isPaid = bill.status === 'paid';

  return (
    <div className={`p-4 rounded-xl border-2 transition-all ${
      isPaid
        ? 'bg-green-50 border-green-200'
        : 'bg-white border-purple-200 hover:border-purple-300'
    }`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{bill.title}</h3>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-gray-600">
              Total: <span className="font-medium">${bill.total}</span>
            </p>
            <p className="text-sm text-primary font-semibold">
              Your Share: ${bill.myShare}
            </p>
            {bill.dueDate && (
              <p className="text-xs text-gray-500">
                Due: {new Date(bill.dueDate).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>

        <div className="ml-3">
          {isPaid ? (
            <div className="bg-green-500 text-white rounded-full p-2">
              <Check size={20} />
            </div>
          ) : (
            <button
              onClick={() => onMarkPaid(bill.id)}
              className="bg-gradient-to-r from-primary to-primary-dark text-white px-4 py-2 rounded-lg font-medium hover:shadow-lg transition-all active:scale-95"
            >
              Mark Paid
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
