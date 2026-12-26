import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EnquiryService } from '../../core/services/enquiry.service';
import { EnquiryForm } from './enquiry-form';

describe('EnquiryForm', () => {
  const open = vi.fn();
  let fixture: ComponentFixture<EnquiryForm>;
  let element: HTMLElement;

  beforeEach(async () => {
    open.mockReset();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: EnquiryService, useValue: { open } }],
    });
    fixture = TestBed.createComponent(EnquiryForm);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  function fill(id: string, value: string): void {
    const control = element.querySelector<HTMLInputElement | HTMLSelectElement>(`#enquiry-${id}`)!;
    control.value = value;
    control.dispatchEvent(new Event(control instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  async function submit(): Promise<void> {
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    await fixture.whenStable();
  }

  it('shows errors and does not continue when required fields are empty', async () => {
    await submit();

    expect(open).not.toHaveBeenCalled();
    expect(element.textContent).toContain('Enter your name.');
    expect(element.textContent).toContain('Choose a subject.');
  });

  it('passes a valid enquiry to the service', async () => {
    fill('name', 'Test Person');
    fill('phone', '+91 12345 67890');
    fill('subject', 'Criminal law');
    await submit();

    expect(open).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Test Person', subject: 'Criminal law' }),
      'whatsapp',
    );
  });
});
