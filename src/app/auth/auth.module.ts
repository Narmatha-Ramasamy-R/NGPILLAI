import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// icon
import { IconModule } from 'src/app/shared/icon/icon.module';

import { LoginComponent } from './login';

// headlessui
import { MenuModule } from 'headlessui-angular';

const routes: Routes = [

  
    { path: 'auth/login', component: LoginComponent, title: 'NGP CHA' },
  
];
@NgModule({
    imports: [RouterModule.forChild(routes), CommonModule, MenuModule, IconModule,
        FormsModule,
        ReactiveFormsModule],
    declarations: [
        LoginComponent,
    ],
})
export class AuthModule {}
