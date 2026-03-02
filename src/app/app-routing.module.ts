import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ListResComponent } from './list-res/list-res.component';
import { AddResComponent } from './add-res/add-res.component';
import { UpdateResComponent } from './update-res/update-res.component';
import { DetailsResComponent } from './details-res/details-res.component';
import { NotfoundComponent } from './notfound/notfound.component';

const routes: Routes = [
  { path: 'home', component: HomeComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'list-res', component: ListResComponent },
  { path: 'add-res', component: AddResComponent },
  { path: 'details/:id', component: DetailsResComponent },
  { path: 'update/:id', component: UpdateResComponent },
  { path: '**', component: NotfoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
