import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-admin-reports',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-reports.component.html',
  styleUrls: ['./admin-reports.component.css']
})
export class AdminReportsComponent implements OnInit {
  appointments: any[] = [];
  filteredAppointments: any[] = [];
  showDetailsModal = false;
  selectedAppointment: any = null;

  filterStatus = '';
  filterFromDate = '';
  filterToDate = '';

  stats = {
    total: 0,
    scheduled: 0,
    completed: 0,
    cancelled: 0
  };

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.filteredAppointments = data;
        this.calculateStats();
      },
      error: (err) => console.error('Error loading appointments:', err)
    });
  }

  calculateStats(): void {
    this.stats.total = this.appointments.length;
    this.stats.scheduled = this.appointments.filter(a => a.status === 'Scheduled').length;
    this.stats.completed = this.appointments.filter(a => a.status === 'Completed').length;
    this.stats.cancelled = this.appointments.filter(a => a.status === 'Cancelled').length;
  }

  applyFilters(): void {
    this.filteredAppointments = this.appointments.filter(appointment => {
      let matches = true;

      if (this.filterStatus && appointment.status !== this.filterStatus) {
        matches = false;
      }

      if (this.filterFromDate) {
        const appointmentDate = new Date(appointment.appointmentDate);
        const fromDate = new Date(this.filterFromDate);
        if (appointmentDate < fromDate) {
          matches = false;
        }
      }

      if (this.filterToDate) {
        const appointmentDate = new Date(appointment.appointmentDate);
        const toDate = new Date(this.filterToDate);
        toDate.setHours(23, 59, 59, 999);
        if (appointmentDate > toDate) {
          matches = false;
        }
      }

      return matches;
    });
  }

  viewDetails(appointment: any): void {
    this.selectedAppointment = appointment;
    this.showDetailsModal = true;
  }

  closeDetailsModal(): void {
    this.showDetailsModal = false;
    this.selectedAppointment = null;
  }
}
