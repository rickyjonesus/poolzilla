import { NodeSDK } from '@opentelemetry/sdk-node';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

const debugExporter = new ConsoleSpanExporter();
process.env.NODE_ENV = 'production';
const traceExporter = process.env.NODE_ENV === 'development'
    ? debugExporter
    : new OTLPTraceExporter({
        url: 'http://localhost:4318'
    });
export const otelSDK = new NodeSDK({
    traceExporter: traceExporter,
    serviceName: 'poolzilla',
    instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation()]
});

