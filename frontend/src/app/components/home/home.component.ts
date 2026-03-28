import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  constructor(
    public router: Router,
    private authService: AuthService
  ) {}

  getStarted(): void {
    const user = this.authService.getCurrentUser();
    if (user) {
      // Navigate based on role
      if (user.role === 'Doctor') {
        this.router.navigate(['/doctor/dashboard']);
      } else if (user.role === 'Patient') {
        this.router.navigate(['/patient/dashboard']);
      } else {
        this.router.navigate(['/admin/dashboard']);
      }
    } else {
      this.router.navigate(['/login']);
    }
  }
}
