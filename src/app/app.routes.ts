import { Routes } from '@angular/router';
import {MortgageFormComponent} from '../mortgage-form/mortgage-form.component'
export const routes: Routes = [
    {path:'mortage',component:MortgageFormComponent},
    { path:"",redirectTo:'mortage',pathMatch:'full'}
];
