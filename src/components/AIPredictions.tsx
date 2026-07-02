import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

export function AIPredictions() {
  const aiPredictions = useQuery(api.smartCity.getAIPredictions);

  if (!aiPredictions) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "traffic_congestion": return "🚦";
      case "pipeline_failure": return "💧";
      case "maintenance_required": return "🔧";
      default: return "🤖";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return "text-green-400 bg-green-500/20";
    if (confidence >= 0.6) return "text-yellow-400 bg-yellow-500/20";
    return "text-orange-400 bg-orange-500/20";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "validated": return "text-green-400 bg-green-500/20";
      case "pending": return "text-yellow-400 bg-yellow-500/20";
      case "false_positive": return "text-red-400 bg-red-500/20";
      default: return "text-gray-400 bg-gray-500/20";
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getDaysUntil = (timestamp: number) => {
    const days = Math.ceil((timestamp - Date.now()) / (1000 * 60 * 60 * 24));
    return days;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">🤖 AI-Powered Predictive Analytics</h2>
        <p className="text-blue-200">Machine learning insights for proactive city infrastructure management</p>
        
        {/* AI Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-blue-500/20 rounded-lg p-3 border border-blue-400/30">
            <div className="text-2xl font-bold text-blue-400">{aiPredictions.length}</div>
            <div className="text-sm text-blue-300">Active Predictions</div>
          </div>
          <div className="bg-green-500/20 rounded-lg p-3 border border-green-400/30">
            <div className="text-2xl font-bold text-green-400">
              {aiPredictions.filter(p => p.confidence >= 0.8).length}
            </div>
            <div className="text-sm text-green-300">High Confidence</div>
          </div>
          <div className="bg-purple-500/20 rounded-lg p-3 border border-purple-400/30">
            <div className="text-2xl font-bold text-purple-400">87%</div>
            <div className="text-sm text-purple-300">Accuracy Rate</div>
          </div>
          <div className="bg-yellow-500/20 rounded-lg p-3 border border-yellow-400/30">
            <div className="text-2xl font-bold text-yellow-400">24/7</div>
            <div className="text-sm text-yellow-300">Monitoring</div>
          </div>
        </div>
      </div>

      {/* AI Predictions Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-semibold text-yellow-400">🔮 Current Predictions</h3>
        
        {aiPredictions.length === 0 ? (
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-gray-600/30 text-center">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No Active Predictions</h3>
            <p className="text-gray-500">AI models are analyzing data. Check back soon for insights.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {aiPredictions.map((prediction) => {
              const daysUntil = getDaysUntil(prediction.predictedDate);
              
              return (
                <div key={prediction._id} className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{getTypeIcon(prediction.type)}</span>
                      <div>
                        <h4 className="text-lg font-semibold text-white">{prediction.description}</h4>
                        <p className="text-blue-200 text-sm">{prediction.location}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className={`px-3 py-1 rounded-full text-sm ${getConfidenceColor(prediction.confidence)}`}>
                        {Math.round(prediction.confidence * 100)}% Confidence
                      </div>
                      <div className={`px-3 py-1 rounded-full text-sm ${getStatusColor(prediction.status)}`}>
                        {prediction.status.replace('_', ' ').toUpperCase()}
                      </div>
                    </div>
                  </div>

                  {/* Prediction Timeline */}
                  <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-blue-200 text-sm">Predicted Date:</span>
                      <span className="text-white font-semibold">{formatDate(prediction.predictedDate)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-blue-200 text-sm">Time Until Event:</span>
                      <span className={`font-semibold ${
                        daysUntil <= 1 ? "text-red-400" : 
                        daysUntil <= 3 ? "text-orange-400" : "text-green-400"
                      }`}>
                        {daysUntil > 0 ? `${daysUntil} days` : "Overdue"}
                      </span>
                    </div>
                  </div>

                  {/* AI Recommendations */}
                  <div className="bg-blue-900/20 border border-blue-400/30 rounded-lg p-4 mb-4">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="text-blue-400">💡</span>
                      <span className="text-blue-400 font-semibold">AI Recommendations</span>
                    </div>
                    <ul className="space-y-1">
                      {prediction.recommendations.map((rec, index) => (
                        <li key={index} className="text-blue-200 text-sm flex items-start space-x-2">
                          <span className="text-blue-400 mt-1">•</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Prediction Metadata */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-blue-300">
                      Prediction ID: {prediction.predictionId}
                    </div>
                    <div className="text-blue-300">
                      Created: {formatDate(prediction.createdAt)}
                    </div>
                  </div>

                  {/* Urgency Alert */}
                  {daysUntil <= 1 && prediction.confidence >= 0.7 && (
                    <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3 mt-4">
                      <div className="flex items-center space-x-2">
                        <span className="text-red-400">🚨</span>
                        <span className="text-red-400 font-semibold">Urgent Action Required</span>
                      </div>
                      <p className="text-red-300 text-sm mt-1">
                        High-confidence prediction indicates immediate attention needed
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* AI Model Performance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">📊 Model Performance</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Traffic Prediction Model:</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-700 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: "89%" }}></div>
                </div>
                <span className="text-green-400 text-sm">89%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Infrastructure Model:</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-700 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: "92%" }}></div>
                </div>
                <span className="text-blue-400 text-sm">92%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-blue-200">Maintenance Model:</span>
              <div className="flex items-center space-x-2">
                <div className="w-16 bg-gray-700 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
                <span className="text-purple-400 text-sm">85%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h3 className="text-xl font-semibold text-yellow-400 mb-4">🎯 Prediction Accuracy</h3>
          <div className="bg-gray-800/50 rounded-lg h-32 flex items-center justify-center mb-4">
            <div className="text-center">
              <div className="text-3xl mb-2">📈</div>
              <p className="text-blue-200">Accuracy trends chart</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-400">94</div>
              <div className="text-sm text-green-300">Correct Predictions</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-red-400">6</div>
              <div className="text-sm text-red-300">False Positives</div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-purple-800/50 to-blue-800/50 rounded-2xl p-8 border border-yellow-400/20">
        <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
          🧠 AI-Powered Smart City Intelligence
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold text-yellow-400 mb-3">How It Works</h4>
            <p className="text-blue-200 leading-relaxed">
              Our AI system continuously analyzes data from thousands of IoT sensors, traffic cameras, 
              and infrastructure monitoring devices to predict potential issues before they occur, 
              enabling proactive maintenance and improved city services.
            </p>
          </div>
          <div>
            <h4 className="text-xl font-semibold text-yellow-400 mb-3">Key Benefits</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center space-x-2">
                <span className="text-green-400">⚡</span>
                <span className="text-blue-200 text-sm">Faster Response</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-blue-400">💰</span>
                <span className="text-blue-200 text-sm">Cost Reduction</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">🎯</span>
                <span className="text-blue-200 text-sm">Predictive Maintenance</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-yellow-400">📊</span>
                <span className="text-blue-200 text-sm">Data-Driven Decisions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
