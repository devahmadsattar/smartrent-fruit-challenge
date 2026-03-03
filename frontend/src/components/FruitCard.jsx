const COLOR_STYLES = {
  red: 'bg-red-100 text-red-700 border-red-200',
  green: 'bg-green-100 text-green-700 border-green-200',
  yellow: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  orange: 'bg-orange-100 text-orange-700 border-orange-200',
  purple: 'bg-purple-100 text-purple-700 border-purple-200',
  blue: 'bg-blue-100 text-blue-700 border-blue-200',
};

const COLOR_DOT = {
  red: 'bg-red-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  orange: 'bg-orange-500',
  purple: 'bg-purple-500',
  blue: 'bg-blue-500',
};

export default function FruitCard({ fruit }) {
  const colorClass = COLOR_STYLES[fruit.color] || 'bg-gray-100 text-gray-700 border-gray-200';
  const dotClass = COLOR_DOT[fruit.color] || 'bg-gray-500';

  return (
    <div className={`rounded-xl border-2 p-5 transition-all hover:shadow-lg hover:-translate-y-1 ${colorClass}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold">{fruit.name}</h3>
        <span className={`w-4 h-4 rounded-full ${dotClass}`}></span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium capitalize px-3 py-1 rounded-full bg-white/50">
          {fruit.color}
        </span>

        <span className={`text-sm font-medium px-3 py-1 rounded-full ${
          fruit.in_season
            ? 'bg-green-500 text-white'
            : 'bg-gray-400 text-white'
        }`}>
          {fruit.in_season ? 'In Season' : 'Off Season'}
        </span>
      </div>
    </div>
  );
}
