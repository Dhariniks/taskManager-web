import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  email      = '';
  password   = '';
  fullName   = '';
  isRegister = false;
  error      = '';
  loading    = false;

  constructor(private auth: AuthService, private router: Router) {}

  submit() {
    this.error   = '';
    this.loading = true;
    const obs = this.isRegister
      ? this.auth.register(this.fullName, this.email, this.password)
      : this.auth.login(this.email, this.password);
    obs.subscribe({
      next:  () => this.router.navigate(['/dashboard']),
      error: e  => { this.error = e.error || 'Something went wrong'; this.loading = false; }
    });
  }
}