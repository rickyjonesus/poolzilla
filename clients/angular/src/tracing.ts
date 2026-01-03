
import { registerInstrumentations } from '@opentelemetry/instrumentation';
import { BatchSpanProcessor, WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { getWebAutoInstrumentations } from '@opentelemetry/auto-instrumentations-web';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { resourceFromAttributes } from '@opentelemetry/resources';
import { SemanticResourceAttributes } from '@opentelemetry/semantic-conventions';

const resource = resourceFromAttributes({
    [SemanticResourceAttributes.SERVICE_NAME]: "SPA Test"
});
const providerConfig = {
    resource,
    spanProcessors: [new BatchSpanProcessor(new OTLPTraceExporter(
        { url: 'http://localhost:4318' }
    ))],
};

const provider = new WebTracerProvider(providerConfig);
provider.register();

registerInstrumentations({
    instrumentations: [
        getWebAutoInstrumentations(),
    ],
});

