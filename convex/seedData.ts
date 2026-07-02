import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedSmartCityData = mutation({
  args: {},
  handler: async (ctx) => {
    // Seed Traffic Signals
    const trafficSignals = [
      {
        signalId: "TS-001",
        location: "Gandhipuram Central Bus Stand",
        coordinates: { lat: 11.0168, lng: 76.9558 },
        status: "normal" as const,
        currentPhase: "green" as const,
        phaseStartTime: Date.now() - 60000,
        lastUpdate: Date.now(),
        isOperational: true,
      },
      {
        signalId: "TS-002",
        location: "Town Hall Junction",
        coordinates: { lat: 11.0041, lng: 76.9674 },
        status: "normal" as const,
        currentPhase: "red" as const,
        phaseStartTime: Date.now() - 30000,
        lastUpdate: Date.now(),
        isOperational: true,
      },
      {
        signalId: "TS-003",
        location: "Ukkadam Flyover",
        coordinates: { lat: 10.9925, lng: 76.9618 },
        status: "warning" as const,
        currentPhase: "yellow" as const,
        phaseStartTime: Date.now() - 180000,
        lastUpdate: Date.now(),
        isOperational: true,
      },
      {
        signalId: "TS-004",
        location: "Saibaba Colony",
        coordinates: { lat: 11.0510, lng: 76.9674 },
        status: "normal" as const,
        currentPhase: "green" as const,
        phaseStartTime: Date.now() - 45000,
        lastUpdate: Date.now(),
        isOperational: true,
      },
      {
        signalId: "TS-005",
        location: "Avinashi Road Junction",
        coordinates: { lat: 11.0296, lng: 76.9750 },
        status: "critical" as const,
        currentPhase: "red" as const,
        phaseStartTime: Date.now() - 400000,
        lastUpdate: Date.now(),
        isOperational: false,
      },
    ];

    for (const signal of trafficSignals) {
      await ctx.db.insert("trafficSignals", signal);
    }

    // Seed Water Pipelines
    const waterPipelines = [
      {
        pipelineId: "WP-001",
        zone: "Peelamedu Zone 1",
        coordinates: { lat: 11.0296, lng: 76.9750 },
        pressure: 4.2,
        flowRate: 150.5,
        status: "normal" as const,
        lastMaintenance: Date.now() - 86400000 * 30,
      },
      {
        pipelineId: "WP-002",
        zone: "RS Puram Zone",
        coordinates: { lat: 11.0041, lng: 76.9674 },
        pressure: 3.8,
        flowRate: 120.3,
        status: "normal" as const,
        lastMaintenance: Date.now() - 86400000 * 45,
      },
      {
        pipelineId: "WP-003",
        zone: "Peelamedu Zone 3",
        coordinates: { lat: 11.0510, lng: 76.9674 },
        pressure: 2.1,
        flowRate: 85.2,
        status: "critical" as const,
        lastMaintenance: Date.now() - 86400000 * 60,
      },
    ];

    for (const pipeline of waterPipelines) {
      await ctx.db.insert("waterPipelines", pipeline);
    }

    // Seed Road Closures
    const roadClosures = [
      {
        closureId: "RC-001",
        roadName: "Avinashi Road",
        location: "Near Peelamedu Junction",
        coordinates: { lat: 11.0296, lng: 76.9750 },
        reason: "Metro construction work",
        status: "active" as const,
        startTime: Date.now() - 86400000 * 2,
        estimatedEndTime: Date.now() + 86400000 * 30,
        alternateRoute: "Use Trichy Road via Singanallur",
      },
    ];

    for (const closure of roadClosures) {
      await ctx.db.insert("roadClosures", closure);
    }

    // Seed IoT Sensors
    const iotSensors = [
      {
        sensorId: "IOT-001",
        type: "traffic" as const,
        location: "Gandhipuram",
        coordinates: { lat: 11.0168, lng: 76.9558 },
        data: { value: 85, unit: "vehicles/min", timestamp: Date.now() },
        status: "online" as const,
        batteryLevel: 92,
      },
      {
        sensorId: "IOT-002",
        type: "water" as const,
        location: "Peelamedu",
        coordinates: { lat: 11.0296, lng: 76.9750 },
        data: { value: 4.2, unit: "bar", timestamp: Date.now() },
        status: "online" as const,
        batteryLevel: 78,
      },
      {
        sensorId: "IOT-003",
        type: "environment" as const,
        location: "Race Course",
        coordinates: { lat: 11.0041, lng: 76.9674 },
        data: { value: 65, unit: "AQI", timestamp: Date.now() },
        status: "online" as const,
        batteryLevel: 88,
      },
    ];

    for (const sensor of iotSensors) {
      await ctx.db.insert("iotSensors", sensor);
    }

    // Seed Smart City Projects
    const smartProjects = [
      {
        projectId: "SP-001",
        name: "Smart Poles with Wi-Fi and Cameras",
        description: "Installation of intelligent street poles with integrated Wi-Fi hotspots and surveillance cameras across major roads",
        category: "completed" as const,
        timeline: {
          startDate: Date.now() - 86400000 * 365,
          endDate: Date.now() - 86400000 * 180,
        },
        progress: 100,
        budget: 15000000,
        location: "City-wide",
        benefits: ["Enhanced connectivity", "Improved security", "Smart lighting"],
      },
      {
        projectId: "SP-002",
        name: "Intelligent Transport System (ITS)",
        description: "Advanced traffic management system with real-time monitoring and adaptive signal control",
        category: "completed" as const,
        timeline: {
          startDate: Date.now() - 86400000 * 300,
          endDate: Date.now() - 86400000 * 90,
        },
        progress: 100,
        budget: 25000000,
        location: "Major junctions",
        benefits: ["Reduced congestion", "Faster commute", "Lower emissions"],
      },
      {
        projectId: "SP-003",
        name: "Smart Water Metering",
        description: "IoT-enabled water meters for real-time consumption monitoring and leak detection",
        category: "ongoing" as const,
        timeline: {
          startDate: Date.now() - 86400000 * 120,
          endDate: Date.now() + 86400000 * 60,
        },
        progress: 65,
        budget: 18000000,
        location: "Residential areas",
        benefits: ["Water conservation", "Accurate billing", "Leak prevention"],
      },
      {
        projectId: "SP-004",
        name: "AI-based Waste Management System",
        description: "Smart bins with sensors and AI-powered route optimization for waste collection",
        category: "planned" as const,
        timeline: {
          startDate: Date.now() + 86400000 * 30,
          endDate: Date.now() + 86400000 * 180,
        },
        progress: 0,
        budget: 12000000,
        location: "Commercial areas",
        benefits: ["Efficient collection", "Cost reduction", "Cleaner city"],
      },
    ];

    for (const project of smartProjects) {
      await ctx.db.insert("smartProjects", project);
    }

    // Seed Environmental Data
    const environmentalData = [
      {
        location: "Gandhipuram",
        coordinates: { lat: 11.0168, lng: 76.9558 },
        airQuality: { aqi: 65, pm25: 35, pm10: 45, co2: 410 },
        weather: { temperature: 28, humidity: 72, rainfall: 0, windSpeed: 12 },
        timestamp: Date.now(),
      },
      {
        location: "Race Course",
        coordinates: { lat: 11.0041, lng: 76.9674 },
        airQuality: { aqi: 58, pm25: 28, pm10: 38, co2: 395 },
        weather: { temperature: 27, humidity: 75, rainfall: 0, windSpeed: 15 },
        timestamp: Date.now(),
      },
    ];

    for (const data of environmentalData) {
      await ctx.db.insert("environmentalData", data);
    }

    // Seed AI Predictions
    const aiPredictions = [
      {
        predictionId: "AI-001",
        type: "traffic_congestion" as const,
        location: "Gandhipuram Central",
        confidence: 0.85,
        predictedDate: Date.now() + 86400000 * 2,
        description: "High probability of traffic congestion during evening rush hours",
        recommendations: ["Deploy additional traffic personnel", "Activate alternate routes", "Extend signal timings"],
        status: "pending" as const,
        createdAt: Date.now(),
      },
      {
        predictionId: "AI-002",
        type: "pipeline_failure" as const,
        location: "Peelamedu Zone 3",
        confidence: 0.78,
        predictedDate: Date.now() + 86400000 * 5,
        description: "Pipeline showing stress indicators, potential failure within 5 days",
        recommendations: ["Schedule preventive maintenance", "Prepare backup water supply", "Alert residents"],
        status: "pending" as const,
        createdAt: Date.now(),
      },
    ];

    for (const prediction of aiPredictions) {
      await ctx.db.insert("aiPredictions", prediction);
    }

    return { success: true, message: "Smart city data seeded successfully" };
  },
});
