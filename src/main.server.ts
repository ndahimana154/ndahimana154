import { bootstrapApplication } from '@angular/platform-browser';
import { config } from './app.config.server';
import { AppSetupComponent } from './appSetup.component';

const bootstrap = () => bootstrapApplication(AppSetupComponent, config);

export default bootstrap;
