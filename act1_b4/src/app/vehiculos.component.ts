import { Component } from '@angular/core';

@Component({
  selector: 'app-vehiculo',
  templateUrl: './vehiculos.component.html',
  styleUrls: ['./vehiculos.component.scss']
})
export class VehiculoComponent {
  marca: string = 'Toyota';
  modelo: string = 'Corolla';
  anio: number = 2022;
  marca2: string = 'Honda'
  modelo2: string = ''
}