import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-portfolio-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  contactForm = { name: '', email: '', message: '' };
  // The Web3Forms access key is public. Keep the destination email out of the site code.
  private readonly accessKey = '8cce78b2-ac86-47bf-864b-b7c3d766e0b4';
  readonly isConfigured = this.accessKey.trim().length > 0;
  isSubmitting = false;
  statusMessage = '';

  async sendMessage(form: NgForm): Promise<void> {
    if (!this.isConfigured || form.invalid || this.isSubmitting) return;

    this.isSubmitting = true;
    this.statusMessage = '';
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: this.accessKey,
          subject: 'Portfolio contact',
          botcheck: false,
          name: this.contactForm.name.trim(),
          email: this.contactForm.email.trim(),
          message: this.contactForm.message.trim()
        })
      });
      const result: { success?: boolean } = await response.json();
      if (!response.ok || !result.success) throw new Error('Delivery failed');
      this.statusMessage = 'Thanks! Your email was sent.';
      form.resetForm();
    } catch {
      this.statusMessage = 'The email could not be sent. Please try again later.';
    } finally {
      this.isSubmitting = false;
    }
  }
}
