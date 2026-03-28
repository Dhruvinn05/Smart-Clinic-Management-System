import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  faqs = [
    {
      question: 'How do I book an appointment?',
      answer: 'Simply register on our platform, search for doctors by specialization, and select your preferred date and time slot. You\'ll receive instant confirmation.',
      isOpen: false
    },
    {
      question: 'What are your consultation fees?',
      answer: 'Consultation fees vary by doctor and specialization, ranging from ₹500 to ₹1500. You can view the exact fee when selecting a doctor.',
      isOpen: false
    },
    {
      question: 'Do you accept insurance?',
      answer: 'Yes, we accept most major health insurance plans. Please contact our support team for specific insurance queries.',
      isOpen: false
    },
    {
      question: 'Can I reschedule my appointment?',
      answer: 'Yes, you can reschedule your appointment up to 24 hours before the scheduled time through your patient dashboard.',
      isOpen: false
    },
    {
      question: 'What if I need emergency care?',
      answer: 'For emergencies, please call our 24/7 emergency hotline at +91 98765 43211 or visit our emergency department directly.',
      isOpen: false
    }
  ];

  toggleFaq(index: number): void {
    this.faqs[index].isOpen = !this.faqs[index].isOpen;
  }
}
