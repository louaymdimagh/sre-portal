import { Component, inject, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NgxChartsModule, Color, ScaleType } from '@swimlane/ngx-charts';
import { AuthService } from '../../services/auth.service';
import { InfrastructureService } from '../../services/infrastructure.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink, NgxChartsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private router = inject(Router);
  private authService = inject(AuthService);
  private infrastructureService = inject(InfrastructureService);

  resources = this.infrastructureService.resources;
  currentUser = this.authService.currentUser;

  totalResources = computed(() => this.resources().length);
  onlineResources = computed(() => this.resources().filter(r => r.status === 'Online').length);
  offlineResources = computed(() => this.resources().filter(r => r.status === 'Offline').length);
  errorResources = computed(() => this.resources().filter(r => r.status === 'Error').length);
  healthPercentage = computed(() =>
    this.totalResources() > 0
      ? Math.round((this.onlineResources() / this.totalResources()) * 100)
      : 0
  );

  cpuChartData = computed(() =>
    this.resources()
      .filter(r => r.status === 'Online')
      .map(r => ({ name: r.name, value: r.cpuUsage }))
  );

  memoryChartData = computed(() =>
    this.resources()
      .filter(r => r.status === 'Online')
      .map(r => ({ name: r.name, value: r.memoryUsage }))
  );

  colorScheme: Color = { 
    name: 'custom', 
    selectable: true, 
    group: ScaleType.Ordinal, 
    domain: ['#6366f1', '#8b5cf6', '#a78bfa', '#c4b5fd', '#818cf8', '#4f46e5', '#7c3aed', '#9333ea'] 
  };
  memColorScheme: Color = { 
    name: 'customMem', 
    selectable: true, 
    group: ScaleType.Ordinal, 
    domain: ['#06b6d4', '#0891b2', '#0e7490', '#155e75', '#22d3ee', '#67e8f9', '#a5f3fc', '#cffafe'] 
  };

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
