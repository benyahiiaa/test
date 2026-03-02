// app.module.ts
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  // ← Pour [(ngModel)]
import { HttpClientModule } from '@angular/common/http';  // ← Pour les appels API

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ListresComponent } from './listres/listres/listres.component';
import { AddlistComponent } from './listres/addlist/addlist.component';
import { DetailsComponent } from './listres/detailres/detailres.component';

@NgModule({
  declarations: [
    AppComponent,
    ListresComponent,
    AddlistComponent,
    DetailsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,  // ← IMPORTANT pour le formulaire
    HttpClientModule  // ← IMPORTANT pour le service
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }