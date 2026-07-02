import { query, mutation, internalQuery, internalMutation, internalAction } from "./_generated/server";
import { v } from "convex/values";
import { internal } from "./_generated/api";
import { getAuthUserId } from "@convex-dev/auth/server";

// Traffic Signal Monitoring
export const getTrafficSignals = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("trafficSignals").collect();
  },
});

export const updateTrafficSignal = mutation({
  args: {
    signalId: v.string(),
    currentPhase: v.union(v.literal("red"), v.literal("yellow"), v.literal("green")),
    phaseStartTime: v.number(),
  },
  handler: async (ctx, args) => {
    const signal = await ctx.db
      .query("trafficSignals")
      .filter((q) => q.eq(q.field("signalId"), args.signalId))
      .first();

    if (!signal) {
      throw new Error("Traffic signal not found");
    }

    // Check for malfunction (stuck for more than 5 minutes)
    const currentTime = Date.now();
    const stuckDuration = currentTime - args.phaseStartTime;
    const fiveMinutes = 5 * 60 * 1000;

    let status: "normal" | "warning" | "critical" = "normal";
    if (stuckDuration > fiveMinutes) {
      status = "critical";
      
      // Create alert for stuck signal
      await ctx.scheduler.runAfter(0, internal.smartCity.createTrafficAlert, {
        signalId: args.signalId,
        location: signal.location,
        coordinates: signal.coordinates,
        stuckDuration,
      });
    }

    await ctx.db.patch(signal._id, {
      currentPhase: args.currentPhase,
      phaseStartTime: args.phaseStartTime,
      lastUpdate: currentTime,
      status,
    });
  },
});

// Water Pipeline Monitoring
export const getWaterPipelines = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("waterPipelines").collect();
  },
});

export const updateWaterPipeline = mutation({
  args: {
    pipelineId: v.string(),
    pressure: v.number(),
    flowRate: v.number(),
  },
  handler: async (ctx, args) => {
    const pipeline = await ctx.db
      .query("waterPipelines")
      .filter((q) => q.eq(q.field("pipelineId"), args.pipelineId))
      .first();

    if (!pipeline) {
      throw new Error("Water pipeline not found");
    }

    // Detect anomalies
    const pressureDrop = pipeline.pressure - args.pressure;
    const flowRateChange = Math.abs(pipeline.flowRate - args.flowRate);
    
    let status: "normal" | "warning" | "critical" = "normal";
    
    // Critical: Pressure drop > 30% or flow rate change > 50%
    if (pressureDrop > pipeline.pressure * 0.3 || flowRateChange > pipeline.flowRate * 0.5) {
      status = "critical";
      
      await ctx.scheduler.runAfter(0, internal.smartCity.createWaterAlert, {
        pipelineId: args.pipelineId,
        zone: pipeline.zone,
        coordinates: pipeline.coordinates,
        pressureDrop,
        flowRateChange,
      });
    } else if (pressureDrop > pipeline.pressure * 0.15 || flowRateChange > pipeline.flowRate * 0.25) {
      status = "warning";
    }

    await ctx.db.patch(pipeline._id, {
      pressure: args.pressure,
      flowRate: args.flowRate,
      status,
    });
  },
});

// Road Closures
export const getRoadClosures = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("roadClosures").collect();
  },
});

export const createRoadClosure = mutation({
  args: {
    roadName: v.string(),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    reason: v.string(),
    estimatedDuration: v.number(),
    alternateRoute: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const closureId = `RC-${Date.now()}`;
    
    await ctx.db.insert("roadClosures", {
      closureId,
      roadName: args.roadName,
      location: args.location,
      coordinates: args.coordinates,
      reason: args.reason,
      status: "active",
      startTime: Date.now(),
      estimatedEndTime: Date.now() + args.estimatedDuration,
      alternateRoute: args.alternateRoute,
    });

    // Create alert for road closure
    await ctx.scheduler.runAfter(0, internal.smartCity.createRoadClosureAlert, {
      closureId,
      roadName: args.roadName,
      location: args.location,
      coordinates: args.coordinates,
      reason: args.reason,
    });
  },
});

// Alert Management
export const getActiveAlerts = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("alerts")
      .withIndex("by_status", (q) => q.eq("status", "active"))
      .order("desc")
      .collect();
  },
});

export const acknowledgeAlert = mutation({
  args: {
    alertId: v.id("alerts"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    await ctx.db.patch(args.alertId, {
      status: "acknowledged",
      supervisorId: userId,
      acknowledgedAt: Date.now(),
    });
  },
});

export const resolveAlert = mutation({
  args: {
    alertId: v.id("alerts"),
    resolution: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) {
      throw new Error("Not authenticated");
    }

    await ctx.db.patch(args.alertId, {
      status: "resolved",
      resolvedAt: Date.now(),
    });

    // Create incident record
    const alert = await ctx.db.get(args.alertId);
    if (alert) {
      await ctx.db.insert("incidents", {
        incidentId: `INC-${Date.now()}`,
        alertId: args.alertId,
        assignedTo: userId,
        timeline: [{
          timestamp: Date.now(),
          action: "Resolved",
          userId,
          notes: args.resolution,
        }],
        resolution: args.resolution,
      });
    }
  },
});

