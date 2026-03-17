import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app.config';
import { AppSetupComponent } from './appSetup.component';

bootstrapApplication(AppSetupComponent, appConfig)
  .catch((err) => console.error(err));
