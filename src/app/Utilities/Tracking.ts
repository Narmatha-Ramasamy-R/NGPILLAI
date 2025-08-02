import { Component, ViewChild } from '@angular/core';
import { BookingServiceService } from '../services/booking-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { MasterServiceService } from '../services/master-service.service';
import { ReportServiceService } from '../services/report-service.service';
import { CustomerServiceService } from '../services/customer-service.service';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';


@Component({
    selector: 'app-tracking',
    templateUrl: './Tracking.html',
})
export class TrackingComponent {
  @ViewChild('searpop') searpop: any;
  @ViewChild('invpopup') invpopup: any;
  @ViewChild('remarkspopup') remarkspopup: any;
  @ViewChild('history') history: any;
  ctnCrntStatusTracking: any;
  cartonTracking: any;
  valForm: FormGroup;
  invoice_no: any;
  Invoice_status: any;
  Delivery_Area: any;
  sender_name: any;
  timelineAlt: any;
  receiver_name: any;
  sender_mobile: any;
  recevier_no: any;
  receiver_mobile: any;
  Delivery_State: any;
  receiver_address: any;
  c_transit: any;
  c_received: any;
  c_booked: any;
  c_delivered: any;
  w_transit: any;
  w_received: any;
  w_booked: any;
  w_delivered: any;
  d_transit: any;
  d_received: any;
  d_booked: any;
  d_delivered: any;
  remarks: any;

  ship_company_name: any;
  Clerance_Location: any;
  consignment_no: any;
  MAWB_No: any;

  cartonTrackingdate: any;
  deliverytracking: any;
  cartonSummary: any;
  ctn_status: any;

