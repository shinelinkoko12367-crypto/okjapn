import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';


const customerRoutes: Routes = [
    // { path: 'customer/index', component: CustomerComponent },
];

@NgModule({
    imports: [RouterModule.forChild(customerRoutes)],
    exports: [RouterModule]
})
export class CustomerRoutingModule { }
