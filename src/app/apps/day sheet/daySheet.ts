import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { error } from 'console';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import Swal from 'sweetalert2';




@Component({
    moduleId: module.id,
    templateUrl: './daySheet.html',
   
})
export class DaySheetComponent implements OnInit {
    valForm!:FormGroup;
    userDetails: any;
    expense_table: any;
    saveSpin:boolean=false;
    btn:any


    @ViewChild('f_expense_type')f_expense_type!:ElementRef;
    @ViewChild('f_expense_name')f_expense_name!:ElementRef;
    @ViewChild('f_payBy')f_payBy!:ElementRef;
    @ViewChild('f_payTo')f_payTo!:ElementRef;
    @ViewChild('f_remarks')f_remarks!:ElementRef;
    @ViewChild('f_amount')f_amount!:ElementRef;
  currentDateTime: any;

    constructor(private service:BookingServiceService,private fb:FormBuilder){

        var data:any=sessionStorage.getItem('log_data');
        this.userDetails=JSON.parse(data)

        
       
      this.valForm=fb.group({
        "expense_name":[null, Validators.required],
        "point_id":this.userDetails.v_point_id,
        "created_by":this.userDetails.v_user_id,
        "remarks":[null],
        "expense_amount":[null,Validators.required],
        "expense_pay_by":[null,Validators.required],
        "expense_pay_to":[null,Validators.required],
        "exp_type":[null, Validators.required],
        "tranction_type":'1'
    
      })

      
    }

    ngOnInit()  {
        this.get_expense();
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

    insert_expense(value:any){
      for (let c in this.valForm.controls) {
        this.valForm.controls[c].markAsTouched();
      }
        if(this.valForm.value.exp_type=='' ||this.valForm.value.exp_type==null ||this.valForm.value.exp_type==undefined){
           this.coloredToast('warning','Select Expense type')
           this.f_expense_type.nativeElement.focus();
        }

        else if(this.valForm.value.expense_name=='' ||this.valForm.value.expense_name==null ||this.valForm.value.expense_name==undefined){
            this.coloredToast('warning','fill Expense Name')
            this.f_expense_name.nativeElement.focus();
        }
        else if(this.valForm.value.expense_pay_by=='' ||this.valForm.value.expense_pay_by==null ||this.valForm.value.expense_pay_by==undefined){
            this.coloredToast('warning','fill Pay By')
            this.f_payBy.nativeElement.focus();
        }
        else if(this.valForm.value.expense_pay_to=='' ||this.valForm.value.expense_pay_to==null ||this.valForm.value.expense_pay_to==undefined){
            this.coloredToast('warning','fill Pay To')
            this.f_payTo.nativeElement.focus();
        }
        // else if(this.valForm.value.remarks=='' ||this.valForm.value.remarks==null ||this.valForm.value.remarks==undefined){
        //     this.coloredToast('warning','fill Remarks')
        //     this.f_remarks.nativeElement.focus();
        // }
        else if(this.valForm.value.expense_amount=='' ||this.valForm.value.expense_amount==null ||this.valForm.value.expense_amount==undefined){
            this.coloredToast('warning','fill Expense Amount');
            this.f_amount.nativeElement.focus();
        }
        else{
            this.saveSpin=true;
            this.btn=1;
            this.service.insert_expense(value).subscribe(data=>{
               
                console.log(data)
                if(data['code']=="200"){
                    this.coloredToast('success','Updated Successfully');
                   
                  }
                 
                  else{
                    this.coloredToast('danger','failed')
                  }
                  this.saveSpin=false;
                  this.btn=2;
                  this.get_expense();
                  this.valForm.reset();
                  this.valForm.controls['point_id'].setValue(this.userDetails.v_point_id);
                  this.valForm.controls['created_by'].setValue(this.userDetails.v_user_id);
                  this.valForm.controls['tranction_type'].setValue('1');
            },error=>{
              this.coloredToast('danger',error)
            })
        }

        this.saveSpin=false;
        this.btn=2;
       
    }

    get_expense(){
        this.service.get_expense(this.userDetails.v_point_id).subscribe(data=>{
            this.expense_table=data['data'];
            console.log(this.expense_table)
            console.log(this.expense_table[0].expense_name)

        })
    }
}