  invoiceTracking:any = {
    Invoice_no:"",
    Invoice_date: "",
    Country: "",
    Destination: "",
    Total_Ctn: "",
    Total_Wgt: "",
    transit_type_name: "",
    receiver_address: "",
    sender_name: "",
    sender_mobile: "",
    recevier_no: "",
    Delivery_State: ""
  }
  ctnCMTracking:any = {
    ship_company_name: "",
    Clerance_Location: "",
    consignment_no: "",
    MAWB_No: ""
  }
  item_inv: any;
  inv_id: any;
  refdataList: any;
  invRemarks: any;
  historyList: any;
  userid:any;
  constructor( public http: HttpClientModule, fb: FormBuilder,
    public router: Router,private excelService:ReportServiceService,
  private datep: DatePipe,public service: BookingServiceService, public service2: CustomerServiceService )  {
    const data:any=sessionStorage.getItem("log_data")
      this.userid = JSON.parse(data)
      // this.userid= JSON.parse(sessionStorage.getItem("log_data"))
    this.valForm = fb.group({
      'invoice_no': [null, Validators.required],
      'Invoice_status': [null],
      'Delivery_Area': [null],

      'carton_transit': [null],
      'carton_received': [null],
      'carton_booked': [null],
      'carton_delivered': [null],
      'weight_transit': [null],
      'weight_received': [null],
      'weight_booked': [null],
      'weight_delivered': [null],
      'date_transit': [null],
      'date_received': [null],
      'date_booked': [null],
      'date_delivered': [null],
    })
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
  submitForm(value: any) {
    this.service.getInvoiceTracking(value.invoice_no).subscribe(get_data => {
      if (get_data['data'].length > 1) {
        this.refdataList = get_data['data']
        this.invpopup.show()
      }
      else {
        this.invoiceTracking = get_data['data'][0];
        if (this.invoiceTracking == undefined || this.invoiceTracking == null) {
          this.coloredToast("danger","No Data Found")
          this.invoiceTracking = {
            Invoice_no:"",
            Invoice_date: "",
            Country: "",
            Destination: "",
            Total_Ctn: "",
            Total_Wgt: "",
            transit_type_name: "",
            receiver_address: "",
            sender_name: "",
            sender_mobile: "",
            recevier_no: "",
            Delivery_State: ""
          }
          this.ctnCMTracking = {
            ship_company_name: "",
            Clerance_Location: "",
            consignment_no: "",
            MAWB_No: ""
          }
          this.ctnCrntStatusTracking = []
          this.cartonTracking = []
          this.cartonTrackingdate = []
          this.cartonSummary = []
          this.deliverytracking = []
          this.sender_name = "";
          this.receiver_name = "";
          this.sender_mobile = "";
          this.receiver_mobile = "";
          this.Delivery_State = "";
          this.receiver_address = "";
          this.recevier_no = ""
        }
        else {
          this.get_refData(value.invoice_no)
        }
      }
    });
  }
  get_refData(invNO:any) {
    // this.invpopup.hide()
    this.service.getInvoiceTracking(invNO).subscribe(get_data => {
     
      this.invoiceTracking = get_data['data'][0];
      console.log(this.invoiceTracking)
      console.log("hi")
      this.inv_id = this.invoiceTracking['hawb_id']
      this.invRemarks = this.invoiceTracking['invoice_remarks']
      this.sender_name = this.invoiceTracking.sender_name
      this.sender_mobile = this.invoiceTracking.sender_mobile
      this.receiver_name = this.invoiceTracking['receiver_name']
      this.receiver_address = this.invoiceTracking.receiver_address
      this.recevier_no = this.invoiceTracking.recevier_no
      this.Delivery_State = this.invoiceTracking.Delivery_State
      this.valForm.controls['Invoice_status'].setValue(get_data['data'][0].Invoice_status)
      this.valForm.controls['Delivery_Area'].setValue(get_data['data'][0].Delivery_Area)

      invNO = this.invoiceTracking['Invoice_no']
      this.service.getCtnCmTracking(invNO).subscribe(get_data => {
        this.ctnCMTracking = get_data['data'];
        this.ship_company_name = this.ctnCMTracking[0].ship_company_name;
        this.Clerance_Location = this.ctnCMTracking[0].Clerance_Location;
        this.consignment_no = this.ctnCMTracking[0].consignment_no;
        this.MAWB_No = this.ctnCMTracking[0].MAWB_No;
        this.service.getCartonCurrentStatus(invNO).subscribe(get_data => {
          this.ctnCrntStatusTracking = get_data['data'];
          this.carton_summary(invNO,'1')
        });
      });
    });
  }

  carton_summary(invNO:any,ctnNo:any)
  {
    this.service.getCartonTracking(invNO, ctnNo).subscribe(get_data => {
      this.cartonTracking = get_data['data'];
      this.service.getCtnOprDate(invNO, ctnNo).subscribe(get_data => {
        this.cartonTrackingdate = get_data['data'];
          this.valForm.controls['date_transit'].setValue(get_data['data'][0]['transit_date'])
          this.valForm.controls['date_received'].setValue(get_data['data'][0]['received_date'])
          this.valForm.controls['date_booked'].setValue(get_data['data'][0]['booking_date'])
          this.valForm.controls['date_delivered'].setValue(get_data['data'][0]['delivery_date'])
          

        // this.d_transit = this.cartonTrackingdate[0].transit_date
        // this.d_booked = this.cartonTrackingdate[0].booking_date
        // this.d_delivered = this.cartonTrackingdate[0]['delivery_date']
        // this.d_received = this.cartonTrackingdate[0].received_date

        this.service.getCartonSummary(invNO).subscribe(get_data => {
          this.cartonSummary = get_data['data'];
          this.valForm.controls['carton_transit'].setValue(get_data['data'][0]['@transit_carton'])
          this.valForm.controls['carton_received'].setValue(get_data['data'][0]['receiving_count'])
          this.valForm.controls['carton_booked'].setValue(get_data['data'][0]['booked_count'])
          this.valForm.controls['carton_delivered'].setValue(get_data['data'][0]['v_delivered_carton'])
          this.valForm.controls['weight_transit'].setValue(get_data['data'][0]['@transit_weight'])
          this.valForm.controls['weight_received'].setValue(get_data['data'][0]['received_weight'])
          this.valForm.controls['weight_booked'].setValue(get_data['data'][0]['booked_weight'])
          this.valForm.controls['weight_delivered'].setValue(get_data['data'][0]['@delivered_weight'])

          
          // this.c_transit = this.cartonSummary[0]['@transit_weight']
          // this.c_received = this.cartonSummary[0]['receiving_count']
          // this.c_delivered = this.cartonSummary[0]['@delivered_carton']
          // this.c_booked = this.cartonSummary[0].booked_count
          // this.w_booked = this.cartonSummary[0]['booked_weight']
          // this.w_delivered = this.cartonSummary[0]['@delivered_weight']
          // this.w_received = this.cartonSummary[0]['@received_weight']
          // this.w_transit = this.cartonSummary[0]['@transit_weight']

          this.service.getDeliveryTracking(invNO, ctnNo).subscribe(get_data => {
            this.deliverytracking = get_data['data'];
          });
        });
      });
    });
  }

  edit(invoiceTracking:any) {
    this.service.getCartonTracking(this.valForm.value.invoice_no, invoiceTracking.Ctn_No).subscribe(get_data => {
      this.cartonTracking = get_data['data'];
    })
  }

  ngOnInit() { }

  itemView() {
    this.service.get_item_by_invoice(this.inv_id).subscribe(data => {
      this.item_inv = data['data']
      this.searpop.show()
    })
  }

  remarksView() {
    this.remarkspopup.show()
  }
  viewHistory()
  {
    this.service.get_track_history(this.userid.v_point_id).subscribe(res=>{
      this.historyList=res['data']
      this.history.show()
    })
  }


































  //   driver_name: string = '';
  //   public _sharedValue = '';
  
  //   get sharedValue(): string {
  //     return this._sharedValue;
  //   }
  
  //   set sharedValue(value: string) {
  //     this._sharedValue = value;
  //    }
  
  //   register:FormGroup;
  
  //   imageUrl = 'assets/images/3d-casual-life-delivery-boy-on-scooter.png';
     
  //   enteredDateTime: string = '';
  //   Origin:string='';
  //   Destination:string='';
  //   enteredReceiverDateTime:string='';
  //   enteredText=[]
  //   isPackedAnimated: boolean = false;
  //   isShippedAnimated: boolean = false;
  //   isDeliveredAnimated: boolean = false;
  //   insert: any;
  //   saveButtonDisabled=false;
  //   // main.component.ts
  
  // constructor(private service:BookingServiceService,private formBuilder:FormBuilder){
  //   this.register = formBuilder.group({
  //     'docketNo':[null],
  //     'bookingDate':[null],
  //     'origin':[null],
  //     'destination':[null],
  //     'shipmentStatus':[null],
  //     'deliveryDate':[null],
  //     'receiverName':[null],
      
        
  //   });
  //   this.data.forEach((item) => {
  //     this.register.get('docketNo')?.setValue(item.docketNo);
  //     this.register.get('bookingDate')?.setValue(item.bookingDate);
  //     this.register.get('origin')?.setValue(item.origin);
  //     this.register.get('destination')?.setValue(item.destination);
  //     this.register.get('shipmentStatus')?.setValue(item.shipmentStatus);
  //     this.register.get('deliveryDate')?.setValue(item.deliveryDate);
  //     this.register.get('receiverName')?.setValue(item.receiverName);
  
  //   });
     
  //   this.service.sharedValue$.subscribe((value: string) => {
  //     this.sharedValue = value;
  //   });
    
  // }
  
  //   ngOnInit(): void {
      
  //   }
   
     
  //   data: any[] = [];
  //   summaryProperties: string[] = [];
  
    insertData(){
  //   const payloadArray: string[] = [];
    
  //   payloadArray.push(this._sharedValue);

  //   this.service.insertData(payloadArray).subscribe((response: any) => {
      
  //     if (response.data[0].details && Array.isArray(response.data[0].details)) {
        
  //       this.data = response.data[0].details.map((item: any) => ({ origin: item.Origin, invoice_no: item.invoice_no, deliverydate: item.deliverydate, receivedby:item.receivedby ,drivername:item.driver_name,invoicedate:item.invoicedate, destination:item.wh_storage_location_name , shipmentstatus:item.current_status}));
  //       this.register.patchValue({
  //         'origin': this.data[0]?.origin || null,
  //         // Add other form controls and their corresponding values
  //         'docketNo': this.data[0]?.invoice_no,
  //         'bookingDate': this.data[0]?.invoicedate,
  //         'destination': this.data[0]?.destination,
  //         'shipmentStatus':this.data[0]?.shipmentstatus,
  //         'deliveryDate': this.data[0]?.deliverydate,
  //         'receiverName': this.data[0]?.receivedby,
  //         'drivername':this.data[0]?.driver_name,
          
  //       });
        
  //     } else {
  //       // Handle the case where details is undefined or not an array
  //       console.error('Invalid details in the response:', response.data[0].details);
  //       // You might want to set this.data to an empty array or handle it according to your requirements
  //       this.data = [];
  //     }
  //       if (payloadArray!= this.data[0]?.invoice_no) {
  //         this.openErrorDialog('');
  //       }
       
  //       const firstSummaryItem = response.data[0].summary[1]  ;
  
  //       if (firstSummaryItem && firstSummaryItem.driver_name) {
  //               this.driver_name = firstSummaryItem.driver_name;
  //           }
  
  //       this.data = response.data[0].summary.map((item: any) => {
  //         // Extract and store dynamically all properties from each summary item
  //         if (!this.summaryProperties.length) {
  //           this.summaryProperties = Object.keys(item);
  //         }
  //         // Return an object with all properties
  //         return item;
  //       });
        
        
  //   },
     
  // );
  
   }
  
  
  // private openErrorDialog(message: string): void {
  //   this.driver_name = '';  
  //   this.register.reset({
  //     docketNo: this._sharedValue,
  //     bookingDate: null,
  //     origin: null,
  //     destination: null,
  //     shipmentStatus: null,
  //     deliveryDate: null,
  //     receiverName: null,
  //   });
   
  // }
}
