import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BebidaCafe, CafeteriaService } from '../cafeteria.service';

@Component({
  selector: 'ns-bebida-detail',
  templateUrl: './bebida-detail.component.html',
})
export class BebidaDetailComponent implements OnInit {
  bebida?: BebidaCafe;

  constructor(
    private route: ActivatedRoute,
    private cafeteriaService: CafeteriaService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.bebida = this.cafeteriaService.obtenerBebidaPorId(id);
  }
}
