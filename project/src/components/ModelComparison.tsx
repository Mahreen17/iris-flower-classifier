import { Brain, Zap, Target, TrendingUp } from 'lucide-react';

export default function ModelComparison() {
  const models = [
    { name: 'Random Forest', accuracy: 96.7, speed: 'Fast', complexity: 'Medium', icon: '🌳' },
    { name: 'Logistic Regression', accuracy: 95.3, speed: 'Very Fast', complexity: 'Low', icon: '📈' },
    { name: 'SVM', accuracy: 97.3, speed: 'Medium', complexity: 'High', icon: '🎯' },
    { name: 'K-Nearest Neighbors', accuracy: 95.0, speed: 'Fast', complexity: 'Low', icon: '🔍' },
  ];

  const featureImportance = [
    { feature: 'Petal Length', importance: 0.45, color: 'from-rose-400 to-pink-500' },
    { feature: 'Petal Width', importance: 0.38, color: 'from-violet-400 to-purple-500' },
    { feature: 'Sepal Length', importance: 0.11, color: 'from-blue-400 to-cyan-500' },
    { feature: 'Sepal Width', importance: 0.06, color: 'from-green-400 to-emerald-500' },
  ];

  const maxAccuracy = Math.max(...models.map((m) => m.accuracy));

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 py-12">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 bg-clip-text text-transparent mb-4">
            Model Comparison Dashboard
          </h2>
          <p className="text-gray-600 text-lg">
            Compare different machine learning models and their performance
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {models.map((model) => (
            <div
              key={model.name}
              className="bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <div className="text-center mb-4">
                <div className="text-5xl mb-3">{model.icon}</div>
                <h3 className="text-lg font-bold text-gray-800">{model.name}</h3>
              </div>

              <div className="space-y-3">
                <div className="text-center">
                  <div className="text-3xl font-bold text-violet-600">{model.accuracy}%</div>
                  <div className="text-sm text-gray-600">Accuracy</div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Speed:</span>
                    <span className="font-semibold text-gray-800">{model.speed}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Complexity:</span>
                    <span className="font-semibold text-gray-800">{model.complexity}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 flex items-center">
            <Brain className="w-8 h-8 text-violet-600 mr-3" />
            Model Accuracy Comparison
          </h3>

          <div className="space-y-6">
            {models.map((model) => (
              <div key={model.name} className="group">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{model.icon}</span>
                    <span className="font-semibold text-gray-800">{model.name}</span>
                  </div>
                  <span className="text-xl font-bold text-violet-600">{model.accuracy}%</span>
                </div>
                <div className="relative w-full bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="absolute top-0 left-0 h-6 bg-gradient-to-r from-violet-500 to-purple-500 rounded-full transition-all duration-1000 ease-out group-hover:from-violet-600 group-hover:to-purple-600"
                    style={{ width: `${model.accuracy}%` }}
                  >
                    <div className="absolute inset-0 bg-white opacity-20 animate-shimmer"></div>
                  </div>
                </div>
                {model.accuracy === maxAccuracy && (
                  <div className="mt-1 flex items-center space-x-1 text-xs text-green-600">
                    <Target className="w-3 h-3" />
                    <span className="font-semibold">Best Performance</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <TrendingUp className="w-7 h-7 text-rose-600 mr-3" />
              Feature Importance
            </h3>

            <div className="space-y-6">
              {featureImportance.map((item, i) => (
                <div key={item.feature}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-800">{item.feature}</span>
                    <span className="text-lg font-bold text-rose-600">
                      {(item.importance * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="relative h-8 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`absolute top-0 left-0 h-8 bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000`}
                      style={{ width: `${item.importance * 100}%` }}
                    >
                      <div className="absolute inset-0 flex items-center justify-end pr-3">
                        <span className="text-white text-xs font-bold">
                          Rank {i + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <Zap className="w-7 h-7 text-amber-500 mr-3" />
              Key Insights
            </h3>

            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-r from-violet-50 to-purple-50 rounded-xl border-l-4 border-violet-500">
                <h4 className="font-bold text-gray-800 mb-1">Best Model</h4>
                <p className="text-sm text-gray-600">
                  SVM achieves the highest accuracy at 97.3%, making it the top performer for this dataset.
                </p>
              </div>

              <div className="p-4 bg-gradient-to-r from-rose-50 to-pink-50 rounded-xl border-l-4 border-rose-500">
                <h4 className="font-bold text-gray-800 mb-1">Most Important Feature</h4>
                <p className="text-sm text-gray-600">
                  Petal Length contributes 45% to the predictions, making it the most critical measurement.
                </p>
              </div>

              <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-l-4 border-blue-500">
                <h4 className="font-bold text-gray-800 mb-1">Fastest Model</h4>
                <p className="text-sm text-gray-600">
                  Logistic Regression offers very fast predictions with 95.3% accuracy, ideal for real-time use.
                </p>
              </div>

              <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border-l-4 border-green-500">
                <h4 className="font-bold text-gray-800 mb-1">Balanced Choice</h4>
                <p className="text-sm text-gray-600">
                  Random Forest provides excellent accuracy with medium complexity, offering the best trade-off.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-600 to-purple-600 rounded-2xl shadow-2xl p-8 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">150</div>
              <div className="text-violet-100">Training Samples</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">96.1%</div>
              <div className="text-violet-100">Average Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-violet-100">Models Compared</div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
}
