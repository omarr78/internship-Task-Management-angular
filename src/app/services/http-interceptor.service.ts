import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthenticationService } from './authentication.service';

export const HttpInterceptorService: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthenticationService);
  let token = authService.getToken();

  if (token) {
    req = req.clone({
      setHeaders: { Authorization: token }
    });
  }


  return next(req);
};
