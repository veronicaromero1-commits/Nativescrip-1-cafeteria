import { Component, OnInit } from '@angular/core';
import { isAndroid } from '@nativescript/core';
import { BebidaCafe, CafeteriaService } from '../cafeteria.service';

@Component({
  selector: 'ns-bebida-list',
  templateUrl: './bebida-list.component.html',
})
export class BebidaListComponent implements OnInit {
  bebidas: BebidaCafe[] = [];
  avisoPlataforma?: string;

  constructor(private cafeteriaService: CafeteriaService) {}

  ngOnInit(): void {
    this.bebidas = this.cafeteriaService.obtenerBebidas();

    if (isAndroid) {
      this.avisoPlataforma = 'Versión Android activa';
    }
  }
}
