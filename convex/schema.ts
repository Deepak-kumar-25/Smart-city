import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // Traffic Signal Monitoring
  trafficSignals: defineTable({
    signalId: v.string(),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    status: v.union(v.literal("normal"), v.literal("warning"), v.literal("critical")),
    currentPhase: v.union(v.literal("red"), v.literal("yellow"), v.literal("green")),
    phaseStartTime: v.number(),
    lastUpdate: v.number(),
    isOperational: v.boolean(),
    supervisorId: v.optional(v.id("users")),
  })
    .index("by_status", ["status"])
    .index("by_location", ["location"]),

  // Water Pipeline Monitoring
  waterPipelines: defineTable({
    pipelineId: v.string(),
    zone: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    pressure: v.number(),
    flowRate: v.number(),
    status: v.union(v.literal("normal"), v.literal("warning"), v.literal("critical")),
    lastMaintenance: v.number(),
    supervisorId: v.optional(v.id("users")),
  })
    .index("by_status", ["status"])
    .index("by_zone", ["zone"]),

  // Road Closures
  roadClosures: defineTable({
    closureId: v.string(),
    roadName: v.string(),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    reason: v.string(),
    status: v.union(v.literal("active"), v.literal("resolved")),
    startTime: v.number(),
    estimatedEndTime: v.number(),
    actualEndTime: v.optional(v.number()),
    alternateRoute: v.optional(v.string()),
  })
    .index("by_status", ["status"]),

  // IoT Sensors
  iotSensors: defineTable({
    sensorId: v.string(),
    type: v.union(v.literal("traffic"), v.literal("water"), v.literal("environment"), v.literal("power")),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    data: v.object({
      value: v.number(),
      unit: v.string(),
      timestamp: v.number(),
    }),
    status: v.union(v.literal("online"), v.literal("offline"), v.literal("error")),
    batteryLevel: v.optional(v.number()),
  })
    .index("by_type", ["type"])
    .index("by_status", ["status"]),

  // Alert System
  alerts: defineTable({
    alertId: v.string(),
    type: v.union(v.literal("traffic_signal"), v.literal("water_burst"), v.literal("power_outage"), v.literal("environmental"), v.literal("road_closure")),
    severity: v.union(v.literal("low"), v.literal("medium"), v.literal("high"), v.literal("critical")),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    description: v.string(),
    status: v.union(v.literal("active"), v.literal("acknowledged"), v.literal("resolved")),
    supervisorId: v.optional(v.id("users")),
    createdAt: v.number(),
    acknowledgedAt: v.optional(v.number()),
    resolvedAt: v.optional(v.number()),
    aiSummary: v.optional(v.string()),
    escalated: v.boolean(),
  })
    .index("by_status", ["status"])
    .index("by_type", ["type"])
    .index("by_severity", ["severity"])
    .index("by_created_at", ["createdAt"]),

  // Incident Management
  incidents: defineTable({
    incidentId: v.string(),
    alertId: v.id("alerts"),
    assignedTo: v.id("users"),
    fieldTeam: v.optional(v.array(v.string())),
    timeline: v.array(v.object({
      timestamp: v.number(),
      action: v.string(),
      userId: v.id("users"),
      notes: v.optional(v.string()),
    })),
    resolution: v.optional(v.string()),
    estimatedCost: v.optional(v.number()),
    actualCost: v.optional(v.number()),
    preventiveMeasures: v.optional(v.string()),
  })
    .index("by_alert", ["alertId"])
    .index("by_assigned", ["assignedTo"]),

  // Smart City Projects
  smartProjects: defineTable({
    projectId: v.string(),
    name: v.string(),
    description: v.string(),
    category: v.union(v.literal("completed"), v.literal("ongoing"), v.literal("planned")),
    timeline: v.object({
      startDate: v.number(),
      endDate: v.number(),
    }),
    progress: v.number(),
    budget: v.number(),
    location: v.string(),
    benefits: v.array(v.string()),
    imageUrl: v.optional(v.string()),
  })
    .index("by_category", ["category"]),

  // Environmental Data
  environmentalData: defineTable({
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    airQuality: v.object({
      aqi: v.number(),
      pm25: v.number(),
      pm10: v.number(),
      co2: v.number(),
    }),
    weather: v.object({
      temperature: v.number(),
      humidity: v.number(),
      rainfall: v.number(),
      windSpeed: v.number(),
    }),
    timestamp: v.number(),
  })
    .index("by_location", ["location"])
    .index("by_timestamp", ["timestamp"]),

  // AI Predictions
  aiPredictions: defineTable({
    predictionId: v.string(),
    type: v.union(v.literal("traffic_congestion"), v.literal("pipeline_failure"), v.literal("maintenance_required")),
    location: v.string(),
    confidence: v.number(),
    predictedDate: v.number(),
    description: v.string(),
    recommendations: v.array(v.string()),
    status: v.union(v.literal("pending"), v.literal("validated"), v.literal("false_positive")),
    createdAt: v.number(),
  })
    .index("by_type", ["type"])
    .index("by_confidence", ["confidence"]),

  // System Analytics
  systemAnalytics: defineTable({
    date: v.string(),
    totalAlerts: v.number(),
    resolvedAlerts: v.number(),
    averageResponseTime: v.number(),
    systemUptime: v.number(),
    activeIoTDevices: v.number(),
    energyConsumption: v.number(),
    waterUsage: v.number(),
    trafficFlow: v.number(),
  })
    .index("by_date", ["date"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
