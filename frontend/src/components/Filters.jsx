const COLORS = ['', 'red', 'orange', 'yellow', 'green', 'blue', 'purple'];

export default function Filters({ filters, onChange }) {
  const handleChange = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  const handleClear = () => {
    onChange({ name: '', color: '', in_season: '' });
  };

  const hasActiveFilters = filters.name || filters.color || filters.in_season !== '';

  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 mb-6">
      <div className="flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search by Name</label>
          <input
            type="text"
            value={filters.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="e.g. app, berry, man..."
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div className="min-w-[150px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">Color</label>
          <select
            value={filters.color}
            onChange={(e) => handleChange('color', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          >
            {COLORS.map((color) => (
              <option key={color} value={color}>
                {color ? color.charAt(0).toUpperCase() + color.slice(1) : 'All Colors'}
              </option>
            ))}
          </select>
        </div>

        <div className="min-w-[150px]">
          <label className="block text-sm font-medium text-gray-700 mb-1">In Season</label>
          <select
            value={filters.in_season}
            onChange={(e) => handleChange('in_season', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
          >
            <option value="">All</option>
            <option value="true">In Season</option>
            <option value="false">Off Season</option>
          </select>
        </div>

        {hasActiveFilters && (
          <button
            onClick={handleClear}
            className="px-4 py-2 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50 cursor-pointer"
          >
            Clear Filters
          </button>
        )}
      </div>
    </div>
  );
}
