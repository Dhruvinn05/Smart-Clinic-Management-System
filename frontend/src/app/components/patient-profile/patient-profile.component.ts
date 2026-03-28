import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.css']
})
export class PatientProfileComponent implements OnInit {
  currentUser = this.authService.getCurrentUser();
  profileForm: FormGroup;
  isEditing = false;
  isSaving = false;
  patientData: any = null;

  constructor(
    private authService: AuthService,
    private patientService: PatientService,
    private fb: FormBuilder
  ) {
    this.profileForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      dateOfBirth: [''],
      bloodGroup: [''],
      gender: [''],
      address: [''],
      medicalHistory: [''],
      emergencyContact: ['']
    });
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    if (this.currentUser?.patientId) {
      this.patientService.getPatient(this.currentUser.patientId).subscribe({
        next: (data) => {
          this.patientData = data;
          this.profileForm.patchValue({
            firstName: data.firstName || '',
            lastName: data.lastName || '',
            phoneNumber: data.phoneNumber || '',
            dateOfBirth: data.dateOfBirth ? new Date(data.dateOfBirth).toISOString().split('T')[0] : '',
            bloodGroup: data.bloodGroup || '',
            gender: data.gender || '',
            address: data.address || '',
            medicalHistory: data.medicalHistory || '',
            emergencyContact: data.emergencyContact || ''
          });
        },
        error: (error) => {
          console.error('Error loading profile:', error);
          // Fallback to current user data
          this.profileForm.patchValue({
            firstName: this.currentUser?.firstName || '',
            lastName: this.currentUser?.lastName || '',
            phoneNumber: ''
          });
        }
      });
    }
  }

  toggleEdit(): void {
    this.isEditing = !this.isEditing;
    if (!this.isEditing) {
      this.loadProfile();
    }
  }

  saveProfile(): void {
    if (this.profileForm.valid && this.currentUser?.patientId) {
      this.isSaving = true;

      const dobValue = this.profileForm.value.dateOfBirth;
      // Use existing patientData DOB, or today as fallback — never send empty string
      const dateOfBirth = dobValue
        ? new Date(dobValue).toISOString()
        : (this.patientData?.dateOfBirth
            ? new Date(this.patientData.dateOfBirth).toISOString()
            : new Date('2000-01-01').toISOString());

      const updateData = {
        firstName: this.profileForm.value.firstName,
        lastName: this.profileForm.value.lastName,
        phoneNumber: this.profileForm.value.phoneNumber,
        dateOfBirth,
        gender: this.profileForm.value.gender || '',
        address: this.profileForm.value.address || '',
        bloodGroup: this.profileForm.value.bloodGroup || '',
        emergencyContact: this.profileForm.value.emergencyContact || '',
        medicalHistory: this.profileForm.value.medicalHistory || ''
      };

      this.patientService.updatePatient(this.currentUser.patientId, updateData).subscribe({
        next: () => {
          this.isSaving = false;
          this.isEditing = false;
          this.loadProfile();
        },
        error: (error) => {
          this.isSaving = false;
          console.error('Error updating profile:', error);
        }
      });
    }
  }
}
