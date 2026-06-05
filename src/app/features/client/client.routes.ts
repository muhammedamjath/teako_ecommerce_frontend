import { Routes } from '@angular/router';
import { ClientLayoutComponent } from '../../layout/client-layout/client-layout.component';
import { HomeComponent } from './components/home/home.component';
import { AboutUsComponent } from './components/about-us/about-us.component';

export const clientRoutes: Routes = [
  {
    path: '',
    component: ClientLayoutComponent,
    children: [
      { path: '', component: HomeComponent },
      { path: 'about-us', component: AboutUsComponent },
      {
        path: 'product',
        loadChildren: () =>
          import('./components/products/products.routes').then(
            (m) => m.productsRoutes
          ),
      },
    ],
  },
];
