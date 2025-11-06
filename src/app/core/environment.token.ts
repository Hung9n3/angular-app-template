import { InjectionToken } from '@angular/core';
import { environment } from '../../environments/environment';

export interface AppEnvironment {
  baseApiServiceUrl: string,
  authApiServiceUrl: string,
  allowedDomains: string[],
  disallowedRoutes: string[]
}

export const ENVIRONMENT = new InjectionToken<AppEnvironment>('environment', {
  providedIn: 'root',
  factory: () => environment
});
export const BASE_API_URL = new InjectionToken<string>('BASE_API_URL');
