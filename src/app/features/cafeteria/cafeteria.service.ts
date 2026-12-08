import { Injectable } from '@angular/core';

export interface BebidaCafe {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
}

@Injectable({
  providedIn: 'root',
})
export class CafeteriaService {
  private bebidas: BebidaCafe[] = [
    {
      id: 1,
      nombre: 'Latte Vainilla',
      categoria: 'Calientes',
      precio: 58,
      descripcion: 'Espresso suave con leche vaporizada y toque de vainilla.',
    },
    {
      id: 2,
      nombre: 'Cold Brew Clásico',
      categoria: 'Fríos',
      precio: 62,
      descripcion: 'Extracción en frío de 16 horas, balanceado y refrescante.',
    },
    {
      id: 3,
      nombre: 'Matcha Latte',
      categoria: 'Especialidades',
      precio: 68,
      descripcion: 'Té verde matcha ceremonial con leche cremosa.',
    },
  ];

  obtenerBebidas(): BebidaCafe[] {
    return this.bebidas;
  }

  obtenerBebidaPorId(id: number): BebidaCafe | undefined {
    return this.bebidas.find((b) => b.id === id);
  }
}
