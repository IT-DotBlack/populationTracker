interface PopulationData {
  'ID Nation': string;
  Nation: string;
  'ID Year': number;
  Year: string;
  Population: number;
  'Slug Nation': string;
}

interface GridViewProps {
  data: PopulationData[];
}

function GridView({ data }: GridViewProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US').format(num);
  };

  return (
    <div className="overflow-x-auto">
      <div className="mb-4">
        <h2 className="text-2xl font-semibold text-slate-800">Population Data Grid</h2>
        <p className="text-slate-600 mt-1">
          Total Records: <span className="font-semibold text-blue-600">{data.length}</span>
        </p>
      </div>

      <div className="border border-slate-200 rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">
                Year
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">
                Nation
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-slate-700 uppercase tracking-wider">
                Population
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-700 uppercase tracking-wider">
                ID Nation
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {data.map((row, index) => (
              <tr
                key={`${row['ID Year']}-${index}`}
                className="hover:bg-slate-50 transition-colors duration-150"
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                  {row.Year}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                  {row.Nation}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-semibold text-blue-600">
                  {formatNumber(row.Population)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-mono">
                  {row['ID Nation']}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-4 bg-slate-50 rounded-lg">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-sm text-slate-600">Latest Year</p>
            <p className="text-2xl font-bold text-slate-800">
              {data.length > 0 ? data[0].Year : 'N/A'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-600">Latest Population</p>
            <p className="text-2xl font-bold text-blue-600">
              {data.length > 0 ? formatNumber(data[0].Population) : 'N/A'}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-slate-600">Oldest Year</p>
            <p className="text-2xl font-bold text-slate-800">
              {data.length > 0 ? data[data.length - 1].Year : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GridView;
