import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DoctorService } from '../../services/doctor.service';
import { Doctor } from '../../models/doctor.model';

@Component({
  selector: 'app-find-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './find-doctors.component.html',
  styleUrls: ['./find-doctors.component.css']
})
export class FindDoctorsComponent implements OnInit {
  doctors: Doctor[] = [];
  filteredDoctors: Doctor[] = [];
  searchTerm = '';
  selectedSpecialization = '';
  specializations: string[] = [];

  constructor(
    private doctorService: DoctorService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
        this.filteredDoctors = data;
        this.specializations = [...new Set(data.map(d => d.specialization))];
      },
      error: (error) => console.error('Error loading doctors:', error)
    });
  }

  filterDoctors(): void {
    this.filteredDoctors = this.doctors.filter(doctor => {
      const matchesSearch = doctor.firstName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           doctor.lastName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           doctor.specialization.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesSpecialization = !this.selectedSpecialization || 
                                   doctor.specialization === this.selectedSpecialization;
      return matchesSearch && matchesSpecialization;
    });
  }

  viewDoctorProfile(doctorId: number): void {
    this.router.navigate(['/doctor-profile', doctorId]);
  }

  bookAppointment(doctorId: number): void {
    this.router.navigate(['/patient/dashboard'], { 
      queryParams: { doctorId, action: 'book' } 
    });
  }
}
