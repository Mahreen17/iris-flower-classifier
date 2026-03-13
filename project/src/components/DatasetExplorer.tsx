import { useState } from 'react';
import { TrendingUp, BarChart, Table } from 'lucide-react';

const irisData = [
  { sepalLength: 5.1, sepalWidth: 3.5, petalLength: 1.4, petalWidth: 0.2, species: 'setosa' },
  { sepalLength: 4.9, sepalWidth: 3.0, petalLength: 1.4, petalWidth: 0.2, species: 'setosa' },
  { sepalLength: 4.7, sepalWidth: 3.2, petalLength: 1.3, petalWidth: 0.2, species: 'setosa' },
  { sepalLength: 7.0, sepalWidth: 3.2, petalLength: 4.7, petalWidth: 1.4, species: 'versicolor' },
  { sepalLength: 6.4, sepalWidth: 3.2, petalLength: 4.5, petalWidth: 1.5, species: 'versicolor' },
  { sepalLength: 6.9, sepalWidth: 3.1, petalLength: 4.9, petalWidth: 1.5, species: 'versicolor' },
  { sepalLength: 6.3, sepalWidth: 3.3, petalLength: 6.0, petalWidth: 2.5, species: 'virginica' },
  { sepalLength: 5.8, sepalWidth: 2.7, petalLength: 5.1, petalWidth: 1.9, species: 'virginica' },
  { sepalLength: 7.1, sepalWidth: 3.0, petalLength: 5.9, petalWidth: 2.1, species: 'virginica' },
];

export default function DatasetExplorer() {
  const [selectedFeature, setSelectedFeature] = useState('sepalLength');

  const features = [
    { key: 'sepalLength', label: 'Sepal Length' },
    { key: 'sepalWidth', label: 'Sepal Width' },
    { key: 'petalLength', label: 'Petal Length' },
    { key: 'petalWidth', label: 'Petal Width' },
  ];

  const getStats = (feature: string) => {
    const values = irisData.map((d) => d[feature as keyof typeof d] as number);
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / values.length;
    const sorted = [...values].sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[sorted.length - 1];
    const median = sorted[Math.floor(sorted.length / 2)];

    return { mean, min, max, median };
  };

  const getHistogramData = (feature: string) => {
    const values = irisData.map((d) => d[feature as keyof typeof d] as number);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binCount = 8;
    const binSize = (max - min) / binCount;

    const bins = Array(binCount).fill(0);
    values.forEach((value) => {
      const binIndex = Math.min(Math.floor((value - min) / binSize), binCount - 1);
      bins[binIndex]++;
    });

    return bins;
  };

  const stats = getStats(selectedFeature);
  const histogram = getHistogramData(selectedFeature);
  const maxBin = Math.max(...histogram);

  const correlations = [
    { feature1: 'Sepal Length', feature2: 'Sepal Width', corr: -0.12 },
    { feature1: 'Sepal Length', feature2: 'Petal Length', corr: 0.87 },
    { feature1: 'Sepal Length', feature2: 'Petal Width', corr: 0.82 },
    { feature1: 'Sepal Width', feature2: 'Petal Length', corr: -0.43 },
    { feature1: 'Sepal Width', feature2: 'Petal Width', corr: -0.37 },
    { feature1: 'Petal Length', feature2: 'Petal Width', corr: 0.96 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 py-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent mb-4">
            Iris Dataset Explorer
          </h2>
          <p className="text-gray-600 text-lg">
            Explore and analyze the famous Iris flower dataset
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:shadow-2xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Table className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Dataset Size</h3>
            </div>
            <div className="text-4xl font-bold text-blue-600">150</div>
            <div className="text-gray-600 mt-1">Total Samples</div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:shadow-2xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-cyan-100 p-3 rounded-lg">
                <BarChart className="w-6 h-6 text-cyan-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Features</h3>
            </div>
            <div className="text-4xl font-bold text-cyan-600">4</div>
            <div className="text-gray-600 mt-1">Measurements</div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:shadow-2xl">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-teal-100 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Species</h3>
            </div>
            <div className="text-4xl font-bold text-teal-600">3</div>
            <div className="text-gray-600 mt-1">Unique Classes</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Dataset Preview</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-50 to-cyan-50">
                  <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Sepal Length</th>
                  <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Sepal Width</th>
                  <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Petal Length</th>
                  <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Petal Width</th>
                  <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Species</th>
                </tr>
              </thead>
              <tbody>
                {irisData.map((row, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-blue-50 transition-colors">
                    <td className="px-4 py-3 text-gray-700">{row.sepalLength}</td>
                    <td className="px-4 py-3 text-gray-700">{row.sepalWidth}</td>
                    <td className="px-4 py-3 text-gray-700">{row.petalLength}</td>
                    <td className="px-4 py-3 text-gray-700">{row.petalWidth}</td>
                    <td className="px-4 py-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 capitalize">
                        {row.species}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Feature Distribution</h3>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Select Feature</label>
              <select
                value={selectedFeature}
                onChange={(e) => setSelectedFeature(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
              >
                {features.map((f) => (
                  <option key={f.key} value={f.key}>
                    {f.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="h-64 flex items-end space-x-2">
              {histogram.map((count, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div
                    className="w-full bg-gradient-to-t from-blue-500 to-cyan-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-cyan-500"
                    style={{ height: `${(count / maxBin) * 100}%` }}
                  ></div>
                  <div className="text-xs text-gray-600 mt-2">{count}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Statistics</h3>

            <div className="space-y-4">
              {[
                { label: 'Mean', value: stats.mean, color: 'blue' },
                { label: 'Median', value: stats.median, color: 'cyan' },
                { label: 'Min', value: stats.min, color: 'teal' },
                { label: 'Max', value: stats.max, color: 'emerald' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="font-semibold text-gray-700">{stat.label}</span>
                  <span className={`text-2xl font-bold text-${stat.color}-600`}>
                    {stat.value.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Feature Correlations</h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {correlations.map((corr, i) => (
              <div key={i} className="p-4 bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl">
                <div className="text-sm text-gray-600 mb-2">
                  {corr.feature1} × {corr.feature2}
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-3 overflow-hidden">
                    <div
                      className={`h-3 rounded-full ${
                        corr.corr > 0 ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-red-400 to-rose-500'
                      }`}
                      style={{ width: `${Math.abs(corr.corr) * 100}%` }}
                    ></div>
                  </div>
                  <span className={`font-bold ${corr.corr > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {corr.corr.toFixed(2)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
