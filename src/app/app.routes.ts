import { Routes } from '@angular/router';
import { Login } from './login/login';
import { SecureApi } from './secure-api/secure-api';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: Login,
        
    },
    {
        path: 'secure-api',
        component: SecureApi,
        canActivate: [authGuard] // Protect this route
    },
    {
        path: '**',
        redirectTo: '' // Redirect any unknown routes to login
    }
];
