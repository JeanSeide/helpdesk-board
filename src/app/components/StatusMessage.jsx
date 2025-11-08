'use client';

const StatusMessage = ({ loading, error, isEmpty }) => {
  if (loading) {
    return (
      <div className="p-6 text-center text-xl font-semibold text-indigo-600 bg-indigo-50 rounded-lg shadow">
        ⏳ Loading tickets...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-xl font-semibold text-red-600 bg-red-50 rounded-lg shadow">
        ⚠️ {error}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="p-6 text-center text-xl font-semibold text-gray-600 bg-gray-50 rounded-lg shadow">
        📪 No tickets match your current filters.
      </div>
    );
  }

  return null;
};

export default StatusMessage;