// IoT Sensor Data
export const getIoTSensors = query({
  args: {
    type: v.optional(v.union(v.literal("traffic"), v.literal("water"), v.literal("environment"), v.literal("power"))),
  },
  handler: async (ctx, args) => {
    if (args.type) {
      return await ctx.db
        .query("iotSensors")
        .withIndex("by_type", (q) => q.eq("type", args.type!))
        .collect();
    }
    return await ctx.db.query("iotSensors").collect();
  },
});

// Environmental Data
export const getEnvironmentalData = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("environmentalData")
      .withIndex("by_timestamp")
      .order("desc")
      .take(10);
  },
});

// Smart City Projects
export const getSmartProjects = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("smartProjects").collect();
  },
});

// AI Predictions
export const getAIPredictions = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("aiPredictions")
      .withIndex("by_confidence")
      .order("desc")
      .take(5);
  },
});

// System Analytics
export const getSystemAnalytics = query({
  args: {
    days: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const days = args.days || 7;
    return await ctx.db
      .query("systemAnalytics")
      .withIndex("by_date")
      .order("desc")
      .take(days);
  },
});

// Internal functions for alert creation
export const createTrafficAlert = internalMutation({
  args: {
    signalId: v.string(),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    stuckDuration: v.number(),
  },
  handler: async (ctx, args) => {
    const alertId = `TRA-${Date.now()}`;
    const minutes = Math.floor(args.stuckDuration / (1000 * 60));
    
    await ctx.db.insert("alerts", {
      alertId,
      type: "traffic_signal",
      severity: "high",
      location: args.location,
      coordinates: args.coordinates,
      description: `Traffic signal ${args.signalId} stuck for ${minutes} minutes`,
      status: "active",
      createdAt: Date.now(),
      escalated: false,
    });

    // Schedule AI summary generation
    await ctx.scheduler.runAfter(0, internal.smartCity.generateAISummary, {
      alertId,
      type: "traffic_signal",
      details: {
        signalId: args.signalId,
        location: args.location,
        stuckDuration: args.stuckDuration,
      },
    });
  },
});

export const createWaterAlert = internalMutation({
  args: {
    pipelineId: v.string(),
    zone: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    pressureDrop: v.number(),
    flowRateChange: v.number(),
  },
  handler: async (ctx, args) => {
    const alertId = `WAT-${Date.now()}`;
    
    await ctx.db.insert("alerts", {
      alertId,
      type: "water_burst",
      severity: "critical",
      location: args.zone,
      coordinates: args.coordinates,
      description: `Pipeline ${args.pipelineId} anomaly detected - Pressure drop: ${args.pressureDrop.toFixed(2)} bar`,
      status: "active",
      createdAt: Date.now(),
      escalated: false,
    });

    await ctx.scheduler.runAfter(0, internal.smartCity.generateAISummary, {
      alertId,
      type: "water_burst",
      details: {
        pipelineId: args.pipelineId,
        zone: args.zone,
        pressureDrop: args.pressureDrop,
        flowRateChange: args.flowRateChange,
      },
    });
  },
});

export const createRoadClosureAlert = internalMutation({
  args: {
    closureId: v.string(),
    roadName: v.string(),
    location: v.string(),
    coordinates: v.object({
      lat: v.number(),
      lng: v.number(),
    }),
    reason: v.string(),
  },
  handler: async (ctx, args) => {
    const alertId = `RCA-${Date.now()}`;
    
    await ctx.db.insert("alerts", {
      alertId,
      type: "road_closure",
      severity: "medium",
      location: args.location,
      coordinates: args.coordinates,
      description: `Road closure on ${args.roadName} - ${args.reason}`,
      status: "active",
      createdAt: Date.now(),
      escalated: false,
    });
  },
});

export const generateAISummary = internalAction({
  args: {
    alertId: v.string(),
    type: v.string(),
    details: v.any(),
  },
  handler: async (ctx, args) => {
    // Simulate AI summary generation (replace with actual AI API call)
    let summary = "";
    
    if (args.type === "traffic_signal") {
      summary = `🚦 TRAFFIC ALERT: Signal ${args.details.signalId} at ${args.details.location} has been malfunctioning for ${Math.floor(args.details.stuckDuration / 60000)} minutes. Immediate inspection required to prevent traffic congestion. Recommended action: Deploy traffic personnel and technical team.`;
    } else if (args.type === "water_burst") {
      summary = `💧 WATER INFRASTRUCTURE ALERT: Pipeline ${args.details.pipelineId} in ${args.details.zone} shows critical anomaly. Pressure drop of ${args.details.pressureDrop.toFixed(2)} bar detected. Potential burst or major leak. Immediate field response required to minimize water loss and service disruption.`;
    }

    // Update alert with AI summary
    const alert = await ctx.runQuery(internal.smartCity.getAlertByAlertId, {
      alertId: args.alertId,
    });
    
    if (alert) {
      await ctx.runMutation(internal.smartCity.updateAlertSummary, {
        alertId: alert._id,
        aiSummary: summary,
      });
    }
  },
});

export const getAlertByAlertId = internalQuery({
  args: { alertId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("alerts")
      .filter((q) => q.eq(q.field("alertId"), args.alertId))
      .first();
  },
});

export const updateAlertSummary = internalMutation({
  args: {
    alertId: v.id("alerts"),
    aiSummary: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.patch(args.alertId, {
      aiSummary: args.aiSummary,
    });
  },
});
