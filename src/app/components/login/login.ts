import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private router = inject(Router);
  private authService = inject(AuthService);

  login(role: 'Developer' | 'SRE Admin') {
    const username = role === 'Developer' ? 'dev.user' : 'sre.admin';
    this.authService.login(username, role);
    this.router.navigate(['/dashboard']);
  }
}
