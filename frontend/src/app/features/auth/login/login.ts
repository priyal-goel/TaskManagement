import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Auth, LoginDto } from '../../../core/services/auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

onSubmit() {
  if (this.form.valid) {
    const loginData = this.form.value as LoginDto;

    this.auth.login(loginData).subscribe({
      next: (res: any) => {
        localStorage.setItem('token', res.token); 
        this.router.navigate(['/tasks']);         
      },
      error: (err) => {
        console.error('Login failed:', err);
      },
    });
  }
}

}
