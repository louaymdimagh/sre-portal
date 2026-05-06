import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { InfrastructureService } from '../../services/infrastructure.service';
import { ResourceType, Environment } from '../../models/resource.model';

@Component({
  selector: 'app-item-create',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './item-create.html',
  styleUrl: './item-create.scss'
})
export class ItemCreate {
  private router = inject(Router);
  private authService = inject(AuthService);
  private infrastructureService = inject(InfrastructureService);

  currentUser = this.authService.currentUser;

  name = signal('');
  type = signal<ResourceType>('VM');
  region = signal('eu-west-1');
  environment = signal<Environment>('Development');
  submitted = signal(false);

  resourceTypes: ResourceType[] = ['VM', 'Container', 'Database', 'LoadBalancer', 'Storage', 'Network'];
  regions = ['eu-west-1', 'eu-central-1', 'us-east-1', 'us-west-2', 'ap-southeast-1'];
  environments: Environment[] = ['Production', 'Staging', 'Development'];

  submit() {
    if (!this.name().trim()) return;
    this.infrastructureService.addResource({
      name: this.name(),
      type: this.type(),
      status: 'Starting',
      cpuUsage: 0,
      memoryUsage: 0,
      region: this.region(),
      environment: this.environment()
    });
    this.submitted.set(true);
    setTimeout(() => {
      this.router.navigate(['/inventory']);
    }, 1500);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
