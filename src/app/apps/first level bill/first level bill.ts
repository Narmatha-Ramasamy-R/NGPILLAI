import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators,FormControl} from '@angular/forms';
import { FirstLevelBillingService} from 'src/app/services/firstlevelbilling.service';
import Swal from 'sweetalert2';
@Component({
    moduleId: module.id,
    templateUrl: './first level bill.html',
  })
  export class FirstLevelBillComponent {
    Formmodal!: FormGroup;
    Formdata!: FormGroup;
    Forms!: FormGroup;
    Formweight!: FormGroup;
    Formdetails!: FormGroup;
    isJobnoReadOnly = true;
    //tableData: any[] = [];
    datas: any[] = [];
    paymenttype: any[] = [];
    options: any[] = [];
    paidtype: any[] = [];
    vouchertype: any[] = [];
    option: any[] = [];
    method: any[] = [];
    billType = '-1';
    billData: any;
    consignmentId:any;
    filteredData: any[] = [];
    searchText: string = '';
    jobNumber: string = '';
    isButtonDisabled= true;
    //selectedSection: string = '';
    isHeaderChecked = false;
   @ViewChild('billfromDetailsModal', { static: false }) billModal!: ElementRef;
  customerdata: any;

   constructor(private fb: FormBuilder,
     private service: FirstLevelBillingService
   ) { 
    this.Formmodal = this.fb.group({
      consignmentId: [''] // Form control for input field
    });
   }

    // @ViewChild('job') job!: ElementRef;
    // @ViewChild('importer') importer!: ElementRef;
    // @ViewChild('jobno') jobno!: ElementRef;
    // @ViewChild('billname') billname!: ElementRef;
    // @ViewChild('no') no!: ElementRef;
    // @ViewChild('payment') payment!: ElementRef;
    // @ViewChild('billpaid') billpaid!: ElementRef;
    // @ViewChild('type') type!: ElementRef;
    // @ViewChild('voucher') voucher!: ElementRef;
    // @ViewChild('paid') paid!: ElementRef;
    // @ViewChild('print') print!: ElementRef;
    // @ViewChild('amount') amount!: ElementRef;
    // @ViewChild('remarks') remarks!: ElementRef;
    // @ViewChild('save') save!: ElementRef;
    // @ViewChild('update') update!: ElementRef;
    // @ViewChild('delete') delete!: ElementRef;
    // @ViewChild('refresh') refresh!: ElementRef;
    // @ViewChild('entry') entry!: ElementRef;
    // @ViewChild('from') from!: ElementRef;
    // @ViewChild('verified') verified!: ElementRef;
    // @ViewChild('un') un!: ElementRef;
    // @ViewChild('gst') gst!: ElementRef;
    // @ViewChild('view') view!: ElementRef;
    ngOnInit(): void {
      this.Formmodal = this.fb.group({
        voucher: [new Date().toISOString().split('T')[0], Validators.required],
        consignmentId: new FormControl('', Validators.required),
        job: [''] ,
        importer: [''],
        billName: [''],
        paymentType: [''],
        paymentVoucharNo : [''],
        billPaidBy: [''],
        voucherType: [''],
        billPaidDate: [''],
        billPaidTo: [''],
        printedType: [''],
        billAmount: [''],
        remarks:[''],
        billId:[''],
        gstprcnt:['']
       
      });




      this.Formdata = this.fb.group({
        voucher: [new Date().toISOString().split('T')[0], Validators.required],
        jobno: new FormControl('', Validators.required),
        consignmentNumber: [''] ,
        wayBillNumber: [''],
        importer_name: [''],
        importer_iec_no: [''],
        importerAddress : [''],
        deliveryStateName: [''],
        transitTypeName: [''],
        shipmentCompanyName: [''],
        countryName: [''],
        origin_portName: [''],
        destinationName: [''],
        expectedArrivalDateTime:[''],
        hawb_no:[''],
       
      });
      
      this.Forms = this.fb.group({
       
       
        consignmentId: [''] ,
        MAWBNo: [''],
        mawb_date: [''],
        hawb_no: [''],
        hawbDate : [''],
        invoiceNumber: [''],
        item_description: [''],
        noofPkg: [''],
        containorNo: [''],
        boe_no: [''],
        accessableValue: [''],
        gross_wt:[''],
        branchName:[''],
        branchId:[''],
        operationType:['']
      });
      this.Formdetails = this.fb.group({
       
        importer_name: [''] ,
        importer_iec_no: [''],
        forwarder_name: [''],
        forwarder_iecNo: [''],
        operationType : [''],
        customHouseCode: [''],
       
    
       
      });
      this.Formweight = this.fb.group({
       
        chargeableWeight: [''] ,
        weightIdString: [''],
        
       
    
       
      });
      //this.loadTableData();
      this.loadImporterDetails();
      this.loadBillPaymentType();
      this. loadgetBillPaidBy();
      this.loadgetVoucherType();
      //this.loadgetBillPaidTo();
      this. loadgetPrintedType();
      this.fetchNonUploadData();
      //this. fetchUploadData();
      this.loadgetBillName();
   
    }
    
  
    selectedRow: string | null = null;

    onRowClick(row: any): void {


      this.selectedRow = row.consignmentNumber; 
      this.loadgetdata(row.consignmentNumber);
      this.loadbilldatatype(row.consignmentNumber);
      this.fetchPayment(row.consignmentNumber);
      this.fetchcustodian(row.consignmentNumber);
      this.fetchcustom(row.consignmentNumber);
      this.fetchquotation(row.consignmentNumber);
      this.fetchsummary(row.consignmentNumber);
      this.fetchPaymentReqPurpose();
      this.loadbilldata(row.consignmentNumber);
      this.fetchWeight(row.consignmentNumber);

      
      //this.fetchBillingDetails(row.consignmentNumber);
      //this.isDisabled = false; // Call the API with the selected consignmentNumber
    }
    // filterTable(): void {
    //   this.filteredData = this.table1Data.filter((row) =>
    //     row.consignmentNumber
    //       ?.toString()
    //       .toLowerCase()
    //       .includes(this.searchText.toLowerCase())
    //   );
    
    // }
    filterTable() {
      this.filteredData = this.table1Data.filter(row =>
        (this.searchText ? row.consignmentNumber.includes(this.searchText) : true) &&
        (this.jobNumber ? row.consignmentNumber.includes(this.jobNumber) : true)
       
      );
    }
    loadImporterDetails(): void {
      this.service.getImporterDetails().subscribe(
        (data) => {
          this.options = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }

    loadBillPaymentType(): void {
      this.service.getBillPaymentType().subscribe(
        (data) => {
          this.paymenttype = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
    loadgetBillPaidBy(): void {
      this.service.getBillPaidBy().subscribe(
        (data) => {
          this.paidtype = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
    loadgetVoucherType(): void {
      this.service.getVoucherType().subscribe(
        (data) => {
          this.vouchertype = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
    loadgetPrintedType(): void {
      this.service.getPrintedType().subscribe(
        (data) => {
          this.method = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
    loadgetBillName() {
      this.service.getBillName(this.billType).subscribe(
        (data) => {
          this.billData = data; // Assign API response to a variable
        },
        (error) => {
          console.error('Error fetching bill name:', error);
        }
      );
    }
    paymentData:any;

    // fetchPayment(consignmentId: string) {
    //   this.service.getPayment(consignmentId, -1).subscribe(
    //     (response) => {
    //       this.paymentData = response;
    //       console.log('Payment data:', this.paymentData);
    //     },
    //     (error) => {
    //       console.error('Error:', error);
    //     }
    //   );
    // }
    apiData:any;

    fetchPayment(consignmentId: string): void {
      this.Formmodal.patchValue({ consignmentId });
      this.service.getPayment(consignmentId).subscribe(
        (response) => {
          this.apiData = response; 
          console.log('API Data:', this.apiData); 
        },
        (error) => {
          console.error('API Error:', error); 
        }
      );
    }

    fetchcustodian(consignmentId: string) {
      this.service.getcustodian(consignmentId, -1).subscribe(
        (response) => {
          this.paymentData = response;
          console.log('Payment data:', this.paymentData);
        },
        (error) => {
          console.error('Error:', error);
        }
      );
    }
    customdata:any;
    fetchcustom(consignmentId: string) {
      this.service.getcustom(consignmentId, -1).subscribe(
        (response) => {
          this.customdata = response;
          console.log('Payment data:', this.paymentData);
        },
        (error) => {
          console.error('Error:', error);
        }
      );
    }
    quotationdata:any;
    fetchquotation(consignmentId: string) {
      this.service.getquotation(consignmentId).subscribe(
        (response) => {
          this.quotationdata= response;
          console.log('Payment data:', this.paymentData);
        },
        (error) => {
          console.error('Error:', error);
        }
      );
    }
    summarydata:any;
    fetchsummary(consignmentId: string) {
      this.service.getsummary(consignmentId).subscribe(
        (response) => {
          this.summarydata = response;
          console.log('Payment data:', this.paymentData);
        },
        (error) => {
          console.error('Error:', error);
        }
      );
    }
    responseData:any;
    fetchPaymentReqPurpose() {
      const cmId = '60074'; 
      const requestStatus = 'JOB';
      const status = '9';
  
      this.service.getPaymentReqPurpose(cmId, requestStatus, status).subscribe(
        (response) => {
          this.responseData = response;
          console.log('Response Data:', this.responseData);
        },
        (error) => {
          
          console.error(error);
        }
      );
    }
    loadgetdata(consignmentId: string) {
      this.selectedRow = consignmentId; 
  
      this.service.getdata(consignmentId).subscribe(
        data => {
          if (data && data.length > 0) {
            const invoiceData = data[0];
  
            
            this.Formdata.patchValue({
              consignmentNumber: invoiceData.consignmentNumber,
              wayBillNumber:invoiceData.wayBillNumber,
              importer_name:invoiceData.importer_name,
              importer_iec_no:invoiceData.importer_iec_no,
              deliveryStateName:invoiceData.deliveryStateName,
             
              importerAddress:invoiceData.importerAddress,
              //consignmentNumber:invoiceData.consignmentNumber,
              transitTypeName:invoiceData.transitTypeName,
              shipmentCompanyName:invoiceData.shipmentCompanyName,
              countryName:invoiceData.countryName,
              origin_portName:invoiceData.origin_portName,
              destinationName:invoiceData.destinationName,
              expectedArrivalDateTime:invoiceData.expectedArrivalDateTime,
              hawb_no:invoiceData.hawb_no,
              
            });
          } else {
            console.error('No data returned from API');
          }
        },
        error => {
          console.error('API call failed', error);
        }
      );
    }

    loadbilldata(consignmentId: string) {
      this.selectedRow = consignmentId; 
  
      this.service.getjobdetails(consignmentId).subscribe(
        data => {
          if (data && data.length > 0) {
            const invoiceData = data[0];
  
            
            this.Forms.patchValue({
              invoiceNumber: invoiceData.invoiceNumber,
              item_description:invoiceData.item_description,
              mawbNo:invoiceData.mawbNo,
              mawb_date:invoiceData.mawb_date,
              noofPkg:invoiceData.noofPkg,
             
              hawb_no:invoiceData.hawb_no,
             
              containorNo:invoiceData.containorNo,
              hawbDate:invoiceData.hawbDate,
              boe_no:invoiceData.boe_no,
              accessableValue:invoiceData.accessableValue,
              boe_date:invoiceData.boe_date,
              gross_wt:invoiceData.gross_wt,
              branchName:invoiceData.branchName,
              
            });
          } else {
            console.error('No data returned from API');
          }
        },
        error => {
          console.error('API call failed', error);
        }
      );
    }

    loadbilldatatype(consignmentId: string) {
    
      
      this.service.getjobdetailstype(consignmentId).subscribe(
        data => {
          if (data && data.length > 0) {
            const invoiceData = data[0];
  
            
            this.Formdetails.patchValue({
              
              importer_name: invoiceData.importer_name,
              importer_iec_no:invoiceData.importer_iec_no,
              forwarder_name:invoiceData.forwarder_name,
              forwarder_iecNo:invoiceData.forwarder_iecNo,
              operationType:invoiceData.operationType,
             
              customHouseCode:invoiceData.customHouseCode,
             
           
              
            });
          } else {
            console.error('No data returned from API');
      
          }
          
        },
        error => {
          console.error('API call failed', error);
        }
      );
    }
    table1Data: any[] = [];
     
    consignmentNumber= '-1';
    importer_iec_no= '-1'; 
    status='16';
    
    fetchNonUploadData(): void {
      this.service.getNonUploadData(this.consignmentNumber, this.importer_iec_no, this.status).subscribe({
        next: (response:any) => {
          this.table1Data = response;
          this.filteredData= response;
        },
        error: (error) => {
          console.error('Error fetching Non-Upload data:', error);
        },
      });
    }
  

    onEnter(nextField: string): void {
      const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
      if (nextInput) {
        nextInput.focus();
      }
    }

    isModalOpen = false;
    isModal = false;
    isModaldata=false;
    isModalMethod=false;
    isModalbill=false;
    // Function to open the modal
    openModal() {
      this.isModalOpen = true;
    }
    open() {
      this.isModal = true;
    }
    opendata() {
     
      if (!this.selectedRow) {
       
          this.coloredToast("Please select job No", 'warning');
       
      } else {
        this.isModaldata = true;
      
      }
    }
    openmethod()
    {
 this.isModalMethod=true;
    }
    openbill() {
      if (!this.selectedRow) {
     
          this.coloredToast("Please select job No", 'warning');
        
        
      } else {
        this.isModalbill = true;
    
      }
    }
    

    closeModal() {
      this.isModalOpen = false;
      this.isModal = false;
      this.isModaldata=false;
      this.isModalbill=false;
    }
close(){
  this.isModalMethod=false;
}

preventClose(event: MouseEvent): void {
 
  event.stopPropagation();
}
  
fetchWeight(consignmentId: string) {
  const flag = 1; 

    this.service.getweight(flag, consignmentId).subscribe(
      data => {
        if (data && data.length > 0) {
          const invoiceData = data[0];

          
          this.Formweight.patchValue({
    
            chargeableWeight: invoiceData.chargeableWeight,
            weightIdString:invoiceData.weightIdString,
          
           
         
            
          });
        } else {
          console.error('No data returned from API');
    
        }
        
      },
      error => {
        console.error('API call failed', error);
      }
    );
}


 

totalBillingAmount(): number {
  if (!this.customdata || this.customdata.length === 0) {
    return 0;
  }
  return this.customdata.reduce((sum: number, item: any) => sum + (Number(item.billAmount) || 0), 0);
}

  
    
  
  
 
 
  selectAll = false;
 toggleSelectAll() {
    this.datas.forEach(data => data.selected = this.selectAll);
    this.updateHeaderCheckbox();
  }
  
  updateHeaderCheckbox() {
    const allSelected = this.datas.every(data => data.selected);
    const noneSelected = this.datas.every(data => !data.selected);
  
    if (allSelected) {
      this.selectAll = true;
      this.isHeaderChecked = true; 
    } else if (noneSelected) {
      this.selectAll = false;
      this.isHeaderChecked = false; 
    } else {
      this.isHeaderChecked = false;
    }
  }
  populateForm(datas: any): void {
    this.isButtonDisabled= false;
    
    this.Formmodal.patchValue({
   
      job: datas.jobNo, 
      importer: datas.importerName,
      consignmentId: datas.consignmentId,
      billName: datas.billName,
      paymentType: datas.paymentType,
      paymentVoucharNo: datas.paymentVoucherNo,
      billPaidBy: datas.billPaidBy,
      voucherType: datas.voucherType,
      billPaidDate: datas.billPaidDate,
      billPaidTo: datas.billPaidTo,
      printedType: datas.printedType,
      billAmount: datas.billAmount,
      remarks: datas.remarks,
      billId:datas.billId,
      gstprcnt:datas.gstprcnt
     
    });
    console.log(datas.billId,'dddddddddddd')
  }
//   onSave() {
//     if (this.areFieldsValid()) {
//      // this.isDisabled = true;

     
//       this.service.insertBilling(this.formData).subscribe({
//         next: (insertResponse: any) => {
//           // Extract consignmentId from the insert response
//           const consignmentId = insertResponse.consignmentId;

//           // Call the get API via service
//           this.service.getBillingDetails(consignmentId).subscribe({
//             next: (getResponse: any) => {
//               //this.toastr.success('Data saved and retrieved successfully!', 'Success');
//               console.log('Get API Response:', getResponse);
//             },
//             error: (err) => {
//               //this.toastr.error('Failed to retrieve data from get API', 'Error');
//               console.error('Get API Error:', err);
//             },
//             //complete: () => (this.isDisabled = false),
//           });
//         },
//         error: (err) => {
//           //this.toastr.error('Failed to save data to insert API', 'Error');
//           console.error('Insert API Error:', err);
//          // this.isDisabled = false;
//         },
//       });
//     } else {
//       //this.toastr.warning('Please fill all fields before saving', 'Validation');
//     }
//   }

//   private areFieldsValid(): boolean {
//     return Object.values(this.formData).every((value) => value && value.trim() !== '');
//   }
// }
coloredToast(msg: any,color: string) {
              const toast = Swal.mixin({
                  toast: true,
                  position: 'top-end',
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
            onupdate(): void {
              
              if (this.Forms.valid) {
                const payload = {
               
                  consignmentId:  this.selectedRow ,           
                  MAWBNo: this.Forms.value.MAWBNo, 
                  mawb_date: this.Forms.value.mawb_date, 
                  hawb_no: this.Forms.value.hawb_no, 
                  hawbDate: this.Forms.value.hawbDate, 
                  invoiceNumber : this.Forms.value.invoiceNumber,
                  item_description: this.Forms.value.item_description, 
                  noofPkg: this.Forms.value.noofPkg, 
                  containorNo: this.Forms.value.containorNo, 
                  boe_no: this.Forms.value.boe_no, 
                  accessableValue: this.Forms.value.accessableValue, 
                  gross_wt: this.Forms.value.gross_wt, 
                  createdBy:206,
                  branchId: this.Forms.value.branchId, 
                  operationType: this.Forms.value.operationType, 
                };
              
                this.service.update(payload).subscribe({
                  next: (response: any) => {
                    // this.table.push(payload);
                    const consignmentId = this.Forms.value.consignmentId;
                    this.loadbilldata(consignmentId); 
                    // this.coloredToast("Success", 'success');
                    // this.clearForm(); 
                  },
                  error: (error) => {
                    console.error('Error while inserting data:', error);
                  },
                });
              } else {
                this.coloredToast("Please fill all required fields", 'danger');
              }
            }
            update(): void {
          
              if (this.Formmodal.valid) {
                const payload = {
                  //this.selectedRow = consignmentId;
                  billId: this.Formmodal.value.billId,            
                  billName: this.Formmodal.value.billName, 
                  billAmount: this.Formmodal.value.billAmount, 
                  billPaidDate: this.Formmodal.value.billPaidDate, 
                  billPaidBy: this.Formmodal.value.billPaidBy, 
                  billPaidTo : this.Formmodal.value.billPaidTo,
                  paymentType: this.Formmodal.value.paymentType, 
                  voucherType: this.Formmodal.value.voucherType, 
                  printedType: this.Formmodal.value.printedType, 
                 
                  gstprcnt: this.Formmodal.value.gstprcnt, 
                  createdBy:206,
                 
                };
              
                this.service.update1stLevelVerification(payload).subscribe({
                  next: (response: any) => {
                    // this.table.push(payload);
                    const consignmentId = this.Formmodal.value.consignmentId;
                    //this.loadbilldata(consignmentId); 
                    this.loadgetdata(consignmentId);
                    this.fetchquotation(consignmentId)
                    this.fetchcustodian(consignmentId)
                    this.fetchPayment(consignmentId)
                    this.fetchcustom(consignmentId)
                    this.fetchsummary(consignmentId)
                    this.fetchPaymentReqPurpose()
                    // this.coloredToast("Success", 'success');
                    // this.clearForm(); 
                  },
                  error: (error) => {
                    console.error('Error while inserting data:', error);
                  },
                });
              } else {
                this.coloredToast("Please fill all required fields", 'danger');
              }
            }
            ondelete(): void {
              const  billId=this.Formmodal.value.billId;
              console.log('fffffffffffff',billId)
               this.service.deleteBilling(billId).subscribe({
                 next: (response: any) => {
                  const consignmentId = this.Formmodal.value.consignmentId;
                  this.loadbilldata(consignmentId); 
                  this.loadgetdata(consignmentId);
                  this.fetchquotation(consignmentId)
                  this.fetchcustodian(consignmentId)
                  this.fetchPayment(consignmentId)
                  this.fetchcustom(consignmentId)
                  this.fetchsummary(consignmentId)
                  this.Formmodal.reset();
                 },
                 error: (error) => {
                   console.error('Error while inserting data:', error);
                 },
               });
              }
               //this.coloredToast("Please fill all required fields", 'danger');
             
            clearForm() {
        
              this.Forms.reset(); 
              this.Formdata.reset(); 
              this.Formweight.reset();
              this.Formdetails.reset();
              this.Formmodal.reset();
              this.paymentData = [];
              this.customdata = [];
              this.quotationdata = [];
              this.summarydata= [];
              this.isButtonDisabled= true;

            }
            
// onSearch(): void {
//   if (!this.selectedSection) {
//     alert('Please select a billing customer type!');
//   } else {
//     console.log(`Searching for: ${this.selectedSection}`);
 
//   }
// }
selectedSection: string = '';

setSelectedSection(value: string): void {
  this.selectedSection = value;
  console.log('Selected:', this.selectedSection);
}

goToBilling(): void {
  if (!this.selectedSection) {
    alert('Please select a billing customer type!');
    return;
  }

  console.log(`Navigating to billing for: ${this.selectedSection}`);
  // Your navigation logic here
}

getQuotationBasedOnCustomerType() {
  if (!this.selectedSection) {
    alert('Please select a billing customer type!');
    return;
  }

  const payload = {
    importerIecNo: this.Formdetails.value.importer_iec_no,
    customerType: this.selectedSection,
    clearanceLocationCode: this.Formdetails.value.customHouseCode,
    serviceType: this.Formdetails.value.operationType,
  };

  this.service.getQuotationBasedOnCustomerType(payload).subscribe(
    (response) => {
      this.customerdata = response;
    },
    (error) => {
      console.error('API error:', error);
    }
  );
}


  }
  

  



  



  






  