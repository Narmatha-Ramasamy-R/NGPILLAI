import { Component, ElementRef, OnChanges, OnInit, SimpleChanges, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { error } from 'console';
import { BookingServiceService } from 'src/app/services/booking-service.service';
import { json } from 'stream/consumers';
import Swal from 'sweetalert2';


@Component({
    moduleId: module.id,
    templateUrl: './orderAssignment.html',
   
})
export class OrderAssignmentComponent implements OnInit{
    valForm!:FormGroup;
    orderAssigned!: any;
  orderAssignedBranch: any;
 
  orderAssignedBasedOnBranch: any;
  senderReceiverDetals: any;
  filteredOrders!: any[];
  rowFilter: any;
  branchFilter: any;
  pickupFilter: any;
  selectedRowIndex!: number;
  selectedRowIndexTwo!: number;
  Country!: any;
  branch!: any;
  updateDetails!: object;
  currentTimeSales!: any;
  currentDate!: any;
  currentDateTime!: any;
  userDetails!: any;

  btnn:any=1;
  btnNonAssign:any=1;

  assignSpin:boolean=false;
  nonAssignSpin:boolean=false;


  @ViewChild('f_branchName') f_branchName!:ElementRef;
  @ViewChild('f_orderNo') f_orderNo!:ElementRef

    constructor(private service:BookingServiceService, private fb:FormBuilder){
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
        'assignedRemarks':[null],
        'order_assigned_other_remarks':[null],
        'branchId':[null]
        

        
      })

      var data:any=sessionStorage.getItem('log_data');
      this.userDetails=JSON.parse(data)
      console.log(this.userDetails)
    }
    ngOnInit(): void {
      this.Time();
      setInterval(() => {
       this.Time(); // Update time every second
     }, 1000);
     
     
      this.getOrderAssigned_first_table();
      // this.getOrderAssignedBranch();
      this.getCountryForOrderAssigned();
      this.getBranchForOrderAssigned();
      this.getOrderAssignedBranch();
      this.pickupFilter=[]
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
    getOrderAssigned_first_table() {
      this.service.getOrderAssigned_first_table(1,1).subscribe(data => {
        this.orderAssigned = data['data'];
        this.rowFilter=this.orderAssigned
        this.filteredOrders = [...this.orderAssigned]; // Copy the original array
      });
    }
  
    getCountryForOrderAssigned(){
      this.service.getCountryForOrderAssigned().subscribe(data=>{
       this.Country=data['data'];
       console.log( this.Country)
      })

    }

    getBranchForOrderAssigned(){
      this.service.getBranchForOrderAssigned().subscribe(data=>{
        this.branch=data['data'];
      })
    }
    // Function to filter orders based on order number or pickup_id
    // filterOrders(event: Event): void {
    //   const searchTerm = (event.target as HTMLInputElement).value.toLowerCase(); // Cast event.target to HTMLInputElement
    //   console.log("hi dd")
    //   console.log(searchTerm)
    //   if (!searchTerm) {
    //     // this.filteredOrders = [...this.orderAssigned]; // If no input, show all orders
    //     // return;
    //     this.getOrderAssigned();
    //   }
    //   this.filteredOrders = this.orderAssigned.filter((order: any) => // Specify the type of 'order' as 'any'
    //     order.pickup_id.toLowerCase().includes(searchTerm)
    //   );
    //   console.log(this.filteredOrders)
    //   this.orderAssigned= this.filteredOrders;
    // }
    updatefilter(event:Event) {
      const val = (event.target as HTMLInputElement).value.toLowerCase();
      const temp = this.orderAssigned.filter(function (data2:any) {
        return data2.pickup_id.toLowerCase().indexOf(val) !== -1 || !val;
    
      });
      this.rowFilter = temp;
      
    }

   

    getOrderAssignedBranch(){
      this.service.getOrderAssigned_first_table(2,1).subscribe(data=>{
        this.orderAssignedBranch=data['data'];
        this.branchFilter =this.orderAssignedBranch;
        console.log(this.branchFilter)
      })
    }

    updatefilterBranch(event:Event){
      const val = (event.target as HTMLInputElement).value.toLowerCase();
      const temp = this.orderAssignedBranch.filter(function (data2:any) {
        return data2.sender_branch_name.toLowerCase().indexOf(val) !== -1 || !val;
       
      });
      this.branchFilter = temp;
     }

    callTable(value:any,index:number){
        this.selectedRowIndexTwo=index;
        // this.btnn='1'
        this.service.getOrderAssigned_first_table(3,value).subscribe(data=>{
          this.orderAssignedBasedOnBranch=data['data'];
          this.pickupFilter= this.orderAssignedBasedOnBranch
        })
    }
     
    updatefilterBranchTwo(event:Event){
      const val = (event.target as HTMLInputElement).value.toLowerCase();
      const temp = this.orderAssignedBasedOnBranch.filter(function (data2:any) {
        return data2.pickup_id.toLowerCase().indexOf(val) !== -1 || !val;
       
      });
      this.pickupFilter = temp;
     }

    getSenderReceiverSDetails(value:any, index: number){
      this.selectedRowIndex = index;
      this.btnn='2';
      this.btnNonAssign='1';
       this.service.getSenderReceiverSDetails(value).subscribe(data=>{
        this.senderReceiverDetals=data['data'];
        console.log( this.senderReceiverDetals);
        console.log('fdsfsd')
        console.log(this.senderReceiverDetals[0].order_id)
        console.log('gggg')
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
        this.valForm.controls['sender_name'].setValue(this.senderReceiverDetals[0].sender_name)
       
        
       })
    }

    getSenderReceiverSDetailsTwo(value:any, index: number){
      this.selectedRowIndex = index;
      this.btnNonAssign='2';
      this.btnn='1'
       this.service.getSenderReceiverSDetails(value).subscribe(data=>{
        this.senderReceiverDetals=data['data'];
        console.log( this.senderReceiverDetals);
        console.log('fdsfsd')
        console.log(this.senderReceiverDetals[0].order_id)
        console.log('gggg')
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
        this.valForm.controls['sender_name'].setValue(this.senderReceiverDetals[0].sender_name)
       
        
       })
    }

  updateAssigned(){
    
   
    console.log(this.currentDateTime)
    console.log(this.valForm.value.branchId)
    this.updateDetails={
    
      "orderNo":this.valForm.value.order_id,
      "branchId":this.valForm.value.branchId,
      // "assignedBy":this.userDetails.v_user_id,
      "assignedBy":this.userDetails.v_point_id,
      "date":this.currentDateTime,
      "assignedRemarks":this.valForm.value.assignedRemarks,
      "order_assigned_other_remarks":this.valForm.value.order_assigned_other_remarks,
       "flag":"1"

    }

    if(this.valForm.value.branchId=='' || this.valForm.value.branchId==null || this.valForm.value.branchId==undefined){
      this.coloredToast('warning','select origin branch')
     this.f_branchName.nativeElement.focus();
    }

    else{
      this.assignSpin=true;
      this.btnn='1'
      this.service.updateAssigned(this.updateDetails).subscribe(data=>{
        console.log(data)
       

        if(data['code']=="200"){
          this.coloredToast('success','Updated Successfully');
        }
     
        else{
          this.coloredToast('danger','failed')
        }
      // this.getOrderAssigned_first_table();
      // this.getOrderAssignedBranch();

      this.assignSpin=false;
      // this.btnn='2'
      // this.btnNonAssign='2'
      this.btnn='1'
      this.ngOnInit();
       
        this.valForm.reset();
      },error=>{
        this.coloredToast('danger',error)

      })

     
    }

   
    // this.getOrderAssignedBranch(this.valForm.value.branchId);
    this.assignSpin=false;
      // this.btnn='2'
      // this.btnNonAssign='2'
      this.btnn='1'
    
  }
  
  updateNonAssign(){
    this.nonAssignSpin=true;
    this.updateDetails={
    
      "orderNo":this.valForm.value.order_id,
      "branchId":"-1",
      // "assignedBy":this.userDetails.v_user_id,
      "assignedBy":"-1",
      "date":this.currentDateTime,
      "assignedRemarks":"-1",
      "order_assigned_other_remarks":"-1",
       "flag":"2"

    }

   this.service.updateAssigned( this.updateDetails).subscribe(data=>{
    console.log(data)
       

    if(data['code']=="200"){
      this.coloredToast('success','Updated Successfully');
    }
    
    else{
      this.coloredToast('danger','failed')
    }
    this.getOrderAssigned_first_table();
    this.getOrderAssignedBranch();
    this.btnNonAssign='1'
    this.nonAssignSpin=false;
    this.service.getOrderAssigned_first_table(3,this.userDetails.point_id).subscribe(data=>{
      this.orderAssignedBasedOnBranch=data['data'];
      this.pickupFilter= this.orderAssignedBasedOnBranch
    })
    this.valForm.reset();
   },error=>{

    this.coloredToast('danger',error)
   })

   this.btnNonAssign='1'
   this.nonAssignSpin=false;
  }


}
