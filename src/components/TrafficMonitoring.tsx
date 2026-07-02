import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function TrafficMonitoring() {
  const trafficSignals = useQuery(api.smartCity.getTrafficSignals);
  const updateSignal = useMutation(api.smartCity.updateTrafficSignal);

  if (!trafficSignals) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const handleSimulateStuck = async (signalId: string) => {
    await updateSignal({
      signalId,
      currentPhase: "red",
      phaseStartTime: Date.now() - 400000, // 6+ minutes ago
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "text-green-400 bg-green-500/20";
      case "warning": return "text-yellow-400 bg-yellow-500/20";
      case "critical": return "text-red-400 bg-red-500/20";
      default: return "text-gray-400 bg-gray-500/20";
    }
  };

  const getPhaseColor = (phase: string) => {
    switch (phase) {
      case "red": return "bg-red-500";
      case "yellow": return "bg-yellow-500";
      case "green": return "bg-green-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">🚦 Traffic Signal Monitoring</h2>
        <p className="text-blue-200">Real-time monitoring of traffic signals across Coimbatore</p>
      </div>

      {/* Traffic Signals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trafficSignals.map((signal) => {
          const timeSinceUpdate = Date.now() - signal.phaseStartTime;
          const minutes = Math.floor(timeSinceUpdate / (1000 * 60));
          
          return (
            <div key={signal._id} className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{signal.location}</h3>
                <div className={`px-3 py-1 rounded-full text-sm ${getStatusColor(signal.status)}`}>
                  {signal.status.toUpperCase()}
                </div>
              </div>

              <div className="space-y-4">
                {/* Signal Light Display */}
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <div className="flex flex-col space-y-2 bg-gray-800 p-3 rounded-lg">
                    <div className={`w-6 h-6 rounded-full ${signal.currentPhase === "red" ? "bg-red-500" : "bg-gray-600"}`}></div>
                    <div className={`w-6 h-6 rounded-full ${signal.currentPhase === "yellow" ? "bg-yellow-500" : "bg-gray-600"}`}></div>
                    <div className={`w-6 h-6 rounded-full ${signal.currentPhase === "green" ? "bg-green-500" : "bg-gray-600"}`}></div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-200">Signal ID:</span>
                    <span className="text-white font-mono">{signal.signalId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Current Phase:</span>
                    <span className={`font-semibold ${
                      signal.currentPhase === "red" ? "text-red-400" :
                      signal.currentPhase === "yellow" ? "text-yellow-400" : "text-green-400"
                    }`}>
                      {signal.currentPhase.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Duration:</span>
                    <span className="text-white">{minutes} min</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-200">Operational:</span>
                    <span className={signal.isOperational ? "text-green-400" : "text-red-400"}>
                      {signal.isOperational ? "Yes" : "No"}
                    </span>
                  </div>
                </div>

                {/* Coordinates */}
                <div className="text-xs text-blue-300 bg-blue-900/20 p-2 rounded">
                  📍 {signal.coordinates.lat.toFixed(4)}, {signal.coordinates.lng.toFixed(4)}
                </div>

                {/* Action Button */}
                <button
                  onClick={() => handleSimulateStuck(signal.signalId)}
                  className="w-full px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  Simulate Stuck Signal
                </button>

                {/* Warning for stuck signals */}
                {minutes > 5 && (
                  <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3">
                    <div className="flex items-center space-x-2">
                      <span className="text-red-400">⚠️</span>
                      <span className="text-red-400 font-semibold">Signal Malfunction Detected</span>
                    </div>
                    <p className="text-red-300 text-sm mt-1">
                      Signal has been stuck on {signal.currentPhase} for {minutes} minutes
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Traffic Flow Map Placeholder */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">🗺️ Traffic Flow Heatmap</h3>
        <div className="bg-gray-800/50 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-blue-200">Interactive traffic flow map</p>
            <p className="text-blue-300 text-sm">Real-time congestion data visualization</p>
          </div>
        </div>
      </div>

      {/* Traffic Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">📊 Signal Performance</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Average Cycle Time:</span>
              <span className="text-white">120s</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Peak Hour Efficiency:</span>
              <span className="text-green-400">87%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Malfunctions Today:</span>
              <span className="text-red-400">2</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">🚗 Traffic Volume</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Current Hour:</span>
              <span className="text-white">1,247 vehicles</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Peak Today:</span>
              <span className="text-orange-400">2,156 vehicles</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Average Speed:</span>
              <span className="text-blue-400">32 km/h</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">⏱️ Response Times</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Alert Response:</span>
              <span className="text-green-400">3.2 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Repair Time:</span>
              <span className="text-yellow-400">18 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">System Uptime:</span>
              <span className="text-green-400">99.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
