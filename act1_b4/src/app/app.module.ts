import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { App } from './app.component';
import { AnimalComponent } from './animal.component';
import { PersonaComponent } from './persona.component';
import { VehiculoComponent } from './vehiculos.component';

@NgModule({
  declarations: [
    App
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AnimalComponent,
    PersonaComponent,
    VehiculoComponent
  ],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}