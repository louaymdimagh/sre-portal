import { Component, inject, computed, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { InfrastructureService } from '../../services/infrastructure.service';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './item-list.html',
  styleUrl: './item-list.scss'
})
export class ItemList {
  private router = inject(Router);
  private authService = inject(AuthService);
  private infrastructureService = inject(InfrastructureService);

  currentUser = this.authService.currentUser;
  allResources = this.infrastructureService.resources;
  searchQuery = signal('');
  selectedStatus = signal('All');

  statusOptions = ['All', 'Online', 'Offline', 'Error', 'Starting', 'Stopping'];

  filteredResources = computed(() => {
    const q = this.searchQuery().toLowerCase().trim();
    const status = this.selectedStatus();
    return this.allResources().filter(r => {
      const matchesSearch = !q || r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q) || r.region.toLowerCase().includes(q);
      const matchesStatus = status === 'All' || r.status === status;
      return matchesSearch && matchesStatus;
    });
  });

  onSearch(value: string) {
    this.searchQuery.set(value);
  }

  onFilterStatus(value: string) {
    this.selectedStatus.set(value);
  }

  startResource(id: number) {
    this.infrastructureService.startResource(id);
  }

  stopResource(id: number) {
    this.infrastructureService.stopResource(id);
  }

  deleteResource(id: number) {
    if (confirm('Delete this resource?')) {
      this.infrastructureService.deleteResource(id);
    }
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
