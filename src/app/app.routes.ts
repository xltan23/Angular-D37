import { RouterModule, Routes } from '@angular/router';
import { Camera } from './camera/camera';
import { Upload } from './upload/upload';

export const routes: Routes = [
  {path:'', component:Camera},
  {path:'upload-page', component:Upload},
  {path:'**', redirectTo:'/', pathMatch:'full'}
];

