import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Routes, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// modal
import { ModalModule } from 'angular-custom-modal';

// sortable
import { SortablejsModule } from '@dustfoundation/ngx-sortablejs';

// headlessui
import { MenuModule } from 'headlessui-angular';

// perfect-scrollbar
import { NgScrollbarModule } from 'ngx-scrollbar';

// quill editor
import { QuillModule } from 'ngx-quill';

// fullcalendar
import { FullCalendarModule } from '@fullcalendar/angular';

// tippy
import { NgxTippyModule } from 'ngx-tippy-wrapper';

// datatable
import { DataTableModule } from '@bhplugin/ng-datatable';

// icon
import { IconModule } from 'src/app/shared/icon/icon.module';

// import { ScrumboardComponent } from './scrumboard';
// import { ContactsComponent } from './contacts';
// import { NotesComponent } from './notes';
// import { TodolistComponent } from './todolist';
import { InvoicePreviewComponent } from './invoice/preview';
import { InvoiceAddComponent } from './invoice/add';
import { InvoiceEditComponent } from './invoice/edit';
// import { CalendarComponent } from './calendar';
// import { ChatComponent } from './chat';
// import { MailboxComponent } from './mailbox';
import { InvoiceListComponent } from './invoice/list';
import { ChecklistApprovalComponent } from './checklistapproval/checklistapproval';
import { ChecklistSendComponent } from './checklistsend/checklistsend';
import { ChecklistVerifyComponent } from './checklistverify/checklistverify';
import { CustomActivityComponent } from './customactivity/customactivity';
import { UpdationComponent } from './updation/updation';
import { TrackingComponent } from './tracking/tracking';
import { JobAuditingComponent } from './job auditing/job auditing';
import {ConsoleBillComponent } from './console bill/console bill';
import { FirstLevelBillComponent } from './first level bill/first level bill';
import { SecondLevelBillComponent } from './second level bill/second level bill';
import { SeparateBillComponent } from './separate bill/separate bill';
import { BillAuditingComponent } from './bill auditing/bill auditing';
import { BillSubmissionComponent } from './bill submission/bill submission';
const routes: Routes = [
    // { path: 'apps/chat', component: ChatComponent, title: 'Chat | VRISTO - Multipurpose Tailwind Dashboard Template' },
    // { path: 'apps/mailbox', component: MailboxComponent, title: 'Mailbox | VRISTO - Multipurpose Tailwind Dashboard Template' },
    // { path: 'apps/scrumboard', component: ScrumboardComponent, title: 'Scrumboard | VRISTO - Multipurpose Tailwind Dashboard Template' },
    // { path: 'apps/contacts', component: ContactsComponent, title: 'Contacts | VRISTO - Multipurpose Tailwind Dashboard Template' },
    // { path: 'apps/notes', component: NotesComponent, title: 'Notes | VRISTO - Multipurpose Tailwind Dashboard Template' },
    // { path: 'apps/todolist', component: TodolistComponent, title: 'Todolist | VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/invoice/list/:inv_no/:view_modify/:inv_id', component: InvoiceListComponent, title: 'Invoice List | VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/invoice/preview', component: InvoicePreviewComponent, title: 'Invoice Preview | VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/invoice/add', component: InvoiceAddComponent, title: 'Invoice Add | VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/invoice/edit', component: InvoiceEditComponent, title: 'Invoice Edit | VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/checklistapproval/checklistapproval', component: ChecklistApprovalComponent, title: 'Checklist Approval| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/checklistsend/checklistsend', component: ChecklistSendComponent, title: 'Checklist Send| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/checklistverify/checklistverify', component: ChecklistVerifyComponent, title: 'Checklist Verify| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/customactivity/customactivity', component: CustomActivityComponent, title: 'Custom Activity| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/updation/updation', component: UpdationComponent, title: 'Updation| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/tracking/tracking', component: TrackingComponent, title: 'Tracking| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/job auditing/job auditing', component: JobAuditingComponent, title: 'job auditing| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/console bill/console bill', component: ConsoleBillComponent, title: 'console bill| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/first level bill/first level bill', component: FirstLevelBillComponent, title: 'first level bill| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/second level bill/second level bill', component: SecondLevelBillComponent, title: 'second level bill| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/separate bill/separate bill', component: SeparateBillComponent, title: 'separate bill| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/bill auditing/bill auditing', component: BillAuditingComponent, title: 'bill auditing| VRISTO - Multipurpose Tailwind Dashboard Template' },
    { path: 'apps/bill submission/bill submission', component: BillSubmissionComponent, title: 'bill submission| VRISTO - Multipurpose Tailwind Dashboard Template' },
    
    
    // { path: 'apps/calendar', component: CalendarComponent, title: 'Calendar | VRISTO - Multipurpose Tailwind Dashboard Template' },
];

@NgModule({
    imports: [
        RouterModule.forChild(routes),
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        ModalModule,
        SortablejsModule,
        MenuModule,
        NgScrollbarModule.withConfig({
            visibility: 'hover',
            appearance: 'standard',
        }),
        QuillModule.forRoot(),
        FullCalendarModule,
        NgxTippyModule,
        DataTableModule,
        IconModule,
    ],
    declarations: [
        // ChatComponent,
        // ScrumboardComponent,
        // ContactsComponent,
        // NotesComponent,
        // TodolistComponent,
        InvoiceListComponent,
        InvoicePreviewComponent,
        InvoiceAddComponent,
        InvoiceEditComponent,
        ChecklistApprovalComponent,
        ChecklistSendComponent,
        ChecklistVerifyComponent,
        CustomActivityComponent,
        UpdationComponent,
        TrackingComponent,
        JobAuditingComponent,
        ConsoleBillComponent,
        FirstLevelBillComponent,
        SecondLevelBillComponent,
        SeparateBillComponent,
        BillAuditingComponent,
        BillSubmissionComponent
        // CalendarComponent,
        // MailboxComponent,
    ],
})
export class AppsModule {}
