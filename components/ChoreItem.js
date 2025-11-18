'use client';

import { CheckCircle2, Circle } from 'lucide-react';

export default function ChoreItem({ chore, onToggle }) {
  return (
    <div
      className={`p-4 rounded-xl border-2 transition-all cursor-pointer ${
        chore.completed
          ? 'bg-green-50 border-green-200'
          : 'bg-white border-purple-200 hover:border-purple-300'
      }`}
      onClick={() => onToggle(chore.id)}
    >
      <div className="flex items-center gap-3">
        <div className="flex-shrink-0">
          {chore.completed ? (
            <CheckCircle2 className="text-green-500" size={24} />
          ) : (
            <Circle className="text-gray-300" size={24} />
          )}
        </div>

        <div className="flex-1">
          <h3
            className={`font-medium ${
              chore.completed
                ? 'text-gray-500 line-through'
                : 'text-gray-900'
            }`}
          >
            {chore.title}
          </h3>
          <div className="flex items-center gap-3 mt-1">
            <span className={`text-sm ${
              chore.assignee === 'You' ? 'text-primary font-semibold' : 'text-gray-600'
            }`}>
              {chore.assignee}
            </span>
            {chore.dueDate && (
              <span className="text-xs text-gray-500">
                Due: {new Date(chore.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
