import { useState } from 'react';
import { ChevronDown, ChevronRight, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PopulationData {
  'ID Nation': string;
  Nation: string;
  'ID Year': number;
  Year: string;
  Population: number;
  'Slug Nation': string;
}

interface TreeViewProps {
  data: PopulationData[];
}

interface DecadeGroup {
  decade: string;
  data: PopulationData[];
  avgPopulation: number;
}

function TreeView({ data }: TreeViewProps) {
  const [expandedDecades, setExpandedDecades] = useState<Set<string>>(new Set());

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  const groupByDecade = (): DecadeGroup[] => {
    const groups = new Map<string, PopulationData[]>();

    data.forEach(item => {
      const year = parseInt(item.Year);
      const decade = `${Math.floor(year / 10) * 10}s`;

      if (!groups.has(decade)) {
        groups.set(decade, []);
      }
      groups.get(decade)!.push(item);
    });

    return Array.from(groups.entries())
      .map(([decade, items]) => ({
        decade,
        data: items.sort((a, b) => parseInt(b.Year) - parseInt(a.Year)),
        avgPopulation: items.reduce((sum, item) => sum + item.Population, 0) / items.length
      }))
      .sort((a, b) => b.decade.localeCompare(a.decade));
  };

  const toggleDecade = (decade: string) => {
    const newExpanded = new Set(expandedDecades);
    if (newExpanded.has(decade)) {
      newExpanded.delete(decade);
    } else {
      newExpanded.add(decade);
    }
    setExpandedDecades(newExpanded);
  };

  const calculateChange = (current: number, previous: number): { percent: number; direction: 'up' | 'down' | 'neutral' } => {
    if (!previous) return { percent: 0, direction: 'neutral' };
    const percent = ((current - previous) / previous) * 100;
    return {
      percent: Math.abs(percent),
      direction: percent > 0 ? 'up' : percent < 0 ? 'down' : 'neutral'
    };
  };

  const decadeGroups = groupByDecade();

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-slate-800">Population Data Tree View</h2>
        <p className="text-slate-600 mt-1">
          Data organized by decade - Click to expand/collapse
        </p>
      </div>

      <div className="space-y-2">
        {decadeGroups.map((group) => {
          const isExpanded = expandedDecades.has(group.decade);

          return (
            <div key={group.decade} className="border border-slate-200 rounded-lg overflow-hidden">
              <button
                onClick={() => toggleDecade(group.decade)}
                className="w-full px-6 py-4 bg-gradient-to-r from-slate-50 to-slate-100 hover:from-slate-100 hover:to-slate-200 transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="text-blue-600 transition-transform duration-200">
                    {isExpanded ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-semibold text-slate-800">
                      {group.decade}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {group.data.length} year{group.data.length !== 1 ? 's' : ''} of data
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600">Avg. Population</p>
                  <p className="text-lg font-semibold text-blue-600">
                    {formatNumber(Math.round(group.avgPopulation))}
                  </p>
                </div>
              </button>

              {isExpanded && (
                <div className="bg-white">
                  <div className="divide-y divide-slate-100">
                    {group.data.map((item, index) => {
                      const prevItem = group.data[index + 1];
                      const change = prevItem ? calculateChange(item.Population, prevItem.Population) : null;

                      return (
                        <div
                          key={`${item.Year}-${index}`}
                          className="px-6 py-4 hover:bg-slate-50 transition-colors duration-150"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                              <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center">
                                <span className="text-xl font-bold text-blue-600">
                                  {item.Year.slice(-2)}
                                </span>
                              </div>
                              <div>
                                <p className="text-lg font-semibold text-slate-800">
                                  Year {item.Year}
                                </p>
                                <p className="text-sm text-slate-600">
                                  {item.Nation}
                                </p>
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="text-2xl font-bold text-slate-800">
                                {formatNumber(item.Population)}
                              </p>
                              {change && (
                                <div className={`flex items-center justify-end gap-1 mt-1 text-sm font-medium ${
                                  change.direction === 'up' ? 'text-green-600' :
                                  change.direction === 'down' ? 'text-red-600' :
                                  'text-slate-600'
                                }`}>
                                  {change.direction === 'up' && <TrendingUp size={16} />}
                                  {change.direction === 'down' && <TrendingDown size={16} />}
                                  {change.direction === 'neutral' && <Minus size={16} />}
                                  <span>
                                    {change.direction === 'up' ? '+' : change.direction === 'down' ? '-' : ''}
                                    {change.percent.toFixed(2)}%
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Interactive Features:</strong> Click on any decade to expand and view yearly population data with year-over-year growth indicators.
        </p>
      </div>
    </div>
  );
}

export default TreeView;
