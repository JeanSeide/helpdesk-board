'use client';

import { useMemo } from 'react';

const getPriorityClasses = (priority) => {
  switch (priority) {
    case 'Critical': return 'bg-red-600 text-white';
    case 'High': return 'bg-yellow-600 text-white';
    case 'Medium': return 'bg-blue-600 text-white';
    case 'Low': return 'bg-green-600 text-white';
    default: return 'bg-gray-400 text-gray-800';
  }
};

const formatDate = (isoString) => {
  const date = new Date(isoString);
  return date.toLocaleString('en-US', {
    month: 'numeric',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

const TicketCard = ({ ticket, isQueued, onAddToQueue }) => {
  const { id, title, description, priority, status, assignee, updatedAt } = ticket;

  const priorityClasses = useMemo(() => getPriorityClasses(priority), [priority]);
  const formattedDate = useMemo(() => formatDate(updatedAt), [updatedAt]);

  return (
    <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200 flex flex-col justify-between h-full">
      <div className="space-y-2">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <p className="text-sm text-gray-600 line-clamp-2">{description}</p>
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${priorityClasses}`}>
            Priority: {priority}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-semibold bg-gray-200 text-gray-700`}>
            Status: {status}
          </span>
        </div>
        <div className="text-xs text-gray-500 pt-2">
          <p>Assignee: **{assignee}**</p>
          <p>Updated: {formattedDate}</p>
        </div>
      </div>
      <div className="mt-4">
        <button
          onClick={() => onAddToQueue(id)}
          disabled={isQueued}
          className={`w-full py-2 rounded-md text-white font-medium transition duration-150 ${
            isQueued
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isQueued ? 'In My Queue' : 'Add to My Queue'}
        </button>
        {isQueued && (
          <p className="text-xs text-center text-indigo-600 mt-1">
            This ticket is already in your queue.
          </p>
        )}
      </div>
    </div>
  );
};

export default TicketCard;