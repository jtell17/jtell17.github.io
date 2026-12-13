import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../services/auth';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);

  const isAuthAPI =
    req.url.endsWith('/login') ||
    req.url.endsWith('/register');

  if (auth.isLoggedIn() && !isAuthAPI) {
    const token = auth.getToken();

    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(authReq);
  }

  return next(req);
};
