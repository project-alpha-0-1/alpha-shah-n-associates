import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PRACTICE_AREAS } from '../../core/data/practice-areas.data';
import { EnquiryChannel } from '../../core/models/enquiry.model';
import { EnquiryService } from '../../core/services/enquiry.service';
import { Icon } from '../icon/icon';

const PHONE_PATTERN = /^\+?[\d\s-]{10,16}$/;

type RequiredField = 'name' | 'phone' | 'email' | 'subject';

@Component({
  selector: 'app-enquiry-form',
  imports: [ReactiveFormsModule, RouterLink, Icon],
  templateUrl: './enquiry-form.html',
  styleUrl: './enquiry-form.scss',
})
export class EnquiryForm {
  private readonly enquiryService = inject(EnquiryService);

  protected readonly subjects = [...PRACTICE_AREAS.map((area) => area.title), 'Something else'];
  protected readonly openedIn = signal<EnquiryChannel | null>(null);

  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(80)]],
    phone: ['', [Validators.required, Validators.pattern(PHONE_PATTERN)]],
    email: ['', Validators.email],
    subject: ['', Validators.required],
    message: ['', Validators.maxLength(600)],
  });

  protected submit(channel: EnquiryChannel): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.openedIn.set(null);
      return;
    }

    this.enquiryService.open(this.form.getRawValue(), channel);
    this.openedIn.set(channel);
  }

  protected hasError(field: RequiredField): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }
}
