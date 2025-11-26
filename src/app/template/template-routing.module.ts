import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout.component';

const routes: Routes = [{ // declarar as rotas do template especíco, mas ainda precisa declarar no routing.module principal
  path: '',
  component: LayoutComponent,
  children: [ //rotas filhas do layout component
    {
      path: 'categorias',
      loadChildren: () => import('../categorias/categorias.module').then(m => m.CategoriasModule),
      pathMatch: 'full',
      data: { titulo: 'Categorias', subTitulo: 'Cadastre novas categorias' }
    },
    {
      path: 'lugares',
      loadChildren: () => import('../lugares/lugares.module').then(m => m.LugaresModule),
      pathMatch: 'full',
      data: { titulo: 'Lugares', subTitulo: 'Cadastre novos lugares' }
    },
    {
      path: 'galeria',
      loadChildren: () => import('../galeria/galeria.module').then(m => m.GaleriaModule),
      pathMatch: 'full',
      data: { titulo: 'Lista de lugares legais', subTitulo: 'Descubra os melhores lugares para explorar' }
    }
  ]
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TemplateRoutingModule { }
