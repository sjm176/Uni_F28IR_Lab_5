import { useState } from 'react';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
}

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await fetch(`http://localhost:3001/api/products?query=${query}`);
    const data = await res.json();
    setResults(data);
    setLoading(false);
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Product Search</h2>
      <form onSubmit={handleSearch} className="mb-4">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search products..."
          className="border p-2 rounded w-full max-w-md"
        />
        <button type="submit" className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
          Search
        </button>
      </form>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {results.map(product => (
            <li key={product.id} className="border-b py-2">
              <h3 className="font-semibold">{product.name}</h3>
              <p>{product.description}</p>
              <p className="font-bold">
                ${product.price !== undefined && product.price !== null 
                ? Number(product.price).toFixed(2) 
                : "N/A"}
              </p>

            </li>
          ))}
          {results.length === 0 && <p>No products found.</p>}
        </ul>
      )}
    </div>
  );
}
