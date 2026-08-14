import { Component } from '@angular/core';

@Component({
  selector: 'app-persona',
  templateUrl: './persona.component.html',
  styleUrls: ['./persona.component.scss']
})
export class PersonaComponent {
  nombreCompleto: string = 'María Pérez';
  profesion: string = 'Desarrolladora Web';
  edad: number = 28;
}