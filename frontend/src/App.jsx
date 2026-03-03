import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchFruits } from './api/fruitApi';
import Filters from './components/Filters';
import FruitList from './components/FruitList';

function App() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [fruits, setFruits] = useState([]);
  const [loading, setLoading] = useState(true);

  const filters = {
    name: searchParams.get('name') || '',
    color: searchParams.get('color') || '',
    in_season: searchParams.get('in_season') ?? '',
  };

  const loadFruits = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchFruits(filters);
      setFruits(data);
    } catch (err) {
      console.error('Failed to fetch fruits:', err);
    } finally {
      setLoading(false);
    }
  }, [searchParams.toString()]);

  useEffect(() => {
    loadFruits();
  }, [loadFruits]);

  const handleFilterChange = (newFilters) => {
    const params = new URLSearchParams();
    if (newFilters.name) params.set('name', newFilters.name);
    if (newFilters.color) params.set('color', newFilters.color);
    if (newFilters.in_season !== '') params.set('in_season', newFilters.in_season);
    setSearchParams(params);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Fruit Market</h1>
          <p className="text-gray-500 mt-1">Browse and filter fresh fruits</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <Filters filters={filters} onChange={handleFilterChange} />

        <div className="flex justify-between items-center mb-4">
          <p className="text-sm text-gray-500">
            {loading ? 'Loading...' : `${fruits.length} fruit${fruits.length !== 1 ? 's' : ''} found`}
          </p>
        </div>

        <FruitList fruits={fruits} loading={loading} />
      </main>
    </div>
  );
}

export default App;
