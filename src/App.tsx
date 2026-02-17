import { useState } from 'react';
import { LayoutGrid, Network } from 'lucide-react';
import GridView from './components/GridView';
import TreeView from './components/TreeView';

interface PopulationData {
  'ID Nation': string;
  Nation: string;
  'ID Year': number;
  Year: string;
  Population: number;
  'Slug Nation': string;
}

type ViewType = 'grid' | 'tree';

function App() {
  const [data, setData] = useState<PopulationData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<ViewType>('grid');
  const [dataFetched, setDataFetched] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

      if (!supabaseUrl || !supabaseAnonKey) {
        throw new Error('Supabase configuration is missing');
      }

      const response = await fetch(
        `${supabaseUrl}/functions/v1/fetch-population-data`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${supabaseAnonKey}`,
            'Content-Type': 'application/json',
          },
        }
      );

      const result = await response.json();

      if (result.error) {
        throw new Error(result.error);
      }

      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }

      setData(result.data || []);
      setDataFetched(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-800 mb-2">
              US Population Data Explorer
            </h1>
            <p className="text-slate-600">
             
            </p>
          </header>

          <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <button
                onClick={fetchData}
                disabled={loading}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Loading...
                  </>
                ) : (
                  'Fetch Population Data'
                )}
              </button>

              {dataFetched && (
                <div className="flex gap-2 bg-slate-100 rounded-lg p-1">
                  <button
                    onClick={() => setView('grid')}
                    className={`px-4 py-2 rounded-md font-medium transition-all duration-200 flex items-center gap-2 ${
                      view === 'grid'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <LayoutGrid size={18} />
                    Grid View
                  </button>
                  <button
                    onClick={() => setView('tree')}
                    className={`px-4 py-2 rounded-md font-medium transition-all duration-200 flex items-center gap-2 ${
                      view === 'tree'
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-slate-600 hover:text-slate-800'
                    }`}
                  >
                    <Network size={18} />
                    Tree View
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                <strong>Error:</strong> {error}
              </div>
            )}
          </div>

          {dataFetched && data.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              {view === 'grid' ? (
                <GridView data={data} />
              ) : (
                <TreeView data={data} />
              )}
            </div>
          )}

          {dataFetched && data.length === 0 && !loading && (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center text-slate-600">
              No data available
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
