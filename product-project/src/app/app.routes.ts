import { Routes } from '@angular/router';
import { HomeProductsComponent } from './components/home-products-component/home-products-component';
import { PannelProductsComponent } from './components/pannel-products-component/pannel-products-component';
import { DetailsPage } from './components/details-page/details-page';

export const routes: Routes = [
    {
        path: '', redirectTo:'/home', pathMatch: 'full'
    },
    {
        path: 'home', component: HomeProductsComponent
    },
    {
        path: 'pannel', component: PannelProductsComponent
    },
    {
        path: 'product/:id', component: DetailsPage
    }
];
