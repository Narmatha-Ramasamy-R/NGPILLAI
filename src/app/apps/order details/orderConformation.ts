import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { error } from 'console';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import Swal from 'sweetalert2';


@Component({
    moduleId: module.id,
    templateUrl: './orderConformation.html',
   
})
export class OrderConformationComponent implements OnInit {
    userDetails: any;
    table_one: any;
    table_two: any;
    selected_row_index_one!: number;
    selected_row_index_two!: number;
    valForm!:FormGroup;
    senderReceiverDetails_one: any;
   
    pickupFilter: any;

    constructor(private service:BookingServiceService, private fb:FormBuilder ){
        var data:any=sessionStorage.getItem('log_data');
        this.userDetails=JSON.parse(data);

        this.valForm=this.fb.group({
            'order_id':[null],
            'origin_country_name':[null],
            'sender_branch_name':[null],

            'sender_contact_no':[null],
            'total_pcs':[null],
            'shipper_details':[null],

            'sender_name':[null],
            'destination_country_name':[null],
            'des_loc':[null],
            'total_wgt':[null],
            'consignee_details':[null],
            'receiver_contact_no':[null],
            'alloted_remarks':[null],
          
        })

    }
    ngOnInit()  {
        this.get_conformation_table_one();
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
    get_conformation_table_one(){
            this.service.get_conformation(this.userDetails.v_point_id,this.userDetails.v_user_id,1).subscribe(data=>{
                console.log(data['data'])
                this.table_one=data['data']
            },error=>{
                this.coloredToast('danger',error)
            })
        
    }

    get_conformation_table_two(index:number){
        this.selected_row_index_one=index;
        this.service.get_conformation(this.userDetails.v_point_id,this.userDetails.v_user_id,2).subscribe(data=>{
            console.log(data['data'])
            this.table_two=data['data'];
           this. pickupFilter=this.table_two;
        },error=>{
             this.coloredToast('danger',error)
        })
    }

    updatefilterpickupId(event:Event){
        const val = (event.target as HTMLInputElement).value.toLowerCase();
        const temp = this.table_two.filter(function (data2:any) {
          return data2.pickup_id.toLowerCase().indexOf(val) !== -1 || !val;
         
        });
        this.pickupFilter = temp;
       }
    getSenderReceiverSDetails(pickup_id:any,index:number){
        this.selected_row_index_two=index;
        this.service.getSenderReceiverSDetails(pickup_id).subscribe(data=>{
            console.log(data['data'])
            this.senderReceiverDetails_one=data['data'];
            this.valForm.controls['order_id'].setValue( this.senderReceiverDetails_one[0].order_id);
            this.valForm.controls['origin_country_name'].setValue( this.senderReceiverDetails_one[0].origin_country_name);
            this.valForm.controls['sender_branch_name'].setValue( this.senderReceiverDetails_one[0].sender_branch_name);
            this.valForm.controls['sender_contact_no'].setValue( this.senderReceiverDetails_one[0].sender_contact_no);
            this.valForm.controls['total_pcs'].setValue( this.senderReceiverDetails_one[0].total_pcs);
            this.valForm.controls['shipper_details'].setValue( this.senderReceiverDetails_one[0].shipper_details);
            this.valForm.controls['sender_name'].setValue( this.senderReceiverDetails_one[0].sender_name);
            this.valForm.controls['destination_country_name'].setValue( this.senderReceiverDetails_one[0].destination_country_name);
            this.valForm.controls['des_loc'].setValue( this.senderReceiverDetails_one[0].des_loc);

            this.valForm.controls['total_wgt'].setValue( this.senderReceiverDetails_one[0].total_wgt);
            this.valForm.controls['consignee_details'].setValue( this.senderReceiverDetails_one[0].consignee_details);
            this.valForm.controls['receiver_contact_no'].setValue( this.senderReceiverDetails_one[0].receiver_contact_no);
            this.valForm.controls['alloted_remarks'].setValue( this.senderReceiverDetails_one[0].alloted_remarks);
           
            
        },error=>{
            this.coloredToast('danger',error)
        })
    }
    
}
