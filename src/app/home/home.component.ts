import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  @ViewChild('checkInInput') checkInInput!: ElementRef<HTMLInputElement>;
  @ViewChild('checkOutInput') checkOutInput!: ElementRef<HTMLInputElement>;

  checkInDisplay: string = '';
  checkOutDisplay: string = '';

  openDatePicker(inputId: string) {
    if (inputId === 'check-in' && this.checkInInput) {
      this.checkInInput.nativeElement.showPicker();
      this.checkInInput.nativeElement.addEventListener('change', this.handleCheckInChange.bind(this));
    } else if (inputId === 'check-out' && this.checkOutInput) {
      this.checkOutInput.nativeElement.showPicker();
      this.checkOutInput.nativeElement.addEventListener('change', this.handleCheckOutChange.bind(this));
    }
  }

  handleCheckInChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.value) {
      const date = new Date(target.value);
      this.checkInDisplay = date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      // Add class to container for styling
      const container = target.closest('.date-input-container');
      if (container) {
        container.classList.add('has-value');
      }
    } else {
      this.checkInDisplay = '';
    }
  }

  handleCheckOutChange(event: Event) {
    const target = event.target as HTMLInputElement;
    if (target.value) {
      const date = new Date(target.value);
      this.checkOutDisplay = date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      // Add class to container for styling
      const container = target.closest('.date-input-container');
      if (container) {
        container.classList.add('has-value');
      }
    } else {
      this.checkOutDisplay = '';
    }
  }
}
