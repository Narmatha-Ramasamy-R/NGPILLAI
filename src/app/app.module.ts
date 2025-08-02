import { NgModule } from '@angular/core';
import { BrowserModule, Title } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

//Routes
import { routes } from './app.route';

import { AppComponent } from './app.component';

// service
import { AppService } from './service/app.service';

// store
import { StoreModule } from '@ngrx/store';
import { indexReducer } from './store/index.reducer';

// i18n
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

// perfect-scrollbar
import { NgScrollbarModule } from 'ngx-scrollbar';

// apexchart
import { NgApexchartsModule } from 'ng-apexcharts';

// highlightjs
import { HighlightModule, HIGHLIGHT_OPTIONS } from 'ngx-highlightjs';

// tippy
import { NgxTippyModule } from 'ngx-tippy-wrapper';

// headlessui
import { MenuModule } from 'headlessui-angular';

// modal
import { ModalModule } from 'angular-custom-modal';

// sortable
import { SortablejsModule } from '@dustfoundation/ngx-sortablejs';

// quill editor
import { QuillModule } from 'ngx-quill';

// dashboard
// import { IndexComponent } from './index';
import { TablesComponent } from './tables';

import { AnalyticsComponent } from './analytics';
// import { FinanceComponent } from './finance';
// import { CryptoComponent } from './crypto';

// // widgets
// import { WidgetsComponent } from './widgets';

// // tables

// // font-icons
// import { FontIconsComponent } from './font-icons';

// // charts
// import { ChartsComponent } from './charts';

// // dragndrop
// import { DragndropComponent } from './dragndrop';

// // pages
// import { KnowledgeBaseComponent } from './pages/knowledge-base';
// import { FaqComponent } from './pages/faq';

// Layouts
import { AppLayout } from './layouts/app-layout';
import { AuthLayout } from './layouts/auth-layout';

import { HeaderComponent } from './layouts/header';
import { FooterComponent } from './layouts/footer';
import { SidebarComponent } from './layouts/sidebar';
import { DispatchComponent } from './operaion/dispatch/dispatch';
import { ThemeCustomizerComponent } from './layouts/theme-customizer';
import { IconModule } from './shared/icon/icon.module';
import { DatePipe } from '@angular/common';
import { DispatchManifestComponent } from './operaion/dispatch/dispatchmanifest';
import { ToBranchComponent } from './operaion/forwarding/tobranch';
import { ToBranchManifestComponent } from './operaion/forwarding/tobranchmanifest';
import { ToWarehouseComponent } from './operaion/forwarding/towarehouse';
import { ToWarehouseManifestComponent } from './operaion/forwarding/towarehousemanifest';
import { FromAgentComponent } from './operaion/receiving/fromAgent';
import { FromWarehouseManifestComponent } from './operaion/receiving/fromWarehouseManifest';
import { FromBranchComponent } from './operaion/receiving/fromBranch';
import { FromBranchManifestComponent } from './operaion/receiving/fromBranchManifest';
import { FromWarehouseComponent } from './operaion/receiving/fromWarehouse';
import { FromAgentManifestComponent } from './operaion/receiving/fromAgentManifest';
import { HawbAllocationComponent } from './allocaion/hawbAllocation';
import { TrackingComponent } from './Utilities/Tracking';
import { AgentAllocationComponent } from './allocaion/agentAllocation';
import { DispatchReportComponent } from './forms/dispatchReport';

import {OrderListComponent} from './apps/order details/orderList';
import { OrderAssignmentComponent } from './apps/order details/orderAssignment';

import { OrderAllocationComponent } from './apps/order details/orderAllocation';
import { OrderConformationComponent } from './apps/order details/orderConformation';
import { SortDirective } from './sort.directive';

import { DaySheetComponent } from './apps/day sheet/daySheet';
import { DashboardComponent } from './apps/dashboard/dashboard';
import { EasypiechartDirective } from './easypiechart.directive';
import { EwayBillExpiryComponent } from './eway-bill-expiry/eway-bill-expiry.component';



@NgModule({
    imports: [
        RouterModule.forRoot(routes, { useHash: true }),
        BrowserModule,
        BrowserModule,
        BrowserAnimationsModule,
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        HttpClientModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: httpTranslateLoader,
                deps: [HttpClient],
            },
        }),
        MenuModule,
        StoreModule.forRoot({ index: indexReducer }),
        NgxTippyModule,
        NgApexchartsModule,
        NgScrollbarModule.withConfig({
            visibility: 'hover',
            appearance: 'standard',
        }),
        HighlightModule,
        SortablejsModule,
        ModalModule,
        QuillModule.forRoot(),
        IconModule,
    ],
    declarations: [
        AppComponent,
        HeaderComponent,
        FooterComponent,
        SidebarComponent,
        ThemeCustomizerComponent,
        TablesComponent,
        // FontIconsComponent,
        // ChartsComponent,
        // IndexComponent,
        DispatchComponent,
        AnalyticsComponent,
        // FinanceComponent,
        // CryptoComponent,
        // WidgetsComponent,
        // DragndropComponent,
        AppLayout,
        AuthLayout,
        // KnowledgeBaseComponent,
        // FaqComponent,
        DispatchManifestComponent,
        ToBranchComponent,
        ToBranchManifestComponent,
        ToWarehouseComponent,
        ToWarehouseManifestComponent,
        FromAgentComponent,
        FromAgentManifestComponent,
        FromWarehouseComponent,
        FromWarehouseManifestComponent,
        FromBranchComponent,
        FromBranchManifestComponent,
        DispatchReportComponent,
        HawbAllocationComponent,
        TrackingComponent,
        AgentAllocationComponent,
        OrderListComponent,
        OrderAssignmentComponent,
        OrderAllocationComponent,
        OrderConformationComponent,
        SortDirective,
        DaySheetComponent,
        DashboardComponent,
        EasypiechartDirective,
        EwayBillExpiryComponent
       
    ],

    providers: [
        DatePipe,
        AppService,
        Title,
        {
            provide: HIGHLIGHT_OPTIONS,
            useValue: {
                coreLibraryLoader: () => import('highlight.js/lib/core'),
                languages: {
                    json: () => import('highlight.js/lib/languages/json'),
                    typescript: () => import('highlight.js/lib/languages/typescript'),
                    xml: () => import('highlight.js/lib/languages/xml'),
                },
            },
        },
    ],
    bootstrap: [AppComponent],
})
export class AppModule {}

// AOT compilation support
export function httpTranslateLoader(http: HttpClient) {
    return new TranslateHttpLoader(http);
}
