import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import mixpanel from "mixpanel-browser";

import './tracing';

mixpanel.init("2dc02869ed0b7a6b6a65464160a49422", {
  debug: true,
  track_pageview: true,
  persistence: "localStorage",
  autocapture: true,
  record_sessions_percent: 100
});

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));