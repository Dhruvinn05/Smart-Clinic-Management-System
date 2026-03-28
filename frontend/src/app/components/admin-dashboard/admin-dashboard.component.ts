import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DoctorService } from '../../services/doctor.service';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  currentUser = this.authService.getCurrentUser();
  
  stats = {
    totalDoctors: 0,
    totalPatients: 0,
    totalAppointments: 0,
    todayAppointments: 0,
    completedToday: 0,
    revenue: 0
  };

  recentAppointments: any[] = [];
  allAppointments: any[] = [];
  weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  constructor(
    private authService: AuthService,
    private doctorService: DoctorService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.doctorService.getDoctors().subscribe({
      next: (doctors) => {
        this.stats.totalDoctors = doctors.length;
      }
    });

    this.appointmentService.getAppointments().subscribe({
      next: (appointments) => {
        this.stats.totalAppointments = appointments.length;
        this.allAppointments = appointments;
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        this.stats.todayAppointments = appointments.filter(a => {
          const appDate = new Date(a.appointmentDate);
          appDate.setHours(0, 0, 0, 0);
          return appDate.getTime() === today.getTime();
        }).length;
        
        this.stats.completedToday = appointments.filter(a => {
          const appDate = new Date(a.appointmentDate);
          appDate.setHours(0, 0, 0, 0);
          return appDate.getTime() === today.getTime() && a.status === 'Completed';
        }).length;
        
        this.recentAppointments = appointments.slice(0, 5);
      }
    });
  }

  getStatusCount(status: string): number {
    return this.allAppointments.filter(a => a.status === status).length;
  }
}
