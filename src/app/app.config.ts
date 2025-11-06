import {
  ApplicationConfig,
  importProvidersFrom,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import {
  HTTP_INTERCEPTORS,
  provideHttpClient,
  withFetch,
  withInterceptors,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { JWT_OPTIONS, JwtInterceptor, JwtModule } from '@auth0/angular-jwt';
import { BASE_API_URL, ENVIRONMENT } from './core/environment.token';
import { environment } from '../environments/environment';
import { jwtOptionsFactory } from './core/token.util';
import { TodoHttpInterceptor } from './features/todo/interceptors/todo.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    //whenever env is created somewhere, it will read the file environment again -> change env setting not need to rebuild app
    { provide: ENVIRONMENT, useValue: environment },
    { provide: BASE_API_URL, useValue: environment.baseApiServiceUrl },
    //interceptors r applied on chain
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true,
    },
    { provide: HTTP_INTERCEPTORS, useClass: TodoHttpInterceptor, multi: true },
    importProvidersFrom([
      //this allow to use jwt interceptor for specifics endpoint. instead of write a custom
      JwtModule.forRoot({
        jwtOptionsProvider: {
          provide: JWT_OPTIONS,
          useFactory: jwtOptionsFactory,
          deps: [ENVIRONMENT],
        },
      }),
    ]),
  ],
};
