import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  standalone: true,
  imports: [ReactiveFormsModule]
})
export class ContactComponent {
  // contactForm = this.fb.group({
  //   name: ['', Validators.required],
  //   email: ['', [Validators.required, Validators.email]],
  //   number: ['', Validators.required],
  //   message: ['', Validators.required]
  // });
  // constructor(private fb: FormBuilder) {}
  // onSubmit() {
  //   if (this.contactForm.valid) {
  //     // For now just log; later wire to Formspree, Netlify form, or your backend
  //     console.log(this.contactForm.value);
  //     alert('Thanks — message logged to console. Hook to backend to send email.');
  //     this.contactForm.reset();
  //   }
  // }
}
