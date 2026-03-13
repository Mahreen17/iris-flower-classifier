import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import FloatingFlowers from './FloatingFlowers';

export default function PredictionPage() {
  const [sepalLength, setSepalLength] = useState(5.1);
  const [sepalWidth, setSepalWidth] = useState(3.5);
  const [petalLength, setPetalLength] = useState(1.4);
  const [petalWidth, setPetalWidth] = useState(0.2);
  const [prediction, setPrediction] = useState<string | null>(null);
  const [showAnimation, setShowAnimation] = useState(false);

  const flowerImages: Record<string, string> = {
    setosa: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/Irissetosa1.jpg',
    versicolor: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Iris_versicolor_3.jpg',
    virginica: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Iris_virginica.jpg',
  };

  const predictSpecies = () => {
    if (petalLength < 2.5) {
      setPrediction('setosa');
    } else if (petalLength < 5.0) {
      setPrediction('versicolor');
    } else {
      setPrediction('virginica');
    }
    setShowAnimation(true);
    setTimeout(() => setShowAnimation(false), 8000);
  };

  const getProbabilities = () => {
    const total = sepalLength + sepalWidth + petalLength + petalWidth;
    const base1 = petalLength < 2.5 ? 0.85 : petalLength < 5.0 ? 0.15 : 0.05;
    const base2 = petalLength >= 2.5 && petalLength < 5.0 ? 0.80 : 0.15;
    const base3 = petalLength >= 5.0 ? 0.85 : 0.15;

    const sum = base1 + base2 + base3;
    return {
      setosa: (base1 / sum * 100).toFixed(1),
      versicolor: (base2 / sum * 100).toFixed(1),
      virginica: (base3 / sum * 100).toFixed(1),
    };
  };

  const probabilities = prediction ? getProbabilities() : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-12">
      {showAnimation && <FloatingFlowers />}

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            Iris Flower Classification
          </h2>
          <p className="text-gray-600 text-lg">
            Enter the flower measurements to predict its species
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-emerald-100 p-2 rounded-lg mr-3">🌿</span>
              Sepal Measurements
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sepal Length: <span className="text-emerald-600">{sepalLength.toFixed(1)} cm</span>
                </label>
                <input
                  type="range"
                  min="4.0"
                  max="8.0"
                  step="0.1"
                  value={sepalLength}
                  onChange={(e) => setSepalLength(parseFloat(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-emerald-200 to-emerald-400 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sepal Width: <span className="text-emerald-600">{sepalWidth.toFixed(1)} cm</span>
                </label>
                <input
                  type="range"
                  min="2.0"
                  max="5.0"
                  step="0.1"
                  value={sepalWidth}
                  onChange={(e) => setSepalWidth(parseFloat(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-emerald-200 to-emerald-400 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="bg-teal-100 p-2 rounded-lg mr-3">🌸</span>
              Petal Measurements
            </h3>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Petal Length: <span className="text-teal-600">{petalLength.toFixed(1)} cm</span>
                </label>
                <input
                  type="range"
                  min="1.0"
                  max="7.0"
                  step="0.1"
                  value={petalLength}
                  onChange={(e) => setPetalLength(parseFloat(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-teal-200 to-teal-400 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Petal Width: <span className="text-teal-600">{petalWidth.toFixed(1)} cm</span>
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="2.5"
                  step="0.1"
                  value={petalWidth}
                  onChange={(e) => setPetalWidth(parseFloat(e.target.value))}
                  className="w-full h-3 bg-gradient-to-r from-teal-200 to-teal-400 rounded-lg appearance-none cursor-pointer slider"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <button
            onClick={predictSpecies}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white px-12 py-4 rounded-full text-lg font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center space-x-2 mx-auto"
          >
            <Sparkles className="w-6 h-6" />
            <span>Predict Species</span>
          </button>
        </div>

        {prediction && (
          <div className="animate-slide-up">
            <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
              <div className="text-center mb-6">
                <div className="inline-block bg-gradient-to-r from-emerald-100 to-teal-100 px-8 py-4 rounded-full">
                  <h3 className="text-3xl font-bold text-gray-800">
                    Predicted Species: <span className="text-emerald-600 capitalize">{prediction}</span>
                  </h3>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="flex justify-center items-center">
                  <img
                    src={flowerImages[prediction]}
                    alt={prediction}
                    className="rounded-2xl shadow-lg max-w-full h-auto transform hover:scale-105 transition-all duration-300"
                  />
                </div>

                <div>
                  <h4 className="text-2xl font-bold text-gray-800 mb-4">Prediction Confidence</h4>
                  <div className="space-y-4">
                    {probabilities && Object.entries(probabilities).map(([species, prob]) => (
                      <div key={species}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-semibold text-gray-700 capitalize">{species}</span>
                          <span className="text-sm font-bold text-emerald-600">{prob}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-emerald-500 to-teal-500 h-4 rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${prob}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h4 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="bg-cyan-100 p-2 rounded-lg mr-3">📊</span>
                Feature Impact
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { name: 'Sepal Length', value: sepalLength, color: 'emerald' },
                  { name: 'Sepal Width', value: sepalWidth, color: 'teal' },
                  { name: 'Petal Length', value: petalLength, color: 'cyan' },
                  { name: 'Petal Width', value: petalWidth, color: 'green' },
                ].map((feature) => (
                  <div key={feature.name} className="text-center p-4 bg-gray-50 rounded-xl">
                    <div className={`text-3xl font-bold text-${feature.color}-600`}>
                      {feature.value.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{feature.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: white;
          border: 3px solid #059669;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          transition: all 0.2s;
        }
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
