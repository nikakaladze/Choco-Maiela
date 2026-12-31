import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Catalog } from './pages/catalog/catalog';
import { Product } from './pages/product/product';
import { About } from './pages/about/about';

export const routes: Routes = [
    {path:'',component:Home},
    {path:'chocolates',component:Catalog},
    {path:'chocolates/:id',component:Product},
    {path: "about",component:About},
    {path:"**",redirectTo:""},
    
];
