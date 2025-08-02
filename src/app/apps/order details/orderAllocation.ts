import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { er } from '@fullcalendar/core/internal-common';
import { error } from 'console';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import Swal from 'sweetalert2';

@Component({
    moduleId: module.id,
    templateUrl: './orderAllocation.html',
   
})
export class OrderAllocationComponent implements OnInit {
  valForm!:FormGroup;
    orderAllocation: any;
    OrderAllocationBranch: any;
    searchType:any;
    orderAllocationFirstTable: any;
  senderReceiverDetals: any;
  pickupFilter: any;
  pickUpFilterTwo: any;
  branchFilterValue: any;
  hightLightRow!: number;
  selectedRow!: number;
  currentTimeSales!: any;
  currentDate!: any;
  currentDateTime!: any;
  updateDetails!:object;
  userDetails: any;
  isPickup!: boolean;
  isDrop!: boolean;
  
  isAgent!: boolean;
  employee!: any;
  agentName!: any;
  AllocationType: any;
  allocateSpin:boolean=false;
  nonAssignSpin:boolean=false;
  btnn:any=1;
  btn_nonAssign:any=1;

    constructor(private service:BookingServiceService,private fb:FormBuilder){


      var data:any=sessionStorage.getItem('log_data');
      console.log(JSON.parse(data))
     this. userDetails=JSON.parse(data);
      this.valForm=this.fb.group({
        'order_id':[null],
        'origin_country_name':[null],
        'sender_branch_name':[null],
       
        'total_pcs':[null],
        'shipper_details':[null],
        'sender_name':[null],
        'sender_contact_no':[null],
        'destination_country_name':[null],
        'des_loc':[null],
        'total_wgt':[null],
        'consignee_details':[null],
        'receiver_contact_no':[null],
        'allocatedRemarks':[null],
        'pickup_request_alloted_other_remarks':[null],
        'allocation_type':[null],
        'allocated_to':[null],
        'remarks':[null],
        'other_remarks':[null]
        // '':[null]
      })
    }
   
