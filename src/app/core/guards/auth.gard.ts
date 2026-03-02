import { inject } from '@angular/core';
import { CanActivateFn, Router, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';
export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  if (!token) return router.createUrlTree(['/login']);

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));

    if (payload.exp * 1000 < Date.now()) {
      authService.logout();
      return router.createUrlTree(['/login']);
    }

    const expectedRole = route.data?.['role'];
    const userRole =
    (payload.role || payload.roles?.[0] || payload.authorities?.[0] || '').replace('ROLE_', '').toLowerCase();

    if (expectedRole && userRole !== expectedRole.toLowerCase()) {
  return router.createUrlTree(['/unauthorized']);
  }
    // const userRole =
    //   payload.role ||
    //   payload.roles?.[0] ||
    //   payload.authorities?.[0];

    // if (expectedRole && userRole !== expectedRole) {
    //   return router.createUrlTree(['/unauthorized']);
    // }

    return true;

  } catch {
    authService.logout();
    return router.createUrlTree(['/login']);
  }
};
// export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
//   const authService = inject(AuthService);
//   const router = inject(Router);

//   const token = authService.getToken();

//   if (!token) {
//     return router.createUrlTree(['/login']);
//   }

//   try {
//     const payload = JSON.parse(atob(token.split('.')[1]));

//     if (payload.exp * 1000 < Date.now()) {
//       authService.logout();
//       return router.createUrlTree(['/login']);
//     }

//     const expectedRole = route.data?.['role'];

//     if (expectedRole && payload.role !== expectedRole) {
//       return router.createUrlTree(['/unauthorized']);
//     }

//     return true;

//   } catch {
//     authService.logout();
//     return router.createUrlTree(['/login']);
//   }
// };

// export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
//   const authService = inject(AuthService);
//   const router = inject(Router);
//   const token = authService.getToken();

//   // Pas de token → redirige login
//   if (!token) {
//     router.navigate(['/login']);
//     return false; }

//   try {
//     const payload = JSON.parse(atob(token.split('.')[1]));

//     // Vérifier expiration
//     if (payload.exp * 1000 < Date.now()) {
//       authService.logout();
//       router.navigate(['/login']);
//       return false;
//     }

//     // Vérifier rôle si indiqué dans la route
//     const expectedRole = route.data?.['role'];

//     if (expectedRole && !payload.role.includes(expectedRole)) {
//       return router.createUrlTree(['/unauthorized']);
//      }

//     return true;
//   }
//    catch (error) {
//     // Token invalide
//     authService.logout();
//     router.navigate(['/login']);
//     return false;
//   }
// };