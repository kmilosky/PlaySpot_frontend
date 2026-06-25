import { Injectable, signal, computed } from '@angular/core';
import { User } from '../../shared/interfaces/user.interface';
import { getRolByNombre } from '../../shared/interfaces/rol.interface';

const STORAGE_KEY = 'playspot_user';
const USERS_KEY = 'playspot_users';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private currentUser = signal<User | null>(this.loadUser());

  readonly user = this.currentUser.asReadonly();
  readonly isLoggedIn = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.rol === 'admin');

  private loadUser(): User | null {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }

  private getRegisteredUsers(): User[] {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  }

  private saveRegisteredUsers(users: User[]): void {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  private buildUser(partial: {
    id: string;
    rut: string;
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    rol: User['rol'];
    password?: string;
  }): User {
    const rolEntity = getRolByNombre(partial.rol);
    return {
      id: partial.id,
      rut: partial.rut,
      nombre: partial.nombre,
      apellido: partial.apellido,
      email: partial.email,
      telefono: partial.telefono,
      password: partial.password,
      estadoCuenta: 'activa',
      fechaRegistro: new Date().toISOString(),
      idRol: rolEntity.idRol,
      rol: partial.rol,
    };
  }

  login(email: string, password: string): { success: boolean; message: string } {
    const users = this.getRegisteredUsers();
    const user = users.find((u) => u.email === email && u.password === password);

    if (!user) {
      if (email === 'demo@playspot.cl' && password === '123456') {
        const demoUser = this.buildUser({
          id: 'demo-1',
          rut: '12.345.678-9',
          nombre: 'Usuario',
          apellido: 'Demo',
          email: 'demo@playspot.cl',
          telefono: '+56 9 1234 5678',
          rol: 'usuario',
        });
        this.setSession(demoUser);
        return { success: true, message: 'Sesión iniciada' };
      }
      if (email === 'admin@playspot.cl' && password === 'admin123') {
        const adminUser = this.buildUser({
          id: 'admin-1',
          rut: '11.111.111-1',
          nombre: 'Admin',
          apellido: 'PlaySpot',
          email: 'admin@playspot.cl',
          telefono: '+56 9 9999 9999',
          rol: 'admin',
        });
        this.setSession(adminUser);
        return { success: true, message: 'Sesión iniciada como admin' };
      }
      return { success: false, message: 'Email o contraseña incorrectos' };
    }

    const { password: _, ...safeUser } = user;
    this.setSession(safeUser as User);
    return { success: true, message: 'Sesión iniciada' };
  }

  register(data: {
    nombre: string;
    apellido: string;
    email: string;
    telefono: string;
    password: string;
  }): { success: boolean; message: string } {
    const users = this.getRegisteredUsers();

    if (users.some((u) => u.email === data.email)) {
      return { success: false, message: 'Este email ya está registrado' };
    }

    const newUser = this.buildUser({
      id: `user-${Date.now()}`,
      rut: '00.000.000-0',
      ...data,
      rol: 'usuario',
      password: data.password,
    });

    users.push(newUser);
    this.saveRegisteredUsers(users);

    const { password: _, ...safeUser } = newUser;
    this.setSession(safeUser as User);
    return { success: true, message: 'Cuenta creada exitosamente' };
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.currentUser.set(null);
  }

  private setSession(user: User): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    this.currentUser.set(user);
  }

  getUserName(): string {
    const u = this.currentUser();
    return u ? `${u.nombre} ${u.apellido}` : '';
  }
}