    ngOnInit(): void {
      this.Time();
      setInterval(() => {
       this.Time(); // Update time every second
     }, 1000);
      //  this. getOrderAllocation();
      this.pickUpFilterTwo=[];
      this.searchType='pickup';
    
       this. getOrderAllocationFirstTable();
       this.getOrderAllocationBasedOnPickup();
      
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

    
    getOrderAllocationFirstTable(){
        this.service.getOrderAllocationFirstTable(1,1,this.userDetails.v_point_id,1).subscribe(data=>{
          this.orderAllocationFirstTable = data['data']
          this.pickupFilter = this.orderAllocationFirstTable;
        },error=>{
          this.coloredToast('danger',error)
        })
       
        
    }

    updatefilterpickupId(event:Event){
      const val = (event.target as HTMLInputElement).value.toLowerCase();
      const temp = this.orderAllocationFirstTable.filter(function (data2:any) {
        return data2.pickup_id.toLowerCase().indexOf(val) !== -1 || !val;
       
      });
      this.pickupFilter = temp;
     }
     getOrderAllocation_ThirdTable(allocationType:any,index:number){
     
      console.log('hi123')
      console.log(this.OrderAllocationBranch)
      console.log(this.OrderAllocationBranch[0].pickup_staff_id)
      this.hightLightRow=index;
      if(allocationType=='pickup'){
        this.service.getOrderAllocation_ThirdTable(3,this.userDetails.v_point_id,allocationType,this.OrderAllocationBranch[0].pickup_staff_id).subscribe(data=>{
          this.orderAllocation=data['data'];
          this.pickUpFilterTwo= this.orderAllocation
        },error=>{
          this.coloredToast('danger',error)
        })
      }
      else if(allocationType=='agent'){
        this.service.getOrderAllocation_ThirdTable(5,this.userDetails.v_point_id,allocationType,this.OrderAllocationBranch[0].pickup_staff_id).subscribe(data=>{
          this.orderAllocation=data['data'];
          this.pickUpFilterTwo= this.orderAllocation
        },error=>{
          this.coloredToast('danger',error)
        })
      }
     
    }
    filterPickupIdTwo(event:Event){
     const  val=(event.target as HTMLInputElement).value.toLowerCase();
     const temp=this.orderAllocation.filter(function(data2:any){
      return data2.pickup_id.toLowerCase().indexOf(val) !==-1 || !val;
     })
    this. pickUpFilterTwo=temp;
    }
    getOrderAllocationBasedOnPickup(){
      this.branchFilterValue=[]
    this.service.getOrderAllocationFirstTable(2,'pickup',this.userDetails.v_point_id,1).subscribe(data=>{
        this.OrderAllocationBranch=data['data'];
        console.log(this.OrderAllocationBranch[0].allocation_type)
        this.AllocationType=this.OrderAllocationBranch[0].allocation_type
        this.branchFilterValue=this.OrderAllocationBranch;
    },error=>{
      this.coloredToast('danger',error)
    })
    }

    getOrderAllocationBasedOnDrop(){
      this.branchFilterValue=[]
      console.log( this.OrderAllocationBranch)
      console.log( 'OrderAllocationBranch')
      this.service.getOrderAllocationFirstTable(2,'drop',this.userDetails.v_point_id,1).subscribe(data=>{
        this.OrderAllocationBranch=data['data'];
        this.AllocationType=this.OrderAllocationBranch[0].allocation_type
        this.branchFilterValue=this.OrderAllocationBranch;

      },error=>{
        this.coloredToast('danger',error)
      })
    }

    getOrderAllocationBasedOnAgent(){
      this.branchFilterValue=[]
      this.service.getOrderAllocationFirstTable(4,'agent',this.userDetails.v_point_id,1).subscribe(data=>{
        this.OrderAllocationBranch=data['data'];
        this.AllocationType=this.OrderAllocationBranch[0].allocation_type
        this.branchFilterValue=this.OrderAllocationBranch;
      },error=>{
        this.coloredToast('danger',error)
      })
    }

    branchFilter(event:Event){
    const val= (event.target as HTMLInputElement).value.toLowerCase()
    const temp=this.OrderAllocationBranch.filter(function(data2:any){
       return  data2.sender_branch_name.toLowerCase().indexOf(val) !==-1 || !val;
    })
   this.branchFilterValue=temp;
    }
    getSenderReceiverSDetails1(value:any,index:number){
      this.btnn=2;
      this.btn_nonAssign=1;
      this.selectedRow=index;
      this.service.getSenderReceiverSDetails(value).subscribe(data=>{
       this.senderReceiverDetals=data['data'];
       console.log(this.senderReceiverDetals[0].order_id)
       this.valForm.controls['order_id'].setValue(this.senderReceiverDetals[0].order_id);
       this.valForm.controls['origin_country_name'].setValue(this.senderReceiverDetals[0].origin_country_name);
       this.valForm.controls['sender_branch_name'].setValue(this.senderReceiverDetals[0].sender_branch_name);
       this.valForm.controls['total_pcs'].setValue(this.senderReceiverDetals[0].total_pcs);
       this.valForm.controls['shipper_details'].setValue(this.senderReceiverDetals[0].shipper_details);
       this.valForm.controls['sender_contact_no'].setValue(this.senderReceiverDetals[0].sender_contact_no);
       this.valForm.controls['destination_country_name'].setValue(this.senderReceiverDetals[0].destination_country_name);
       this.valForm.controls['des_loc'].setValue(this.senderReceiverDetals[0].des_loc);
       this.valForm.controls['total_wgt'].setValue(this.senderReceiverDetals[0].total_wgt); 
       this.valForm.controls['consignee_details'].setValue(this.senderReceiverDetals[0].consignee_details); 
       this.valForm.controls['receiver_contact_no'].setValue(this.senderReceiverDetals[0].receiver_contact_no);
       this.valForm.controls['sender_name'].setValue(this.senderReceiverDetals[0].sender_name);
       this.valForm.controls['remarks'].setValue(this.senderReceiverDetals[0].assigned_remarks);
       
      },error=>{
        this.coloredToast('danger',error)
      })
   }

   getSenderReceiverSDetails2(value:any,index:number){
    this.btn_nonAssign=2;
    this.btnn=1;
    this.selectedRow=index;
    this.service.getSenderReceiverSDetails(value).subscribe(data=>{
     this.senderReceiverDetals=data['data'];
     console.log(this.senderReceiverDetals[0].order_id)
     this.valForm.controls['order_id'].setValue(this.senderReceiverDetals[0].order_id);
     this.valForm.controls['origin_country_name'].setValue(this.senderReceiverDetals[0].origin_country_name);
     this.valForm.controls['sender_branch_name'].setValue(this.senderReceiverDetals[0].sender_branch_name);
     this.valForm.controls['total_pcs'].setValue(this.senderReceiverDetals[0].total_pcs);
     this.valForm.controls['shipper_details'].setValue(this.senderReceiverDetals[0].shipper_details);
     this.valForm.controls['sender_contact_no'].setValue(this.senderReceiverDetals[0].sender_contact_no);
     this.valForm.controls['destination_country_name'].setValue(this.senderReceiverDetals[0].destination_country_name);
     this.valForm.controls['des_loc'].setValue(this.senderReceiverDetals[0].des_loc);
     this.valForm.controls['total_wgt'].setValue(this.senderReceiverDetals[0].total_wgt); 
     this.valForm.controls['consignee_details'].setValue(this.senderReceiverDetals[0].consignee_details); 
     this.valForm.controls['receiver_contact_no'].setValue(this.senderReceiverDetals[0].receiver_contact_no);
     this.valForm.controls['sender_name'].setValue(this.senderReceiverDetals[0].sender_name);
     this.valForm.controls['remarks'].setValue(this.senderReceiverDetals[0].assigned_remarks);
     
    },error=>{
      this.coloredToast('danger',error)
    })
 }

   Time(){
    const now: Date = new Date();
    const year: string = now.getFullYear().toString();
    const month: string = (now.getMonth() + 1).toString().padStart(2, '0');
    const day: string = now.getDate().toString().padStart(2, '0');

    const hours: string = now.getHours().toString().padStart(2, '0');
    const minutes: string = now.getMinutes().toString().padStart(2, '0');
    const seconds: string = now.getSeconds().toString().padStart(2, '0');
    
    this.currentTimeSales = `${hours}:${minutes}:${seconds}`;
    this.currentDate=`${year}-${month}-${day}`
    
   this.currentDateTime=this.currentDate+" "+ this.currentTimeSales
  //  console.log(this.currentDateTime)
 
    
    
  }
  
  
  updateAllocation(){

    this.updateDetails={
      "orderNo":this.orderAllocationFirstTable[0].pickup_id,
      "allocated_to":this.valForm.value.allocated_to,
      "allocatedBy":this.userDetails.v_point_id,
      "date":this.currentDateTime,
      "allocatedRemarks":this.valForm.value.allocatedRemarks,
      "pickup_request_alloted_other_remarks":this.valForm.value.pickup_request_alloted_other_remarks,
      "allocation_type":this.valForm.value.allocation_type,
        "flag":"1"

  
    }

    if(this.valForm.value.allocation_type=='' || this.valForm.value.allocation_type==null || this.valForm.value.allocation_type==undefined){
      this.coloredToast('warning','Select Pickup Type');
    }

    else if(this.valForm.value.allocated_to=='' || this.valForm.value.allocated_to==null || this.valForm.value.allocated_to==undefined){
       this.coloredToast('warning','Select Employee')
    }
    else{
      this.allocateSpin=true;
      this.service.updateAllocation(this.updateDetails).subscribe(data=>{
        console.log(data)
        if(data['code']=='200'){
          this.coloredToast('success','Updated Successfully');
          this.btnn=1;
          this.valForm.reset();

        }
        else{
          this.coloredToast('danger','Failed')
        }
       
       this.refreshAllocatedPickUp(this.valForm.value.allocation_type);
      //  this. getOrderAllocationFirstTable();
      // this. getOrderAllocationBasedOnPickup();
      // this.getOrderAllocationBasedOnDrop();
      // this.getOrderAllocationBasedOnAgent();
      this.pickUpFilterTwo=[]
      // this.allocateSpin=false;
      // this.btnn=1;
      this.ngOnInit();
      },error=>{
        this.coloredToast('danger',error)
      })
    }
    this.allocateSpin=false;
   
   
  }

  updateAllocation_non_assign(){
    this.nonAssignSpin=true;
    this.updateDetails={
      "orderNo":this.senderReceiverDetals[0].order_id,
      "allocated_to":-1,
      "allocatedBy":-1,
      "date":this.currentDateTime,
      "allocatedRemarks":-1,
      "pickup_request_alloted_other_remarks":-1,
      "allocation_type":this.AllocationType,
        "flag":"2"

  
    }

   
      this.service.updateAllocation(this.updateDetails).subscribe(data=>{
        console.log(data)
        if(data['code']=='200'){
          this.coloredToast('success','Updated Successfully');
          this.valForm.reset();
        }
        else{
          this.coloredToast('danger','Failed')
        }
       this.refreshAllocatedPickUp(this.valForm.value.allocation_type);
     
      this.pickUpFilterTwo=[];
      this.nonAssignSpin=false;
      this.btn_nonAssign=1;
      // this. getOrderAllocationFirstTable();
      // this. getOrderAllocationBasedOnPickup();
      // this.getOrderAllocationBasedOnDrop();
      // this.getOrderAllocationBasedOnAgent();
      this.ngOnInit();
     
      } ,error=>{
        this.coloredToast('danger',error)
      })
      this.nonAssignSpin=false;
      this.btn_nonAssign=1;
  }

  designBasedOnAllocationType(value:any){
   if(value=="pickup"){
      this.isPickup=true;
      this.isDrop=false;
      this.isAgent=false;
     this. getEmployeeNameForAllocation()
      
   }
   else if(value=="drop"){
    this.isPickup=false;
    this.isAgent=false;
      this.isDrop=true;
   }
   else if(value=="agent"){
    this.isAgent=true;
    this.isPickup=false;
    this.isDrop=false;
    this.getAgentForAllocation()
  }
  
  
  }

  getEmployeeNameForAllocation(){
    this.service.getEmployeeNameForAllocation().subscribe(data=>{
      this.employee=data['data'];
    })
  }

  getAgentForAllocation(){
    this.service.getAgentForAllocation().subscribe(data=>{
      this.agentName=data['data']
    })
  }

  refreshAllocatedPickUp(allocationType:any){
    this.service.refreshAllocatedPickUp(allocationType).subscribe(data=>{
      console.log('hi')
      console.log(data)
      console.log('hi')
    })
  }

}


