import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { PatientDashboardComponent } from './components/patient-dashboard/patient-dashboard.component';
import { DoctorDashboardComponent } from './components/doctor-dashboard/doctor-dashboard.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { FindDoctorsComponent } from './components/find-doctors/find-doctors.component';
import { DoctorProfileComponent } from './components/doctor-profile/doctor-profile.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { PatientProfileComponent } from './components/patient-profile/patient-profile.component';
import { AdminManageDoctorsComponent } from './components/admin-manage-doctors/admin-manage-doctors.component';
import { AdminManagePatientsComponent } from './components/admin-manage-patients/admin-manage-patients.component';
import { AdminReportsComponent } from './components/admin-reports/admin-reports.component';
import { AdminLayoutComponent } from './components/admin-layout/admin-layout.component';
import { AdminSettingsComponent } from './components/admin-settings/admin-settings.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'find-doctors', component: FindDoctorsComponent },
  { path: 'doctor-profile/:id', component: DoctorProfileComponent },
  { path: 'patient/dashboard', component: PatientDashboardComponent },
  { path: 'patient/profile', component: PatientProfileComponent },
  { path: 'doctor/dashboard', component: DoctorDashboardComponent },
  { 
    path: 'admin', 
    component: AdminLayoutComponent,
    children: [
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'doctors', component: AdminManageDoctorsComponent },
      { path: 'patients', component: AdminManagePatientsComponent },
      { path: 'appointments', component: AdminReportsComponent },
      { path: 'settings', component: AdminSettingsComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: '' }
];
