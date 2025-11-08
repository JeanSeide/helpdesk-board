'use client';

const MyQueueSummary = ({ queuedTickets, onRemoveFromQueue, onClearQueue }) => {
  const count = queuedTickets.length;

  return (
    <div className="sticky top-6 bg-white p-4 rounded-lg shadow-xl border border-indigo-200">
      <h2 className="text-xl font-bold mb-3 text-indigo-700">My Queue ({count})</h2>

      <div className="space-y-3 min-h-[100px] max-h-96 overflow-y-auto pr-2">
        {count === 0 ? (
          <p className="text-gray-500 italic">No tickets in your queue.</p>
        ) : (
          queuedTickets.map(ticket => (
            <div key={ticket.id} className="flex justify-between items-center text-sm border-b pb-2">
              <span className="font-medium text-gray-800 line-clamp-1 pr-2">{ticket.title}</span>
              <button
                onClick={() => onRemoveFromQueue(ticket.id)}
                className="text-xs text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      {count > 0 && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={onClearQueue}
            className="w-full py-2 text-sm rounded-md bg-red-100 text-red-700 hover:bg-red-200 transition duration-150"
          >
            Clear Queue
          </button>
        </div>
      )}
    </div>
  );
};

export default MyQueueSummary;