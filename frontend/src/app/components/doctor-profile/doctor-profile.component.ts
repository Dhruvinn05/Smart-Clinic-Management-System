import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'app-doctor-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-profile.component.html',
  styleUrl: './doctor-profile.component.css'
})
export class DoctorProfileComponent implements OnInit {
  doctor: Doctor | null = null;
  loading = true;
  doctorId: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.doctorId = +params['id'];
      this.loadDoctorProfile();
    });
  }

  loadDoctorProfile(): void {
    this.doctorService.getDoctor(this.doctorId).subscribe({
      next: (data) => {
        this.doctor = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading doctor profile:', error);
        this.loading = false;
      }
    });
  }

  bookAppointment(): void {
    this.router.navigate(['/patient/dashboard'], { 
      queryParams: { doctorId: this.doctorId, action: 'book' } 
    });
  }

  goBack(): void {
    this.router.navigate(['/find-doctors']);
  }
}
