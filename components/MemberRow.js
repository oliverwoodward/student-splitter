'use client';

import { User, Trash2 } from 'lucide-react';

export default function MemberRow({ name, onRemove, canRemove = true }) {
  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border-2 border-purple-100 hover:border-purple-200 transition-all">
      <div className="flex items-center gap-3">
        <div className="bg-gradient-to-br from-primary to-secondary p-2 rounded-full">
          <User size={18} className="text-white" />
        </div>
        <span className={`font-medium ${
          name === 'You' ? 'text-primary' : 'text-gray-900'
        }`}>
          {name}
        </span>
      </div>

      {canRemove && name !== 'You' && (
        <button
          onClick={() => onRemove(name)}
          className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-all active:scale-95"
          aria-label={`Remove ${name}`}
        >
          <Trash2 size={18} />
        </button>
      )}
    </div>
  );
}
