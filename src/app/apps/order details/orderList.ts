import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import { ReportServiceService } from 'src/app/services/report-service.service';

import Swal from 'sweetalert2';

@Component({
    moduleId: module.id,
    templateUrl: './orderList.html',
   
})
export class OrderListComponent implements OnInit{
    table!: object;
    valForm!:FormGroup;
   
   
    details: any;
    dbMessage: any;
    country: any;

    searchSpin: boolean=false;

    @ViewChild('f_fromDate') f_fromDate !:ElementRef;
    @ViewChild('f_toDate') f_toDate!:ElementRef;
    btnn!: any;
  today_date: any;
  export_spin: boolean=false;
  btn_export: number=2;
 
 

    constructor(private service:BookingServiceService,private fb:FormBuilder,private reportService:ReportServiceService ){
     this.valForm=this.fb.group({
        'from_date':[null],
        'to_date':[null],
        'origin_country':[-1],
        'destination_country':[null]
     })

    }

      ngOnInit(): void {
        this.valForm.controls['destination_country'].setValue('-1')
       this.getCountryForOrderLIst();
       this.current_date();
       this.valForm.controls['from_date'].setValue(this.today_date);
       this.valForm.controls['to_date'].setValue(this.today_date)
      }
      current_date(){
       const dateObject=new Date();
      const date=String(dateObject.getDate()).padStart(2,'0');
      const month=String(dateObject.getMonth()+1).padStart(2,'0');
      const year=dateObject.getFullYear();
      //  console.log(date+'-'+month+'-'+year)
      this.today_date=`${year}-${month}-${date}`
       console.log(this.today_date)
      
      }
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

      getCountryForOrderLIst(){
        this.service.getCountryForOrderLIst().subscribe(data=>{
          this.country=data['data']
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

        
         else if(data['code']!="200"){
          this.coloredToast('danger','failed')
         }

         this.searchSpin=false;
         this.btnn='2'

        // for(let data of this.details){
        //     console.log(data)
        // }
        },error=>{
          this.coloredToast('danger',error)
        })
      }
      this.searchSpin=false;
      this.btnn='2'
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
    export() {
     this. export_spin=true;
     this. btn_export=1;
        if (this.details == null || this.details == undefined || this.details.length == 0) {
         
          this.coloredToast('danger','No Bill here!')
        } else {
          this.reportService.exportAsExcelFile(this.details, 'orderList');
        }
        this. export_spin=false;
        this. btn_export=2;
      }

    
}
