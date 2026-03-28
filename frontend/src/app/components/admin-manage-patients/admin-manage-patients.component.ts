import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PatientService } from '../../services/patient.service';

@Component({
  selector: 'app-admin-manage-patients',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-manage-patients.component.html',
  styleUrls: ['./admin-manage-patients.component.css']
})
export class AdminManagePatientsComponent implements OnInit {
  patients: any[] = [];
  showViewModal = false;
  selectedPatient: any = null;

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: (err) => console.error('Error loading patients:', err)
    });
  }

  viewPatient(patient: any): void {
    this.selectedPatient = patient;
    this.showViewModal = true;
  }

  closeViewModal(): void {
    this.showViewModal = false;
    this.selectedPatient = null;
  }

  deletePatient(id: number): void {
    if (confirm('Are you sure you want to delete this patient?')) {
      this.patientService.deletePatient(id).subscribe({
        next: () => this.loadPatients(),
        error: (err) => console.error('Error deleting patient:', err)
      });
    }
  }
}
