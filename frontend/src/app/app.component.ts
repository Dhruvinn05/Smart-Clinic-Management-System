import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule, Router, NavigationEnd } from '@angular/router';
import { AuthService } from './services/auth.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Smart Clinic Management System';
  currentUser$ = this.authService.currentUser$;
  showUserMenu = false;
  showMobileMenu = false;
  showAuthMenu = false;

  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => {
      if (e.urlAfterRedirects.startsWith('/doctor/')) {
        document.body.style.background = 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #0f2744 100%)';
        document.documentElement.style.background = 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #0f2744 100%)';
      } else {
        document.body.style.background = '';
        document.documentElement.style.background = '';
      }
    });
  }

  navigateHome(): void {
    this.router.navigate(['/']);
  }

  toggleUserMenu(): void {
    this.showUserMenu = !this.showUserMenu;
    this.showAuthMenu = false;
  }

  closeUserMenu(): void {
    this.showUserMenu = false;
  }

  toggleAuthMenu(): void {
    this.showAuthMenu = !this.showAuthMenu;
    this.showUserMenu = false;
  }

  closeAuthMenu(): void {
    this.showAuthMenu = false;
  }

  toggleMobileMenu(): void {
    this.showMobileMenu = !this.showMobileMenu;
  }

  closeMobileMenu(): void {
    this.showMobileMenu = false;
  }

  logout(): void {
    this.authService.logout();
    this.closeUserMenu();
    this.closeMobileMenu();
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  get isDarkRoute(): boolean {
    const url = this.router.url;
    return url.startsWith('/doctor/');
  }
}
