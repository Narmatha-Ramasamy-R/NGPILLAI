import { Component, HostListener, ViewChildren, ElementRef, OnInit ,QueryList} from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ConsoleBillingService} from 'src/app/services/consolebilling.service';
import Swal from 'sweetalert2';
@Component({
    moduleId: module.id,
    templateUrl: './console bill.html',
  })
  export class ConsoleBillComponent {
    Forms!: FormGroup;
    Formdata!: FormGroup;
    paymenttype: any[] = [];
    options: any[] = [];
    paidtype: any[] = [];
    vouchertype: any[] = [];
    option: any[] = [];
    method: any[] = [];
    billType = '-1'; // Default value
    billData: any;
    isDisabled = true;
    isButtonDisabled= true;
    table:any[] = [];
    filteredData: any[] = [];
    searchText: string = '';
    searchdata: string = '';
    filtered: any[] = [];
    //isJobnoReadOnly = true;
    //tableData: any[] = [];
    //datas: any[] = [];
    //selectedSection: string = '';
    //isHeaderChecked = false;
   //@ViewChild('billfromDetailsModal', { static: false }) billModal!: ElementRef;
 
   constructor(private fb: FormBuilder,
     private service: ConsoleBillingService
   ) { 
    this.Forms = this.fb.group({
      
        job: [''],
        importer: [''],
        consignmentId: [''],
        billname: [''],
        payment: [''],
        no: [''],
        billpaid: [''],
        type: [''],
        billpaiddate: [''],
        paid: [''],
        print: [''],
        amount: [''],
        remarks: [''],
        paymentVoucharNo:[''],
        billId:['']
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
      this.loadImporterDetails();
      this.loadBillPaymentType();
      this. loadgetBillPaidBy();
      this.loadgetVoucherType();
      this.loadgetBillPaidTo();
      this. loadgetPrintedType();
      this.fetchNonUploadData();
      this. fetchUploadData();
      this.loadgetBillName();
      this.Formdata = this.fb.group({
              voucher: [new Date().toISOString().split('T')[0], Validators.required],
              //jobno: new FormControl('', Validators.required),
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
        //voucherType: [new Date().toISOString().split('T')[0], Validators.required],
       // job: ['', Validators.required],
      importer: ['', Validators.required],
      consignmentId: ['', Validators.required],
      billName: ['', Validators.required],
      billAmount: ['', Validators.required],
      billPaidDate: ['', Validators.required],
      billPaidTo: ['', Validators.required],
     billPaidBy: ['', Validators.required],
     paymentType: ['', Validators.required],
     paymentVoucharNo: ['', Validators.required],
     voucherType: ['', Validators.required],
     printedType: ['', Validators.required],
     createdBy: 206,
      remarks: ['', Validators.required],
      billId:['']




      })
  

    }
    selectedRow: string | null = null;
    onRowClick(row: any): void {
      this.selectedRow = row.consignmentNumber; 
      this.fetchBillingDetails(row.consignmentNumber);
      this.loadgetdata(row.consignmentNumber)
      this.isDisabled = false; 
    }
    table1Data: any[] = [];
    table2Data: any[] = []; 
   
    searchterm: string = ''; 
  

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
    loadgetBillPaidTo(): void {
      this.service.getBillPaidTo().subscribe(
        (data) => {
          this.option = data; 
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
    apiData:any;
    fetchBillingDetails(consignmentId: string): void {
      this.Forms.patchValue({ consignmentId });
      this.service.getBillingDetails(consignmentId).subscribe(
        (response) => {
          this.apiData = response; 
          console.log('API Data:', this.apiData); 
        },
        (error) => {
          console.error('API Error:', error); 
        }
      );
    }

    onSave(): void {
      if (this.Forms.valid) {
        const payload = {
          consignmentId: this.Forms.value.consignmentId, 
          billName: this.Forms.value.billName, 
          billAmount: this.Forms.value.billAmount, 
          billPaidDate: this.Forms.value.billPaidDate, 
          billPaidBy: this.Forms.value.billPaidBy, 
          billPaidTo: this.Forms.value.billPaidTo, 
          paymentType: this.Forms.value.paymentType, 
          paymentVoucharNo: this.Forms.value.paymentVoucharNo, 
          voucherType: this.Forms.value.voucherType, 
          printedType: this.Forms.value.printedType, 
          createdBy: 206, 
          remarks: this.Forms.value.remarks, 
        };
        console.log('Payload to be sent:', payload);
        this.service.insertBilling(payload).subscribe({
          next: (response: any) => {
            this.table.push(payload);
            const consignmentId = this.Forms.value.consignmentId;
            this.fetchBilling(consignmentId); 
            this.coloredToast("Success", 'success');
            this.clearForm(); 
          },
          error: (error) => {
            console.error('Error while inserting data:', error);
          },
        });
      } else {
        this.coloredToast("Please fill all required fields", 'danger');
      }
    }
    

  showdata:any;

  tabledata:any
  
  fetchBilling(consignmentId: string): void {
    this.service.getBillingDetails(consignmentId).subscribe({

      next: (response: any) => {
        if (Array.isArray(response)) {
          this.tabledata = response;
        } else {
          console.error('Unexpected response structure:', response);
        }
      },
      error: (error) => console.error('Error fetching data:', error),
    });
  }
  filterTable(): void {
    this.filteredData = this.table1Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchText.toLowerCase())
    );
  }
  filter1Table(): void {
    this.filtered = this.table2Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchdata.toLowerCase())
    );
  }
   
    
    onEnter(nextField: string): void {
      const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
      if (nextInput) {
        nextInput.focus();
      }
    }


    isModalOpen = false;

    
    openModal() {
      this.isModalOpen = true;
    }
  
    
    closeModal() {
      this.isModalOpen = false;
    }
    // table1Data: any[] = [];
    // table2Data: any[] = []; 
  
   
    importerIecNo = '-1';
    consignmentNumber = '-1';
    status = '11';
    fetchNonUploadData(): void {
      this.service.getNonUploadData(this.importerIecNo, this.consignmentNumber, this.status).subscribe({
        next: (response:any) => {
          this.table1Data = response;
          this.filteredData = response; 
        },
        error: (error) => {
          console.error('Error fetching Non-Upload data:', error);
        },
      });
    }
  
   
    fetchUploadData(): void {
      this.service.getUploadData(this.importerIecNo, this.consignmentNumber, this.status).subscribe({
        next: (response:any) => {
          this.table2Data = response;
          this.filtered = response; 
        },
        error: (error) => {
          console.error('Error fetching Upload data:', error);
        },
      });
    }
    consignmentId: string = ''; 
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
          RowClick(data: any): void {
        
            this.Forms.patchValue(data);
          }
          populateForm(data: any): void {
            this.isButtonDisabled= false;
            
            this.Forms.patchValue({
           
              job: data.jobNo, 
              importer: data.importerName,
              consignmentId: data.consignmentId,
              billName: data.billName,
              paymentType: data.paymentType,
              paymentVoucharNo: data.paymentVoucherNo,
              billPaidBy: data.billPaidBy,
              voucherType: data.voucherType,
              billPaidDate: data.billPaidDate,
              billPaidTo: data.billPaidTo,
              printedType: data.printedType,
              billAmount: data.billAmount,
              remarks: data.remarks,
              billId:data.billId,
              
             
            });
            console.log(data.billId,'dddddddddddd')
          }
          onupdate(): void {
            if (this.Forms.valid) {
              const payload = {
                consignmentId: this.Forms.value.consignmentId, 
                billName: this.Forms.value.billName, 
                billAmount: this.Forms.value.billAmount, 
                billPaidDate: this.Forms.value.billPaidDate, 
                billPaidBy: this.Forms.value.billPaidBy, 
                billId : this.Forms.value.billId,
                billPaidTo: this.Forms.value.billPaidTo, 
                paymentType: this.Forms.value.paymentType, 
                paymentVoucharNo: this.Forms.value.paymentVoucharNo, 
                voucherType: this.Forms.value.voucherType, 
                printedType: this.Forms.value.printedType, 
                createdBy: 206, 
                remarks: this.Forms.value.remarks, 
              
              };
              console.log('Payload to be sent:', this.Forms.value.billId);
              this.service.updateBilling(payload).subscribe({
                next: (response: any) => {
                  this.table.push(payload);
                  const consignmentId = this.Forms.value.consignmentId;
                  this.fetchBilling(consignmentId); 
                  this.coloredToast("Success", 'success');
                  this.clearForm(); 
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
             const  billId=this.Forms.value.billId;
             console.log('fffffffffffff',billId)
              this.service.deleteBilling(billId).subscribe({
                next: (response: any) => {
                  this.table.push(billId);
                  const consignmentId = this.Forms.value.consignmentId;
                  this.fetchBilling(consignmentId); 
                  this.coloredToast("Success", 'success');
                  this.clearForm(); 
                },
                error: (error) => {
                  console.error('Error while inserting data:', error);
                },
              });
         
              //this.coloredToast("Please fill all required fields", 'danger');
            
          }
    clearForm() {
      this.Forms.reset(); 
      this.Formdata.reset(); 
      //this.invoicebased = [];
      //this.itembased=[];
      //this.isButtonDisabled = true;
      this.isDisabled = true;
    }
  }
  