// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListresComponent } from './listres/listres/listres.component';
import { AddlistComponent } from './listres/addlist/addlist.component';
import { DetailsComponent } from './listres/detailres/detailres.component';

const routes: Routes = [
  { path: '', redirectTo: '/listres', pathMatch: 'full' },
  { path: 'listres', component: ListresComponent },
  { path: 'addlist', component: AddlistComponent },
  { path: 'details/:id', component: DetailsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }