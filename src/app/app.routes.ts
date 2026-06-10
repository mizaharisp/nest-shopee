import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Product } from './product/product';
import { Contact } from './contact/contact';

export const routes: Routes = [
{
path:'',
component:Home
},
{
path:'About',
component:About
},
{
path:'Product',
component:Product
},
{
path:'Contact',
component:Contact
}
];