import { NodeSDK } from '@opentelemetry/sdk-node';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

const debugExporter = new ConsoleSpanExporter();
const traceExporter = process.env.NODE_ENV === 'development'
    ? debugExporter
    : new OTLPTraceExporter();
export const otelSDK = new NodeSDK({
    traceExporter: traceExporter,
    serviceName: 'poolzilla-backend',
    instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation()]
});

