import {  Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ColorsService } from 'src/app/services/colors.service';
import { Store } from '@ngrx/store';

import { animate, style, transition, trigger } from '@angular/animations';

import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import { ReportServiceService } from 'src/app/services/report-service.service';
// import ApexCharts from 'apexcharts';

import Swal from 'sweetalert2';
import { AwbServiceService } from 'src/app/services/awb-service.service';



@Component({
    moduleId: module.id,
    templateUrl: './dashboard.html',
    animations: [
        trigger('toggleAnimation', [
            transition(':enter', [style({ opacity: 0, transform: 'scale(0.95)' }), animate('100ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))]),
            transition(':leave', [animate('75ms', style({ opacity: 0, transform: 'scale(0.95)' }))]),
        ]),
    ],
   
})
export class DashboardComponent implements OnInit {
    [x: string]: any;
    userDetails:any;
    table!: object;
    valForm!:FormGroup;
  

    branchCount:any;
    To_branchCount:any;
    to_warehouse:any;
    airlines:any;
    destination_port:any;
    destination_warehouse:any;
    forward_delivery_warehouse:any;
    Delivery_warehouse:any;
    delivered:any;
    un_delivered:any;
    


    details: any;
    dbMessage: any;
    country: any;

    searchSpin: boolean=false;

    @ViewChild('f_fromDate') f_fromDate !:ElementRef;
    @ViewChild('f_toDate') f_toDate!:ElementRef;
    btnn!: any;
  today_date: any;

  @ViewChild('chart', {static: false}) chart!: ElementRef;
 
  totalOrders:any;




  store: any;
  totalVisit: any;
  paidVisit: any;
  uniqueVisitor: any;
  followers: any;
  referral: any;
  engagement: any;
  isLoading = true;

   //constructer
    constructor(public storeData: Store<any>,private colors:ColorsService,private service:BookingServiceService,private awbService:AwbServiceService,private fb:FormBuilder) {


        this.initStore();
        this.isLoading = false;


        var data:any=sessionStorage.getItem('log_data');
        console.log(JSON.parse(data));

       this. userDetails=JSON.parse(data);


        this.valForm=this.fb.group({
            'from_date':[null],
            'to_date':[null],
            'origin_country':[-1],
            'destination_country':[null]
         })
    }
   
    ngOnInit() {
        this.valForm.controls['destination_country'].setValue('-1')
        this.getCountryForOrderLIst();
        this.current_date();
        // this.valForm.controls['from_date'].setValue(this.today_date);
        // this.valForm.controls['to_date'].setValue(this.today_date);
        this.valForm.controls['from_date'].setValue('-1');
        this.valForm.controls['to_date'].setValue('-1')

        this.branch_getDashboard_Count();
      
    }
   

    
    //current Date
      current_date(){
        const dateObject=new Date();
       const date=String(dateObject.getDate()).padStart(2,'0');
       const month=String(dateObject.getMonth()+1).padStart(2,'0');
       const year=dateObject.getFullYear();
       //  console.log(date+'-'+month+'-'+year)
       this.today_date=`${year}-${month}-${date}`
        console.log(this.today_date)
       
       }

       //toaster
       coloredToast(color: string, msg: any) {
         const toast = Swal.mixin({
           toast: true,
           position: 'bottom-start',
           showConfirmButton: false,
           timer: 3000,
           showCloseButton: true,
           customClass: {
             popup: `color-${color}`,
           },
           target: document.getElementById(color + '-toast') || 'body',
         });
         toast.fire({
           title: msg,
         });
       }
      
       //country
       getCountryForOrderLIst(){
         this.service.getCountryForOrderLIst().subscribe(data=>{
           this.country=data['data']
         })
       }
    
      //dashboard design

      //branch
       branch_getDashboard_Count(){

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'1').subscribe(data=>{
            this.branchCount=data['data'];
           
            if(this.branchCount=='' ||this.branchCount==null || this.branchCount==undefined ||this.branchCount==0){
                this.branchCount=0;
            }
            else{
                this.branchCount=this.branchCount[0].total_carton;
            }
            console.log(this.branchCount)
        })


        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'2').subscribe(data=>{
           
            this.To_branchCount=data['data'];
           
            if(this.To_branchCount=='' ||this.To_branchCount==null || this.To_branchCount==undefined ||this.To_branchCount==0){
                this.To_branchCount=0;
            }
            else{
                this.To_branchCount=this.To_branchCount[0].total_carton;
            }
           
            console.log(this.To_branchCount)
        })


        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'3').subscribe(data=>{
           
            this.to_warehouse=data['data'];
           
            if(this.to_warehouse=='' ||this.to_warehouse==null || this.to_warehouse==undefined ||this.to_warehouse==0){
                this.to_warehouse=0;
            }
            else{
                this.to_warehouse=this.to_warehouse[0].total_carton;
            }
            console.log(this.to_warehouse)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'4').subscribe(data=>{
           
            this.airlines=data['data'];
           
            if(this.airlines=='' ||this.airlines==null || this.airlines==undefined ||this.airlines==0){
                this.airlines=0;
            }
            else{
                this.airlines=this.airlines[0].total_carton;
            }
            console.log(this.airlines)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'5').subscribe(data=>{
           

            this.destination_port=data['data'];
           
            if(this.destination_port=='' ||this.destination_port==null || this.destination_port==undefined ||this.destination_port==0){
                this.destination_port=0;
            }
            else{
                this.destination_port=this.destination_port[0].total_carton;
            }
            console.log(this.destination_port)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'6').subscribe(data=>{
            
            this.destination_warehouse=data['data'];
           
            if(this.destination_warehouse=='' ||this.destination_warehouse==null || this.destination_warehouse==undefined ||this.destination_port==0){
                this.destination_warehouse=0;
            }
            else{
                this.destination_warehouse=this.destination_warehouse[0].total_carton;
            }
            console.log(this.destination_warehouse)
        })


        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'7').subscribe(data=>{
           

            this.forward_delivery_warehouse=data['data'];
           
            if(this.forward_delivery_warehouse=='' ||this.forward_delivery_warehouse==null || this.forward_delivery_warehouse==undefined ||this.forward_delivery_warehouse==0){
                this.forward_delivery_warehouse=0;
            }
            else{
                this.forward_delivery_warehouse=this.forward_delivery_warehouse[0].total_carton;
            }
            console.log(this.forward_delivery_warehouse)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'8').subscribe(data=>{
          

            this.Delivery_warehouse=data['data'];
           
            if(this.Delivery_warehouse=='' ||this.Delivery_warehouse==null || this.Delivery_warehouse==undefined ||this.Delivery_warehouse==0){
                this.Delivery_warehouse=0;
            }
            else{
                this.Delivery_warehouse=this.Delivery_warehouse[0].total_carton;
            }
            console.log(this.Delivery_warehouse)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'9').subscribe(data=>{
          

            this.un_delivered=data['data'];
           
            if(this.un_delivered=='' ||this.un_delivered==null || this.un_delivered==undefined ||this.un_delivered==0){
                this.un_delivered=0;
            }
            else{
                this.un_delivered=this.un_delivered[0].total_carton;
            }
            console.log(this.un_delivered)
        })

        this.awbService.getDashboard_Count(this.valForm.value.from_date,this.valForm.value.to_date,this.userDetails.v_point_id,this.valForm.value.destination_country,'10').subscribe(data=>{
          

            this.delivered=data['data'];
           
            if(this.delivered=='' ||this.delivered==null || this.delivered==undefined ||this.delivered==0){
                this.delivered=0;
            }
            else{
                this.delivered=this.delivered[0].total_carton;
            }
            console.log(this.delivered)
        })
       }


    
   
     getOrderList(value:any){
     
       if(value.from_date==''||value.from_date==null||value.from_date==undefined){
         this.coloredToast('warning','select from date')
         this.f_fromDate.nativeElement.focus();
       }
       else if(value.to_date==''|| value.to_date==null ||value.to_date==undefined){
         this.coloredToast('warning','select To date')
         this.f_toDate.nativeElement.focus();
       }
 
       else {
         
         this.searchSpin=true;
         this.btnn='1'
         this.service.getOrderList(value.from_date,value.to_date,value.origin_country,value.destination_country).subscribe(data=>{
             this.table=data;
           console.log(value.origin_country)
           console.log('origin_country')
          this.details=data['data']
          console.log(this.details)
          this.dbMessage=data['code']
          console.log( this.dbMessage)
 
          if(data['code']=="200"){
             this.coloredToast('success','Success');
          }
 
          else if(data['code']=="402"){
             this.coloredToast('danger','failed')
          }
 
          else if(data['code']!="200"){
           this.coloredToast('danger','failed')
          }
 
          this.searchSpin=false;
          this.btnn='2'
 
         // for(let data of this.details){
         //     console.log(data)
         // }
         })
       }
     }
   
 
     reset(){
         this.valForm.reset();
        this.details=[];
        this.valForm.controls['destination_country'].setValue('-1')
         this.current_date();
         this.valForm.controls['from_date'].setValue(this.today_date);
         this.valForm.controls['to_date'].setValue(this.today_date)
         // this.valForm.controls['destination_country'].setValue("-1")
     }




     async initStore() {
        this.storeData
            .select((d) => d.index)
            .subscribe((d) => {
                const hasChangeTheme = this.store?.theme !== d?.theme;
                const hasChangeLayout = this.store?.layout !== d?.layout;
                const hasChangeMenu = this.store?.menu !== d?.menu;
                const hasChangeSidebar = this.store?.sidebar !== d?.sidebar;

                this.store = d;

                if (hasChangeTheme || hasChangeLayout || hasChangeMenu || hasChangeSidebar) {
                    if (this.isLoading || hasChangeTheme) {
                        this.initCharts(); //init charts
                    } else {
                        setTimeout(() => {
                            this.initCharts(); // refresh charts
                        }, 300);
                    }
                }
            });
    }

    initCharts() {
        const isDark = this.store.theme === 'dark' || this.store.isDarkMode ? true : false;
        const isRtl = this.store.rtlClass === 'rtl' ? true : false;

        // statistics
        this.totalVisit = {
            chart: {
                height: 58,
                type: 'line',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
                dropShadow: {
                    enabled: true,
                    blur: 3,
                    color: '#009688',
                    opacity: 0.4,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: ['#009688'],
            grid: {
                padding: {
                    top: 5,
                    bottom: 5,
                    left: 5,
                    right: 5,
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
                y: {
                    title: {
                        formatter: (val: any) => {
                            return '';
                        },
                    },
                },
            },
            series: [
                {
                    data: [21, 9, 36, 12, 44, 25, 59, 41, 66, 25],
                },
            ],
        };

        //paid visit
        this.paidVisit = {
            chart: {
                height: 58,
                type: 'line',
                fontFamily: 'Nunito, sans-serif',
                sparkline: {
                    enabled: true,
                },
                dropShadow: {
                    enabled: true,
                    blur: 3,
                    color: '#e2a03f',
                    opacity: 0.4,
                },
            },
            stroke: {
                curve: 'smooth',
                width: 2,
            },
            colors: ['#e2a03f'],
            grid: {
                padding: {
                    top: 5,
                    bottom: 5,
                    left: 5,
                    right: 5,
                },
            },
            tooltip: {
                x: {
                    show: false,
                },
                y: {
                    title: {
                        formatter: (val: any) => {
                            return '';
                        },
                    },
                },
            },
            series: [
                {
                    data: [22, 19, 30, 47, 32, 44, 34, 55, 41, 69],
                },
            ],
        };

        // unique visitors
        this.uniqueVisitor = {
            chart: {
                height: 360,
                type: 'bar',
                fontFamily: 'Nunito, sans-serif',
                toolbar: {
                    show: false,
                },
            },
            dataLabels: {
                enabled: false,
            },
            stroke: {
                width: 2,
                colors: ['transparent'],
            },
            colors: ['#0069ec'],
            dropShadow: {
                enabled: true,
                blur: 3,
                color: '#515365',
                opacity: 0.4,
            },
            plotOptions: {
                bar: {
                    horizontal: false,
                    columnWidth: '25%',
                    borderRadius: 9,
                    borderRadiusApplication: 'end',
                },
            },
            legend: {
                position: 'bottom',
                horizontalAlign: 'center',
                fontSize: '14px',
                itemMargin: {
                    horizontal: 8,
                    vertical: 8,
                },
            },
            grid: {
                borderColor: isDark ? '#191e3a' : '#e0e6ed',
                padding: {
                    left: 20,
                    right: 20,
                },
            },
            xaxis: {
                categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                axisBorder: {
                    show: true,
                    color: isDark ? '#3b3f5c' : '#e0e6ed',
                },
            },
            yaxis: {
                tickAmount: 6,
                opposite: isRtl ? true : false,
                labels: {
                    offsetX: isRtl ? -10 : 0,
                },
            },
            fill: {
                type: 'gradient',
                gradient: {
                    shade: isDark ? 'dark' : 'light',
                    type: 'vertical',
                    shadeIntensity: 0.3,
                    inverseColors: false,
                    opacityFrom: 1,
                    opacityTo: 0.8,
                    stops: [0, 100],
                },
            },
            tooltip: {
                marker: {
                    show: true,
                },
                y: {
                    formatter: (val: any) => {
                        return val;
                    },
                },
            },
            series: [
                {
                    name: 'Direct',
                    data: [58, 90, 55, 57, 56, 61, 100, 63, 60, 66,110, 63],
                },
                // {
                //     name: '',
                //     data: [],
                // },
               
            ],
        };

  

       
       
    }
}







 












