'use client';

import { priorityOrder } from '../lib/severity';

const PriorityFilter = ({ value, onChange }) => {
  const priorities = ['All', ...Object.keys(priorityOrder)];

  return (
    <div className="flex items-center space-x-2">
      <label htmlFor="priority-filter" className="text-sm font-medium text-gray-700">
        Priority:
      </label>
      <select
        id="priority-filter"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
      >
        {priorities.map(priority => (
          <option key={priority} value={priority}>
            {priority}
          </option>
        ))}
      </select>
    </div>
  );
};

export default PriorityFilter;