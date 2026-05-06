import { Injectable, signal } from '@angular/core';
import { Resource, ResourceStatus } from '../models/resource.model';

@Injectable({
  providedIn: 'root'
})
export class InfrastructureService {
  resources = signal<Resource[]>([
    { id: 1, name: 'prod-web-01', type: 'VM', status: 'Online', cpuUsage: 42, memoryUsage: 8.2, region: 'eu-west-1', environment: 'Production' },
    { id: 2, name: 'prod-web-02', type: 'VM', status: 'Online', cpuUsage: 61, memoryUsage: 12.5, region: 'eu-west-1', environment: 'Production' },
    { id: 3, name: 'prod-db-primary', type: 'Database', status: 'Online', cpuUsage: 28, memoryUsage: 24.0, region: 'eu-west-1', environment: 'Production' },
    { id: 4, name: 'prod-lb-01', type: 'LoadBalancer', status: 'Online', cpuUsage: 15, memoryUsage: 2.1, region: 'eu-west-1', environment: 'Production' },
    { id: 5, name: 'staging-api-01', type: 'Container', status: 'Online', cpuUsage: 33, memoryUsage: 4.8, region: 'us-east-1', environment: 'Staging' },
    { id: 6, name: 'staging-db-01', type: 'Database', status: 'Offline', cpuUsage: 0, memoryUsage: 0, region: 'us-east-1', environment: 'Staging' },
    { id: 7, name: 'dev-app-01', type: 'Container', status: 'Error', cpuUsage: 95, memoryUsage: 31.2, region: 'us-east-1', environment: 'Development' },
    { id: 8, name: 'prod-storage-01', type: 'Storage', status: 'Online', cpuUsage: 8, memoryUsage: 1.5, region: 'eu-central-1', environment: 'Production' },
    { id: 9, name: 'dev-net-gw', type: 'Network', status: 'Online', cpuUsage: 22, memoryUsage: 3.3, region: 'us-west-2', environment: 'Development' },
    { id: 10, name: 'prod-cache-01', type: 'Container', status: 'Online', cpuUsage: 54, memoryUsage: 6.7, region: 'eu-west-1', environment: 'Production' },
  ]);

  private intervalId: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.startFluctuations();
  }

  private startFluctuations() {
    this.intervalId = setInterval(() => {
      this.fluctuateMetrics();
    }, 3000);
  }

  private fluctuateMetrics() {
    this.resources.update(res =>
      res.map(r => {
        if (r.status !== 'Online') return r;
        const cpu = Math.max(5, Math.min(99, r.cpuUsage + (Math.random() * 10 - 5)));
        const mem = Math.max(1, Math.min(32, r.memoryUsage + (Math.random() * 2 - 1)));
        return { ...r, cpuUsage: Math.round(cpu), memoryUsage: Math.round(mem * 10) / 10 };
      })
    );
  }

  private updateResourceStatus(id: number, status: ResourceStatus): void {
    this.resources.update(res =>
      res.map(r => r.id === id ? { ...r, status } : r)
    );
  }

  private updateResourceMetrics(id: number, cpu: number, mem: number): void {
    this.resources.update(res =>
      res.map(r => r.id === id ? { ...r, cpuUsage: cpu, memoryUsage: mem } : r)
    );
  }

  startResource(id: number): void {
    this.updateResourceStatus(id, 'Starting');
    setTimeout(() => {
      this.updateResourceStatus(id, 'Online');
      this.updateResourceMetrics(id, Math.floor(Math.random() * 50) + 10, Math.round((Math.random() * 8 + 2) * 10) / 10);
    }, 2000);
  }

  stopResource(id: number): void {
    this.updateResourceStatus(id, 'Stopping');
    setTimeout(() => {
      this.updateResourceStatus(id, 'Offline');
      this.updateResourceMetrics(id, 0, 0);
    }, 2000);
  }

  deleteResource(id: number): void {
    this.resources.update(res => res.filter(r => r.id !== id));
  }

  addResource(resource: Omit<Resource, 'id'>): void {
    const newId = Math.max(...this.resources().map(r => r.id), 0) + 1;
    const newResource: Resource = { ...resource, id: newId };
    this.resources.update(res => [...res, newResource]);
  }
}
