
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { SimpleSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { useAzureMonitor } from '@azure/monitor-opentelemetry';
import { HttpExceptionFilter } from './infrastructure/filters/httpexception.filter';

declare const module: any;

async function bootstrap() {
  const otlpExporter = new OTLPTraceExporter({
    // url: "http://localhost:4318/v1/traces",
  });

  const options = {
    azureMonitorExporterOptions: {
      connectionString:
        process.env.APPLICATIONINSIGHTS_CONNECTION_STRING || "InstrumentationKey=1c10efe0-4b2b-4877-a347-57fc4ae2685f;IngestionEndpoint=https://eastus-8.in.applicationinsights.azure.com/;LiveEndpoint=https://eastus.livediagnostics.monitor.azure.com/;ApplicationId=b54d1a73-5de3-4dd3-90e7-a7cdad5e0286",
    },
    spanProcessors: [new SimpleSpanProcessor(otlpExporter)],
    enableLiveMetrics: true,
  };

  useAzureMonitor(options);


  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
  if (module.hot) {
    module.hot.accept();
    module.hot.dispose(() => app.close());
  }


}
bootstrap();
