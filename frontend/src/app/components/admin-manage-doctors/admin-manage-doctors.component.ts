import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-admin-manage-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-manage-doctors.component.html',
  styleUrls: ['./admin-manage-doctors.component.css']
})
export class AdminManageDoctorsComponent implements OnInit {
  doctors: any[] = [];
  showAddModal = false;
  showEditModal = false;
  selectedDoctor: any = null;
  
  newDoctor = {
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    specialization: '',
    licenseNumber: '',
    departmentId: 1,
    qualification: '',
    experienceYears: 0,
    consultationFee: '',
    availableHours: ''
  };

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: (err) => console.error('Error loading doctors:', err)
    });
  }

  openAddModal(): void {
    this.showAddModal = true;
    this.resetNewDoctor();
  }

  closeAddModal(): void {
    this.showAddModal = false;
  }

  openEditModal(doctor: any): void {
    this.selectedDoctor = { ...doctor };
    this.showEditModal = true;
  }

  closeEditModal(): void {
    this.showEditModal = false;
    this.selectedDoctor = null;
  }

  addDoctor(): void {
    this.doctorService.createDoctor(this.newDoctor).subscribe({
      next: (response: any) => {
        alert('Doctor added successfully!');
        this.loadDoctors();
        this.closeAddModal();
      },
      error: (err) => {
        console.error('Error adding doctor:', err);
        const errorMessage = err.error?.message || err.message || 'Failed to add doctor. Please try again.';
        alert(`Error: ${errorMessage}`);
      }
    });
  }

  updateDoctor(): void {
    if (this.selectedDoctor) {
      const updateData = {
        specialization: this.selectedDoctor.specialization,
        licenseNumber: this.selectedDoctor.licenseNumber,
        departmentId: this.selectedDoctor.departmentId,
        qualification: this.selectedDoctor.qualification,
        experienceYears: this.selectedDoctor.experienceYears,
        consultationFee: this.selectedDoctor.consultationFee,
        availableHours: this.selectedDoctor.availableHours
      };
      
      this.doctorService.updateDoctor(this.selectedDoctor.id, updateData).subscribe({
        next: () => {
          alert('Doctor updated successfully!');
          this.loadDoctors();
          this.closeEditModal();
        },
        error: (err) => {
          console.error('Error updating doctor:', err);
          alert('Failed to update doctor. Please try again.');
        }
      });
    }
  }

  deleteDoctor(id: number): void {
    if (confirm('Are you sure you want to delete this doctor? This action cannot be undone.')) {
      this.doctorService.deleteDoctor(id).subscribe({
        next: () => {
          alert('Doctor deleted successfully!');
          this.loadDoctors();
        },
        error: (err) => {
          console.error('Error deleting doctor:', err);
          const errorMessage = err.error?.message || 'Failed to delete doctor. Please try again.';
          alert(errorMessage);
        }
      });
    }
  }

  resetNewDoctor(): void {
    this.newDoctor = {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
      specialization: '',
      licenseNumber: '',
      departmentId: 1,
      qualification: '',
      experienceYears: 0,
      consultationFee: '',
      availableHours: ''
    };
  }
}
