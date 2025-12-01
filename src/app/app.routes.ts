import { Routes } from '@angular/router';
import { AdministrarInformesComponent } from './feactures/administrar-informes/administrar-informes.component';
import { authGuard } from './core/guards/auth.guard';
import { ConsultasComponent } from './feactures/consultas/consultas/consultas.component';
import { FormEspecificosComponent } from './feactures/formularios/form-especificos/form-especificos.component';
import { FormConsolidadoComponent } from './feactures/formularios/form-consolidado/form-consolidado.component';
import { ChangePasswordComponent } from './feactures/user/change-password/change-password.component';
import { UserProfileComponent } from './feactures/user/user-profile/user-profile.component';
import { UserFormComponent } from './feactures/user/user-form/user-form.component';
import { UserListComponent } from './feactures/user/user-list/user-list.component';
import { DashboardComponent } from './feactures/dashboard/dashboard.component';
import { PaneladminComponent } from './feactures/administrador/paneladmin/paneladmin.component';
import { IntranetLayoutComponent } from './core/layouts/intranet-layout/intranet-layout.component';
import { LandingLayoutComponent } from './core/layouts/landing-layout/landing-layout.component';
import { LandingComponent } from './feactures/landing/landing/landing.component';
import { InformesPublicosComponent } from './feactures/landing/informes-publicos/informes-publicos.component';
import { UnauthorizedComponent } from './feactures/pages/unauthorized/unauthorized.component';
import { ResetClaveComponent } from './feactures/auth/reset-clave/reset-clave.component';
import { LoginComponent } from './feactures/auth/login/login.component';

export const routes: Routes = [ {
    path:'',
    redirectTo:'landing',
    pathMatch:'full'
}, 
{
    path:'login',
    component: LoginComponent
},
{
    path:'reset-password',
    component: ResetClaveComponent

},
{
    path:'unauthorized',
    component: UnauthorizedComponent
},
{
    path:'',
    component:LandingLayoutComponent,
    children:[
        {
            path:'landing', 
            component:LandingComponent
        },

        {
         path:'informes-public',
         component: InformesPublicosComponent             
        }
    ]
},
{
    path:'',
    component:IntranetLayoutComponent,
    //canActivate:[authGuard],
    //data:{roles:['Admin', 'Basic']},
    children:[
        {
            path:'panel-admin',
            component:PaneladminComponent,
            //canActivate: [authGuard],
            //data: {roles: ['Admin']}
        },

        {
            path:'dashboard',
            component:DashboardComponent
        },
        {
            path:'user',
            component:UserListComponent,
            //canActivate: [authGuard],
            //data: { roles: ['Admin'] }
    
        },
        {
            path:'create-user',
            component:UserFormComponent,
            canActivate: [authGuard],
            data: { roles: ['Admin'] }

        },
        {
            path:'edit-user/:email',
            component:UserFormComponent,
            canActivate: [authGuard],
            data: {roles: ['Admin']}

        },
        {
            path:'profile',
            component:UserProfileComponent
        },
        {
            path:'change-password',
            component:ChangePasswordComponent
        }
        ,
        {
            path: 'datos-consolidado',
            component: FormConsolidadoComponent
        },
        {
            path: 'datos-especificos',
            component: FormEspecificosComponent
        },
        {
            path:'consultas',
            component: ConsultasComponent,
            //canActivate: [authGuard],
            //data: { roles: ['Admin','Basic'] }
        },
        {
            path:'gestion-informes',
            component: AdministrarInformesComponent,
            canActivate: [authGuard],
            data: { roles: ['Admin'] }
        }

    ]
}

];
