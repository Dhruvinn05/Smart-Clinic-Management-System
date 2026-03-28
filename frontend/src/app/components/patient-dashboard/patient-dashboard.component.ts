import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { AppointmentService } from '../../services/appointment.service';
import { DoctorService } from '../../services/doctor.service';
import { Appointment } from '../../models/appointment.model';
import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {
  currentUser = this.authService.getCurrentUser();
  appointments: Appointment[] = [];
  prescriptions: any[] = [];
  doctors: Doctor[] = [];
  showBookAppointment = false;
  appointmentForm: FormGroup;
  upcomingCount = 0;

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private doctorService: DoctorService,
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) {
    this.appointmentForm = this.fb.group({
      doctorId: ['', Validators.required],
      appointmentDate: ['', Validators.required],
      timeSlot: ['', Validators.required],
      reason: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      this.authService.logout();
      return;
    }

    // Check if patientId exists, if not force logout and re-login
    if (!this.currentUser?.patientId) {
      alert('Your session is outdated. Please login again to continue.');
      this.authService.logout();
      return;
    }
    
    this.loadAppointments();
    this.loadDoctors();

    // Check for query params to auto-open booking form
    this.route.queryParams.subscribe(params => {
      if (params['action'] === 'book' && params['doctorId']) {
        this.showBookAppointment = true;
        this.appointmentForm.patchValue({
          doctorId: params['doctorId']
        });
      }
    });
  }

  loadAppointments(): void {
    // In real app, get patient ID from user profile
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.upcomingCount = data.filter(a => a.status === 'Scheduled').length;
      },
      error: (error) => console.error('Error loading appointments:', error)
    });
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => this.doctors = data,
      error: (error) => console.error('Error loading doctors:', error)
    });
  }

  bookAppointment(): void {
    if (this.appointmentForm.valid) {
      const formValue = this.appointmentForm.value;
      const patientId = this.currentUser?.patientId;
      
      if (!patientId) {
        console.error('Patient ID not found');
        alert('Error: Patient profile not found. Please logout and login again.');
        return;
      }

      const appointment = {
        patientId: patientId,
        doctorId: parseInt(formValue.doctorId),
        appointmentDate: new Date(formValue.appointmentDate),
        timeSlot: formValue.timeSlot,
        reason: formValue.reason
      };

      this.appointmentService.createAppointment(appointment).subscribe({
        next: () => {
          this.showBookAppointment = false;
          this.appointmentForm.reset();
          this.loadAppointments();
          alert('Appointment booked successfully!');
        },
        error: (error) => {
          console.error('Error booking appointment:', error);
          alert('Error booking appointment. Please try again.');
        }
      });
    }
  }

  get todayMin(): string {
    const now = new Date();
    // Format: YYYY-MM-DDTHH:MM (required by datetime-local min attribute)
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  getStatusClass(status: string): string {
    const classes: { [key: string]: string } = {
      'Scheduled': 'bg-blue-100 text-blue-800',
      'Completed': 'bg-green-100 text-green-800',
      'Cancelled': 'bg-red-100 text-red-800'
    };
    return classes[status] || 'bg-gray-100 text-gray-800';
  }

  getStatusCount(status: string): number {
    return this.appointments.filter(a => a.status === status).length;
  }
}
