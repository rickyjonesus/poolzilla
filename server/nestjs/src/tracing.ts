import { NodeSDK } from '@opentelemetry/sdk-node';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
//import { useAzureMonitor } from '@azure/monitor-opentelemetry';
//import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base/build/src/export/SimpleSpanProcessor';

const otlpExporter = new OTLPTraceExporter({
    // url: "http://localhost:4318/v1/traces",
});

// const options = {
//     azureMonitorExporterOptions: {
//         connectionString:
//             process.env.APPLICATIONINSIGHTS_CONNECTION_STRING || "InstrumentationKey=1c10efe0-4b2b-4877-a347-57fc4ae2685f;IngestionEndpoint=https://eastus-8.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus.livediagnostics.monitor.azure.com/;ApplicationId=b54d1a73-5de3-4dd3-90e7-a7cdad5e0286",
//     },
//     spanProcessors: [new SimpleSpanProcessor(otlpExporter)],
// };

// useAzureMonitor(options);

const debugExporter = new ConsoleSpanExporter();
process.env.NODE_ENV = 'development'
const traceExporter = process.env.NODE_ENV === 'development'
    ? debugExporter
    : new OTLPTraceExporter();
export const otelSDK = new NodeSDK({
    traceExporter: traceExporter,
    serviceName: 'poolzilla-backend',
    instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation()]
});

