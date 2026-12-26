import { afterNextRender, Component, ElementRef, inject, viewChild } from '@angular/core';
import { DisclaimerService } from '../../core/services/disclaimer.service';

/** Shown once per browser, before the visitor starts using the site. */
@Component({
  selector: 'app-disclaimer-dialog',
  templateUrl: './disclaimer-dialog.html',
  styleUrl: './disclaimer-dialog.scss',
})
export class DisclaimerDialog {
  private readonly disclaimer = inject(DisclaimerService);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    afterNextRender(() => {
      if (!this.disclaimer.isAccepted()) {
        this.dialog().nativeElement.showModal();
      }
    });
  }

  protected accept(): void {
    this.disclaimer.accept();
    this.dialog().nativeElement.close();
  }
}
