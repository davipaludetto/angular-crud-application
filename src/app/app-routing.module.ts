import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{
  path: 'paginas',
  loadChildren: () => import('./template/template.module').then(m => m.TemplateModule ) // carregar todas as rotas que estão dentro do template module dinamicamente
}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
