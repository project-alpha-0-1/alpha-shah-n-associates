import { DOCUMENT, inject, Service } from '@angular/core';

const STORAGE_KEY = 'disclaimer-accepted';

/** Remembers, per browser, whether the visitor has accepted the disclaimer. */
@Service()
export class DisclaimerService {
  private readonly window = inject(DOCUMENT).defaultView;

  isAccepted(): boolean {
    try {
      return this.window?.localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false; // Storage can be blocked by browser privacy settings.
    }
  }

  accept(): void {
    try {
      this.window?.localStorage.setItem(STORAGE_KEY, 'true');
    } catch {
      // Without storage the visitor is simply asked again next time.
    }
  }
}
