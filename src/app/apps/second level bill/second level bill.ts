import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { SecondLevelBillingService} from 'src/app/services/secondlevelbilling.service';
@Component({
    moduleId: module.id,
    templateUrl: './second level bill.html',
  })
  export class SecondLevelBillComponent {
    Formmethod!: FormGroup;
    // isJobnoReadOnly = true;
    // tableData: any[] = [];
    // datas: any[] = [];
    // selectedSection: string = '';
    // isHeaderChecked = false;
   // @ViewChild('billfromDetailsModal', { static: false }) billModal!: ElementRef;
   datas: any[] = [];
    paymenttype: any[] = [];
    options: any[] = [];
    paidtype: any[] = [];
    vouchertype: any[] = [];
    option: any[] = [];
    method: any[] = [];
    billType = '-1'; // Default value
    billData: any;
    filteredData: any[] = [];
    searchText: string = '';
   constructor(private fb: FormBuilder,private service:SecondLevelBillingService) { }
    @ViewChild('job') job!: ElementRef;
    @ViewChild('importer') importer!: ElementRef;
    @ViewChild('jobno') jobno!: ElementRef;
    @ViewChild('billname') billname!: ElementRef;
    @ViewChild('no') no!: ElementRef;
    @ViewChild('payment') payment!: ElementRef;
    @ViewChild('billpaid') billpaid!: ElementRef;
    @ViewChild('type') type!: ElementRef;
    @ViewChild('voucher') voucher!: ElementRef;
    @ViewChild('paid') paid!: ElementRef;
    @ViewChild('print') print!: ElementRef;
    @ViewChild('amount') amount!: ElementRef;
    @ViewChild('remarks') remarks!: ElementRef;
    @ViewChild('save') save!: ElementRef;
    @ViewChild('update') update!: ElementRef;
    @ViewChild('delete') delete!: ElementRef;
    @ViewChild('refresh') refresh!: ElementRef;
    @ViewChild('entry') entry!: ElementRef;
    @ViewChild('from') from!: ElementRef;
    @ViewChild('verified') verified!: ElementRef;
    @ViewChild('un') un!: ElementRef;
    @ViewChild('gst') gst!: ElementRef;
    @ViewChild('view') view!: ElementRef;
    ngOnInit(): void {
      this.Formmethod = this.fb.group({
        voucher: [new Date().toISOString().split('T')[0], Validators.required],
    })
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
    onEnter(nextField: string): void {
      const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
    filterTable(): void {
      this.filteredData = this.table1Data.filter((row) =>
        row.consignmentNumber
          ?.toString()
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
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
    table1Data: any[] = [];
     
    consignmentNumber= '-1';
    importer_iec_no= '-1'; 
    status='14';
    
    fetchNonUploadData(): void {
      this.service.getNonUploadData(this.consignmentNumber, this.importer_iec_no, this.status).subscribe({
        next: (response:any) => {
          this.table1Data = response;
          this.filteredData=response;
        },
        error: (error) => {
          console.error('Error fetching Non-Upload data:', error);
        },
      });
    }
  

    isModalOpen = false;
    isModal = false;
    
    isModalbill=false;
    // Function to open the modal
    openModal() {
      this.isModalOpen = true;
    }
    open() {
      this.isModal = true;
    }
   
openbill(){
 this.isModalbill=true;
}
    // Function to close the modal
    closeModal() {
      this.isModalOpen = false;
      this.isModal = false;
      this.isModalbill=false;
    }
    preventClose(event: MouseEvent): void {
 
      event.stopPropagation();
    }
  }
  