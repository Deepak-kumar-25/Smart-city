import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function AlertCenter() {
  const activeAlerts = useQuery(api.smartCity.getActiveAlerts);
  const acknowledgeAlert = useMutation(api.smartCity.acknowledgeAlert);
  const resolveAlert = useMutation(api.smartCity.resolveAlert);

  if (!activeAlerts) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  const handleAcknowledge = async (alertId: any) => {
    try {
      await acknowledgeAlert({ alertId });
    } catch (error) {
      console.error("Error acknowledging alert:", error);
    }
  };

  const handleResolve = async (alertId: any) => {
    const resolution = prompt("Enter resolution details:");
    if (resolution) {
      try {
        await resolveAlert({ alertId, resolution });
      } catch (error) {
        console.error("Error resolving alert:", error);
      }
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "text-red-400 bg-red-500/20 border-red-400/30";
      case "high": return "text-orange-400 bg-orange-500/20 border-orange-400/30";
      case "medium": return "text-yellow-400 bg-yellow-500/20 border-yellow-400/30";
      case "low": return "text-blue-400 bg-blue-500/20 border-blue-400/30";
      default: return "text-gray-400 bg-gray-500/20 border-gray-400/30";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "traffic_signal": return "🚦";
      case "water_burst": return "💧";
      case "power_outage": return "⚡";
      case "environmental": return "🌱";
      default: return "🚨";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-red-400 bg-red-500/20";
      case "acknowledged": return "text-yellow-400 bg-yellow-500/20";
      case "resolved": return "text-green-400 bg-green-500/20";
      default: return "text-gray-400 bg-gray-500/20";
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const criticalAlerts = activeAlerts.filter(alert => alert.severity === "critical");
  const highAlerts = activeAlerts.filter(alert => alert.severity === "high");
  const otherAlerts = activeAlerts.filter(alert => !["critical", "high"].includes(alert.severity));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h2 className="text-2xl font-bold text-yellow-400 mb-2">🚨 Alert Management Center</h2>
        <p className="text-blue-200">Real-time monitoring and management of city infrastructure alerts</p>
        
        {/* Alert Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-4">
          <div className="bg-red-500/20 rounded-lg p-3 border border-red-400/30">
            <div className="text-2xl font-bold text-red-400">{criticalAlerts.length}</div>
            <div className="text-sm text-red-300">Critical Alerts</div>
          </div>
          <div className="bg-orange-500/20 rounded-lg p-3 border border-orange-400/30">
            <div className="text-2xl font-bold text-orange-400">{highAlerts.length}</div>
            <div className="text-sm text-orange-300">High Priority</div>
          </div>
          <div className="bg-blue-500/20 rounded-lg p-3 border border-blue-400/30">
            <div className="text-2xl font-bold text-blue-400">{activeAlerts.length}</div>
            <div className="text-sm text-blue-300">Total Active</div>
          </div>
          <div className="bg-green-500/20 rounded-lg p-3 border border-green-400/30">
            <div className="text-2xl font-bold text-green-400">3.2</div>
            <div className="text-sm text-green-300">Avg Response (min)</div>
          </div>
        </div>
      </div>

      {/* Critical Alerts */}
      {criticalAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-red-400 flex items-center space-x-2">
            <span>🚨</span>
            <span>Critical Alerts - Immediate Action Required</span>
          </h3>
          <div className="space-y-4">
            {criticalAlerts.map((alert) => (
              <AlertCard 
                key={alert._id} 
                alert={alert} 
                getSeverityColor={getSeverityColor}
                getTypeIcon={getTypeIcon}
                getStatusColor={getStatusColor}
                formatDate={formatDate}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
              />
            ))}
          </div>
        </div>
      )}

      {/* High Priority Alerts */}
      {highAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-orange-400 flex items-center space-x-2">
            <span>⚠️</span>
            <span>High Priority Alerts</span>
          </h3>
          <div className="space-y-4">
            {highAlerts.map((alert) => (
              <AlertCard 
                key={alert._id} 
                alert={alert} 
                getSeverityColor={getSeverityColor}
                getTypeIcon={getTypeIcon}
                getStatusColor={getStatusColor}
                formatDate={formatDate}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
              />
            ))}
          </div>
        </div>
      )}

      {/* Other Alerts */}
      {otherAlerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-yellow-400 flex items-center space-x-2">
            <span>📋</span>
            <span>Other Active Alerts</span>
          </h3>
          <div className="space-y-4">
            {otherAlerts.map((alert) => (
              <AlertCard 
                key={alert._id} 
                alert={alert} 
                getSeverityColor={getSeverityColor}
                getTypeIcon={getTypeIcon}
                getStatusColor={getStatusColor}
                formatDate={formatDate}
                onAcknowledge={handleAcknowledge}
                onResolve={handleResolve}
              />
            ))}
          </div>
        </div>
      )}

      {/* No Alerts */}
      {activeAlerts.length === 0 && (
        <div className="bg-green-500/20 backdrop-blur-sm rounded-xl p-8 border border-green-400/30 text-center">
          <div className="text-4xl mb-4">✅</div>
          <h3 className="text-xl font-semibold text-green-400 mb-2">All Clear!</h3>
          <p className="text-green-300">No active alerts at this time. All systems operating normally.</p>
        </div>
      )}

      {/* Alert Response Guidelines */}
      <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
        <h3 className="text-xl font-semibold text-yellow-400 mb-4">📋 Alert Response Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-lg font-semibold text-red-400 mb-3">Critical Alerts (Response: &lt; 5 min)</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>• Traffic signal failures causing major congestion</li>
              <li>• Water pipeline bursts affecting large areas</li>
              <li>• Power outages in critical infrastructure</li>
              <li>• Environmental hazards requiring evacuation</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold text-orange-400 mb-3">High Priority (Response: &lt; 15 min)</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li>• Minor traffic signal malfunctions</li>
              <li>• Water pressure drops in residential areas</li>
              <li>• Localized power issues</li>
              <li>• Air quality threshold breaches</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Alert Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">📊 Today's Statistics</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Alerts Generated:</span>
              <span className="text-white">12</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Resolved:</span>
              <span className="text-green-400">9</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Avg Response Time:</span>
              <span className="text-blue-400">3.2 min</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">🎯 Performance Metrics</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">Resolution Rate:</span>
              <span className="text-green-400">94%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">False Positives:</span>
              <span className="text-yellow-400">2%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">System Uptime:</span>
              <span className="text-green-400">99.8%</span>
            </div>
          </div>
        </div>

        <div className="bg-black/20 backdrop-blur-sm rounded-xl p-6 border border-yellow-400/20">
          <h4 className="text-lg font-semibold text-yellow-400 mb-3">📈 Trends</h4>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-blue-200">vs Yesterday:</span>
              <span className="text-green-400">-15%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">vs Last Week:</span>
              <span className="text-red-400">+8%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200">Most Common:</span>
              <span className="text-white">Traffic</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlertCard({ alert, getSeverityColor, getTypeIcon, getStatusColor, formatDate, onAcknowledge, onResolve }: any) {
  const timeElapsed = Math.floor((Date.now() - alert.createdAt) / (1000 * 60));
  
  return (
    <div className={`bg-black/20 backdrop-blur-sm rounded-xl p-6 border ${getSeverityColor(alert.severity)}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <span className="text-3xl">{getTypeIcon(alert.type)}</span>
          <div>
            <h4 className="text-lg font-semibold text-white">{alert.description}</h4>
            <p className="text-blue-200 text-sm">{alert.location}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <div className={`px-3 py-1 rounded-full text-sm ${getSeverityColor(alert.severity)}`}>
            {alert.severity.toUpperCase()}
          </div>
          <div className={`px-3 py-1 rounded-full text-sm ${getStatusColor(alert.status)}`}>
            {alert.status.toUpperCase()}
          </div>
        </div>
      </div>

      {/* Alert Details */}
      <div className="bg-gray-800/50 rounded-lg p-4 mb-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-blue-200 text-sm">Alert ID:</span>
              <span className="text-white font-mono text-sm">{alert.alertId}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-blue-200 text-sm">Created:</span>
              <span className="text-white text-sm">{formatDate(alert.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200 text-sm">Time Elapsed:</span>
              <span className={`text-sm ${timeElapsed > 30 ? "text-red-400" : "text-white"}`}>
                {timeElapsed} minutes
              </span>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-2">
              <span className="text-blue-200 text-sm">Type:</span>
              <span className="text-white text-sm">{alert.type.replace('_', ' ').toUpperCase()}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-blue-200 text-sm">Escalated:</span>
              <span className={alert.escalated ? "text-red-400" : "text-green-400"}>
                {alert.escalated ? "Yes" : "No"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-blue-200 text-sm">Coordinates:</span>
              <span className="text-white text-sm">
                {alert.coordinates.lat.toFixed(4)}, {alert.coordinates.lng.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      {alert.aiSummary && (
        <div className="bg-blue-900/20 border border-blue-400/30 rounded-lg p-4 mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <span className="text-blue-400">🤖</span>
            <span className="text-blue-400 font-semibold">AI Analysis</span>
          </div>
          <p className="text-blue-200 text-sm">{alert.aiSummary}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-3">
        {alert.status === "active" && (
          <button
            onClick={() => onAcknowledge(alert._id)}
            className="px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Acknowledge
          </button>
        )}
        {alert.status !== "resolved" && (
          <button
            onClick={() => onResolve(alert._id)}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            Mark Resolved
          </button>
        )}
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
          View Details
        </button>
      </div>

      {/* Urgency Indicator */}
      {alert.severity === "critical" && timeElapsed > 10 && (
        <div className="bg-red-500/20 border border-red-400/30 rounded-lg p-3 mt-4">
          <div className="flex items-center space-x-2">
            <span className="text-red-400 animate-pulse">🚨</span>
            <span className="text-red-400 font-semibold">Urgent: Response Time Exceeded</span>
          </div>
          <p className="text-red-300 text-sm mt-1">
            Critical alert has been active for {timeElapsed} minutes. Immediate escalation required.
          </p>
        </div>
      )}
    </div>
  );
}
