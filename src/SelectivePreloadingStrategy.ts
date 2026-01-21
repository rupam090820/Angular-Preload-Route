import { inject, Injectable, signal } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';
import { Auth } from './app/auth';
/**
 * Selective Preloading Strategy
 *
 * A custom Angular preloading strategy that selectively preloads routes based on user roles.
 * This strategy implements the PreloadingStrategy interface to control which lazy-loaded
 * routes should be preloaded after the application bootstraps.
 *
 * @description
 * The strategy checks each route's `data.role` property and compares it with the current
 * user's role. Only routes that match the user's role will be preloaded, optimizing
 * the initial bundle size while ensuring relevant routes are ready when needed.
 *
 * @example
 * // Route configuration
 * {
 *   path: 'dashboard',
 *   loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard),
 *   data: { role: ['Admin', 'User'] }
 * }
 *
 * @example
 * // App configuration
 * provideRouter(routes, withPreloading(SelectivePreloadingStrategy))
 *
 */
@Injectable({ providedIn: 'root' })
export class SelectivePreloadingStrategy implements PreloadingStrategy {
  /**
   * Authentication service instance
   * @description Injected Auth service to access the current user's role
   */
  auth = inject(Auth);

  /**
   * Current user role signal
   * @description Reactive signal that holds the current user's role.
   * Updated on each preload check to ensure the latest role is used.
   * @type {WritableSignal<string>}
   */
  userRole = signal<string>('');
  /**
   * Preload implementation method
   *
   * @description
   * Determines whether a specific route should be preloaded based on the user's role.
   * This method is called automatically by Angular's router for each lazy-loaded route
   * during the preloading phase.
   *
   * @param {Route} route - The route configuration object to evaluate for preloading
   * @param {() => Observable<any>} load - Function that triggers the actual lazy loading of the route
   *
   * @returns {Observable<any>}
   * - Returns the result of `load()` if the route should be preloaded
   * - Returns `of(null)` if the route should be skipped
   *
   * @remarks
   * The method performs the following checks:
   * 1. Updates the userRole signal with the latest role from Auth service
   * 2. Checks if route has role-based restrictions in route.data['role']
   * 3. Verifies if the current user's role is included in the allowed roles array
   * 4. Preloads the route if authorized, skips otherwise
   *
   * @example
   * // This method is called automatically by Angular Router
   * // For a route with data: { role: ['Admin', 'User'] }
   * // If current user role is 'Admin', the route will be preloaded
   * // If current user role is 'Guest', the route will be skipped
   */
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    this.userRole.set(this.auth.userRole());

    // Check if route has role restrictions and if current user role is authorized
    if (route.data?.['role'] && route.data['role'].includes(this.userRole())) {
      console.log(` Preloading route: ${route.path} for role ${this.userRole()}`);
      // Trigger the lazy loading of the route
      return load();
    } else {
      console.log(`Skipping route: ${route.path} `);
    }
    // Return empty observable for skipped routes
    return of(null);
  }
}
