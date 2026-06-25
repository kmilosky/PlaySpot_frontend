import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  nombre = '';
  apellido = '';
  email = '';
  telefono = '';
  password = '';
  confirmPassword = '';
  error = signal('');
  loading = signal(false);

  onSubmit(): void {
    this.error.set('');

    if (!this.nombre || !this.apellido || !this.email || !this.telefono || !this.password) {
      this.error.set('Completa todos los campos');
      return;
    }
    if (this.password.length < 6) {
      this.error.set('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.error.set('Las contraseñas no coinciden');
      return;
    }

    this.loading.set(true);
    const result = this.auth.register({
      nombre: this.nombre,
      apellido: this.apellido,
      email: this.email,
      telefono: this.telefono,
      password: this.password,
    });
    this.loading.set(false);

    if (result.success) {
      this.router.navigate(['/home']);
    } else {
      this.error.set(result.message);
    }
  }
}
