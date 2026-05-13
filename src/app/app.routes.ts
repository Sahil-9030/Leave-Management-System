import { Routes } from '@angular/router';
import { EmpDetails } from './components/emp-details/emp-details';
import { Home } from './components/home/home';
import { LeaveSubmissionSystem } from './components/leave-submission-system/leave-submission-system';

export const routes: Routes = [
    {path:"", component:Home},
    {path:"employees", component:EmpDetails},
    {path:"apply-leave", component:LeaveSubmissionSystem}
];
