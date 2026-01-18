import { Routes } from '@angular/router';
import { AdminDashboardComponent } from './components/admin/admin-dashboard-component/admin-dashboard-component';
import { ManageExamsComponent } from './components/admin/manage-exams-component/manage-exams-component';
import { ExamDetail } from './components/admin/exam-detail/exam-detail';
import { AddExamComponent } from './components/admin/add-exam-component/add-exam-component';
import { AssignInvigilatorsComponent } from './components/admin/assign-invigilators-component/assign-invigilators-component';
import { AssignRoomsComponent } from './components/admin/assign-rooms-component/assign-rooms-component';
import { TeacherDashboardComponent } from './components/enseignant/teacher-dashboard-component/teacher-dashboard-component';
import { MySupervisionsComponent } from './components/enseignant/my-supervisions-component/my-supervisions-component';
import { HomeComponent } from './components/publique/home-component/home-component';
import { ExamListComponent } from './components/publique/exam-list-component/exam-list-component';
import { ExamDetailsComponent } from './components/publique/exam-details-component/exam-details-component';

export const routes: Routes = [
    { 
        path: '', 
        component: HomeComponent
    },
    {
        path: 'exams',
        component: ExamListComponent
    },
    {
        path: 'exams/:id',
        component: ExamDetailsComponent
    },
    {
        path: 'admin', 
        component: AdminDashboardComponent
    },
    {
        path: 'admin/exams', 
        component: ManageExamsComponent
    },
    {
        path: 'admin/exams/add',
        component: AddExamComponent
    },
    {
        path: 'admin/exams/:id', component: ExamDetail
    },
    {
        path: 'admin/invigilators',
        component: AssignInvigilatorsComponent
    },
    {
        path: 'admin/rooms',
        component: AssignRoomsComponent
    },
    {
        path: 'teacher',
        component: TeacherDashboardComponent
    },
    {
        path: 'teacher/supervisions',
        component: MySupervisionsComponent
    }
];
