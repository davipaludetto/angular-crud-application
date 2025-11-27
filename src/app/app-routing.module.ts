import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LadingpageComponent } from './ladingpage/ladingpage.component';
import { authGuard } from './auth.guard';

const routes: Routes = [
  {
  path: '', // página aberta
  component: LadingpageComponent
  },
  {
  path: 'paginas', // consigo acessar apenas se estiver logado
  loadChildren: () => import('./template/template.module').then(m => m.TemplateModule ), // carregar todas as rotas que estão dentro do template module dinamicamente
  canActivate: [ authGuard ]
}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
