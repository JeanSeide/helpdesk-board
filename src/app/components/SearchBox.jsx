'use client';

const SearchBox = ({ value, onChange }) => {
  return (
    <div className="flex items-center space-x-2 flex-grow">
      <label htmlFor="search-box" className="text-sm font-medium text-gray-700 sr-only">
        Search:
      </label>
      <input
        id="search-box"
        type="text"
        placeholder="Search by keyword (title/description)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm p-2 border"
      />
    </div>
  );
};

export default SearchBox;