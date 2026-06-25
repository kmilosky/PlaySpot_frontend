import { Routes } from '@angular/router';
import { authGuard, adminGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      { path: '', loadComponent: () => import('./features/landing/landing.component').then((m) => m.LandingComponent) },
      { path: 'login', canActivate: [guestGuard], loadComponent: () => import('./features/auth/login/login.component').then((m) => m.LoginComponent) },
      { path: 'register', canActivate: [guestGuard], loadComponent: () => import('./features/auth/register/register.component').then((m) => m.RegisterComponent) },
      { path: 'home', canActivate: [authGuard], loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent) },
      { path: 'recintos', loadComponent: () => import('./features/recintos/recinto-list/recinto-list.component').then((m) => m.RecintoListComponent) },
      { path: 'recintos/:id', loadComponent: () => import('./features/recintos/recinto-detail/recinto-detail.component').then((m) => m.RecintoDetailComponent) },
      { path: 'mapa', loadComponent: () => import('./features/mapa/mapa.component').then((m) => m.MapaComponent) },
      { path: 'servicios', loadComponent: () => import('./features/servicios/servicios.component').then((m) => m.ServiciosComponent) },
      { path: 'reservar/:recintoId/:canchaId', canActivate: [authGuard], loadComponent: () => import('./features/reservas/reserva-create/reserva-create.component').then((m) => m.ReservaCreateComponent) },
      { path: 'confirmacion/:reservaId', canActivate: [authGuard], loadComponent: () => import('./features/reservas/reserva-confirmation/reserva-confirmation.component').then((m) => m.ReservaConfirmationComponent) },
      { path: 'mis-reservas', canActivate: [authGuard], loadComponent: () => import('./features/reservas/mis-reservas/mis-reservas.component').then((m) => m.MisReservasComponent) },
      { path: 'perfil', canActivate: [authGuard], loadComponent: () => import('./features/perfil/perfil.component').then((m) => m.PerfilComponent) },
      { path: 'admin', canActivate: [adminGuard], loadComponent: () => import('./features/admin/admin.component').then((m) => m.AdminComponent) },
    ],
  },
  { path: '**', redirectTo: '' },
];
