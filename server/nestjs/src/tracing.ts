import { NodeSDK } from '@opentelemetry/sdk-node';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
import { ExpressInstrumentation } from '@opentelemetry/instrumentation-express';
import { ConsoleSpanExporter } from '@opentelemetry/sdk-trace-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { MongooseInstrumentation } from '@opentelemetry/instrumentation-mongoose';
import { NestInstrumentation } from '@opentelemetry/instrumentation-nestjs-core';

export function initTracing(nodeEnv: string) {
    const debugExporter = new ConsoleSpanExporter();
    const traceExporter = nodeEnv === 'development'
        ? debugExporter
        : new OTLPTraceExporter();
    const otelSDK = new NodeSDK({
        traceExporter: traceExporter,
        serviceName: 'poolzilla-backend',
        instrumentations: [new HttpInstrumentation(), new ExpressInstrumentation(), new MongooseInstrumentation(), new NestInstrumentation()]
    });

    otelSDK.start();
    return otelSDK;
}
