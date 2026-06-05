import { Routes } from '@angular/router';
import { CurtainsComponent } from './components/curtains/curtains.component';
import { BedroomsetComponent } from './components/bedroomset/bedroomset.component';
import { DoorsComponent } from './components/doors/doors.component';
import { KitchenComponent } from './components/kitchen/kitchen.component';
import { WindowsComponent } from './components/windows/windows.component';

export const productsRoutes: Routes = [
  { path: 'curtain', component: CurtainsComponent },
  { path: 'bedroomset', component: BedroomsetComponent },
  { path: 'doors', component: DoorsComponent },
  { path: 'kitchen', component: KitchenComponent },
  { path: 'windows', component: WindowsComponent },
];
