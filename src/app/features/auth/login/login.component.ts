import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  error = signal('');
  loading = signal(false);

  onSubmit(): void {
    this.error.set('');
    if (!this.email || !this.password) {
      this.error.set('Completa todos los campos');
      return;
    }

    this.loading.set(true);
    const result = this.auth.login(this.email, this.password);
    this.loading.set(false);

    if (result.success) {
      this.router.navigate(['/home']);
    } else {
      this.error.set(result.message);
    }
  }
}
