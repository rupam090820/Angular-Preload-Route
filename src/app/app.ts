import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Auth } from './auth';
import { RouterModule } from '@angular/router';
import { preloadService } from './preload-service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  public _AUth = inject(Auth);
  constructor(private _preloadService: preloadService) {}

  changeRole(e: any) {
    this._AUth.userRole.set(e.target.value);
    this.preLoadSoeRouteBasedOnRole();
  }

  preLoadSoeRouteBasedOnRole() {
    this._preloadService.trigger();
  }

  async loadEventsRouteChunk(path: string) {
    await this._preloadService.preloadRoute(path);
  }

  async loadDashboardChunk(path: string) {
    await this._preloadService.preloadRoute(path);
  }

  async loadAllChunks() {
    await this._preloadService.preloadMultipleRoutes(['events', 'dashboard', 'profile']);
  }
}
