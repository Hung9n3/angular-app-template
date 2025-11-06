import { AppEnvironment } from './environment.token';
import { safeLocalStorage } from './storage.util';

export function jwtOptionsFactory(env: AppEnvironment) {
  return {
    tokenGetter: () => {
      return getToken('access_token') ?? 'something bla bla bla';
    },
    allowedDomains: env.allowedDomains,
    disallowedRoutes: env.disallowedRoutes,
  };
}
export function getToken(key: string) {
  return safeLocalStorage()?.getItem(key);
}

export function setToken(token: string) {
  safeLocalStorage()?.setItem('access_token', token);
}

export function removeToken(key: string) {
  safeLocalStorage()?.removeItem(key);
}
