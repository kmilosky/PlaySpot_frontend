import { Injectable } from '@angular/core';
import { Favorito } from '../../shared/interfaces/favorito.interface';
import { Recinto } from '../../shared/interfaces/recinto.interface';
import { MockDataService } from './mock-data.service';
import { AuthService } from './auth.service';

const STORAGE_KEY = 'playspot_favoritos';

@Injectable({ providedIn: 'root' })
export class FavoritoService {
  constructor(
    private auth: AuthService,
    private mockData: MockDataService
  ) {}

  private getAll(): Favorito[] {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  private save(items: Favorito[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  toggle(idRecinto: string): boolean {
    const user = this.auth.user();
    if (!user) return false;

    const items = this.getAll();
    const existing = items.find((f) => f.idUsuario === user.id && f.idRecinto === idRecinto);

    if (existing) {
      this.save(items.filter((f) => f.idFavorito !== existing.idFavorito));
      return false;
    }

    items.push({
      idFavorito: `fav-${Date.now()}`,
      idUsuario: user.id,
      idRecinto,
      fechaAgregado: new Date().toISOString(),
    });
    this.save(items);
    return true;
  }

  esFavorito(idRecinto: string): boolean {
    const user = this.auth.user();
    if (!user) return false;
    return this.getAll().some((f) => f.idUsuario === user.id && f.idRecinto === idRecinto);
  }

  getMisFavoritos(): Recinto[] {
    const user = this.auth.user();
    if (!user) return [];

    const ids = this.getAll()
      .filter((f) => f.idUsuario === user.id)
      .map((f) => f.idRecinto);

    return this.mockData.getRecintos().filter((r) => ids.includes(r.id));
  }

  getCount(): number {
    return this.getMisFavoritos().length;
  }
}
