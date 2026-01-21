import { Injectable } from '@angular/core';
import { RouterPreloader } from '@angular/router';
import { routes } from './app.routes';
/**
 * Manual Route Preloading Service
 *
 * @description
 * Provides fine-grained control over Angular route preloading, enabling
 * on-demand preloading of lazy-loaded routes based on user interactions
 * or application state changes.
 *
 * @usageNotes
 * ### Basic Usage
 * ```typescript
 * constructor(private preloadService: PreloadService) {}
 *
 * // Trigger global preloading strategy
 * this.preloadService.trigger();
 *
 * // Preload specific route
 * await this.preloadService.preloadRoute('dashboard');
 *
 * // Preload multiple routes
 * await this.preloadService.preloadMultipleRoutes(['events', 'profile', 'settings']);
 * ```
 *
 * ### Use Cases
 * - Preload routes after user authentication
 * - Preload routes on button hover/click
 * - Conditional preloading based on user role
 * - Optimize initial bundle size with strategic preloading
 *
 */
@Injectable({
  providedIn: 'root',
})
export class preloadService {
  /**
   * Angular's internal preloader service
   * @description Executes the configured preloading strategy (e.g., PreloadAllModules, SelectivePreloadingStrategy)
   */
  constructor(private preloader: RouterPreloader) {}

  /**
   * Activates Angular's configured preloading strategy
   *
   * @description
   * Manually triggers the router's preloading mechanism. Useful for delaying
   * preloading until after critical application initialization or user events.
   *
   * @remarks
   * This method respects the preloading strategy configured in the router
   * (e.g., PreloadAllModules, NoPreloading, or custom strategies).
   *
   * @example
   * ```typescript
   * // Delay preloading until after user login
   * async onLoginSuccess() {
   *   this.preloadService.trigger();
   * }
   * ```
   */
  trigger() {
    this.preloader.preload();
  }

  /**
   * Preloads a single lazy-loaded route on demand
   *
   * @description
   * Directly invokes the route's `loadComponent` function to fetch and cache
   * the route's JavaScript bundle, bypassing Angular's automatic preloading
   * strategies for immediate, targeted preloading.
   *
   * @param path - Route path as defined in app.routes (e.g., 'dashboard', 'events')
   * @returns Promise resolving to `true` if preload succeeds, `false` otherwise
   *
   * @remarks
   * - Route must be configured with `loadComponent` (lazy-loaded)
   * - Does not navigate to the route, only downloads the bundle
   * - Subsequent navigation to the route will be instantaneous
   * - Fails silently if route doesn't exist or isn't lazy-loaded
   *
   * @example
   * onDashboardHover() {
   *   this.preloadService.preloadRoute('dashboard');
   * }
   * ```
   */
  async preloadRoute(path: string): Promise<boolean> {
    try {
      // Find the route configuration by path
      const route = routes.find((r) => r.path === path);
      // Guard: route must exist and be lazy-loaded
      if (!route || !route.loadComponent) {
        console.warn(`Route "${path}" not found or not lazy-loaded`);
        return false;
      }
      // Invoke lazy loader to fetch the component bundle
      await route.loadComponent();
      console.log(` Route "${path}" preloaded successfully`);
      return true;
    } catch (error) {
      console.error(` Failed to preload route "${path}":`, error);
      return false;
    }
  }
  /**
   * Preloads multiple lazy routes concurrently
   *
   * @description
   * Efficiently preloads multiple routes in parallel using Promise.all,
   * optimizing network usage and reducing overall preload time.
   *
   * @param paths - Array of route paths to preload simultaneously
   * @returns Promise that resolves when all routes have completed (success or failure)
   *
   * @remarks
   * - All routes are loaded in parallel for optimal performance
   * - Individual route failures don't prevent other routes from loading
   * - Each route logs its own success/failure independently
   *
   * // Preload critical routes on app idle
   * onAppIdle() {
   *   this.preloadService.preloadMultipleRoutes(['events', 'settings', 'help']);
   * }
   * ```
   */
  async preloadMultipleRoutes(paths: string[]): Promise<void> {
    await Promise.all(paths.map((path) => this.preloadRoute(path)));
  }
}
