// Azure Monitor OpenTelemetry Tracing with Auto-Instrumentation
import { config } from "dotenv";
config();

import { AzureMonitorTraceExporter } from "@azure/monitor-opentelemetry-exporter";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { BatchSpanProcessor } from "@opentelemetry/sdk-trace-base";
import { ConsoleSpanExporter } from "@opentelemetry/sdk-trace-node";
import { ATTR_SERVICE_NAME, ATTR_SERVICE_VERSION } from "@opentelemetry/semantic-conventions";

const AI_CONNECTION_STRING = process.env.APPLICATIONINSIGHTS_CONNECTION_STRING || "";
const isProduction = true;

let sdk: NodeSDK | undefined;

if (!AI_CONNECTION_STRING) {
  console.warn("⚠️ APPLICATIONINSIGHTS_CONNECTION_STRING not set. Tracing will be disabled.");
} else {
  // Create exporter based on environment
  const exporter = isProduction ? new AzureMonitorTraceExporter({ connectionString: AI_CONNECTION_STRING }) : new ConsoleSpanExporter();

  // Define resource attributes for the service
  const resource = resourceFromAttributes({
    [ATTR_SERVICE_NAME]: process.env.OTEL_SERVICE_NAME || "homeworth-backend",
    [ATTR_SERVICE_VERSION]: process.env.npm_package_version || "1.0.0",
    "service.namespace": "homeworth",
    "deployment.environment": process.env.NODE_ENV || "development",
  });

  // Create and configure the NodeSDK with auto-instrumentation
  sdk = new NodeSDK({
    resource,
    spanProcessor: new BatchSpanProcessor(exporter, {
      maxQueueSize: 1000,
      scheduledDelayMillis: 5000,
      exportTimeoutMillis: 5000, // Timeout for export operations
    }),
    instrumentations: [
      getNodeAutoInstrumentations({
        // Customize auto-instrumentation options
        "@opentelemetry/instrumentation-http": { enabled: false }, // Disabled to avoid listener issues
        "@opentelemetry/instrumentation-express": { enabled: true },
        "@opentelemetry/instrumentation-nestjs-core": { enabled: true },
        "@opentelemetry/instrumentation-pg": { enabled: true },
        "@opentelemetry/instrumentation-fs": { enabled: false }, // Disabled to avoid path resolution issues
      }),
    ],
  });

  if (!sdk) throw new Error("OpenTelemetry SDK initialization failed");

  // Start the SDK
  try {
    sdk.start();
    console.log(`✅ OpenTelemetry tracing initialized with ${isProduction ? "Azure Monitor" : "Console"} Exporter`);
    console.log(`🔑 Connection string configured: ${AI_CONNECTION_STRING ? "Yes" : "No"}`);
    console.log(`📊 Service: ${process.env.OTEL_SERVICE_NAME || "homeworth-backend"}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || "development"}`);
  } catch (error) {
    console.error("❌ Error initializing OpenTelemetry:", error);
  }

  // Graceful shutdown
  process.on("SIGTERM", () => {
    sdk
      ?.shutdown()
      .then(() => console.log("🛑 OpenTelemetry shut down successfully"))
      .catch((err) => console.error("❌ Error shutting down OpenTelemetry", err))
      .finally(() => process.exit(0));
  });
}

export default sdk;
