import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AppointmentService } from '../../services/appointment.service';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './doctor-dashboard.component.html',
  styleUrls: ['./doctor-dashboard.component.css']
})
export class DoctorDashboardComponent implements OnInit {
  currentUser = this.authService.getCurrentUser();
  appointments: Appointment[] = [];
  pendingAppointments: Appointment[] = [];
  todayAppointments: Appointment[] = [];
  upcomingCount = 0;
  completedCount = 0;

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    // Check if doctorId exists
    if (!this.currentUser?.doctorId) {
      this.authService.logout();
      return;
    }
    
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        // Filter appointments for this doctor
        this.appointments = data.filter(a => a.doctorId === this.currentUser?.doctorId);
        
        // Get pending appointments
        this.pendingAppointments = this.appointments.filter(a => a.status === 'Pending');
        
        // Get today's appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        this.todayAppointments = this.appointments.filter(a => {
          const appointmentDate = new Date(a.appointmentDate);
          appointmentDate.setHours(0, 0, 0, 0);
          return appointmentDate.getTime() === today.getTime() && a.status !== 'Pending';
        });
        
        this.upcomingCount = this.appointments.filter(a => a.status === 'Scheduled').length;
        this.completedCount = this.appointments.filter(a => a.status === 'Completed').length;
      },
      error: (error) => console.error('Error loading appointments:', error)
    });
  }

  approveAppointment(appointmentId: number): void {
    this.appointmentService.updateStatus(appointmentId, 'Scheduled').subscribe({
      next: () => this.loadAppointments(),
      error: (error) => console.error('Error approving appointment:', error)
    });
  }

  rejectAppointment(appointmentId: number): void {
    this.appointmentService.updateStatus(appointmentId, 'Cancelled').subscribe({
      next: () => this.loadAppointments(),
      error: (error) => console.error('Error rejecting appointment:', error)
    });
  }

  updateAppointmentStatus(appointmentId: number, status: string): void {
    this.appointmentService.updateStatus(appointmentId, status).subscribe({
      next: () => this.loadAppointments(),
      error: (error) => console.error('Error updating appointment:', error)
    });
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'Pending': 'bg-yellow-100 text-yellow-800',
      'Scheduled': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getStatusBadge(status: string): string {
    const classes: { [key: string]: string } = {
      'Pending':   'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700',
      'Scheduled': 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700',
      'Completed': 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700',
      'Cancelled': 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700'
    };
    return classes[status] || 'inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700';
  }

  getDarkBadge(status: string): string {
    const classes: { [key: string]: string } = {
      'Pending':   'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-400/15 text-yellow-300 border border-yellow-500/30',
      'Scheduled': 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-400/15 text-cyan-300 border border-cyan-500/30',
      'Completed': 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-400/15 text-emerald-300 border border-emerald-500/30',
      'Cancelled': 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-400/15 text-red-300 border border-red-500/30'
    };
    return classes[status] || 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-400/15 text-slate-300 border border-slate-500/30';
  }

  getWhiteBadge(status: string): string {
    const classes: { [key: string]: string } = {
      'Pending':   'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700',
      'Scheduled': 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700',
      'Completed': 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700',
      'Cancelled': 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700'
    };
    return classes[status] || 'inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700';
  }
}
