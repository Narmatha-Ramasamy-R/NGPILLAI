import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { JobAuditingService } from 'src/app/services/jobauditingservice.service';
import Swal from 'sweetalert2';
@Component({
    moduleId: module.id,
    templateUrl: './job auditing.html',
  })
  export class JobAuditingComponent {
    jobForm!: FormGroup;
    selectedRow: string | null = null; // Store the selected row's consignment number
    selectedRow2: string | null = null; 
    constructor(private fb: FormBuilder,
      private service: JobAuditingService) { 
        this.jobForm = this.fb.group({
          jobno: [''],
          search: [''],
          icecode: [''],
          name: [''],
          chacode: [''],
          branchSrNoState: [''],
          address1: [''],
          address2: [''],
          city: [''],
          state: [''],
          pincode: [''],
          ad_code: [''],
          editjobno: [''],
          CusHouse: [''],
          Branch: [''],
          Forwarder: [''],
          transitmode: [''],
          transit: [''],
          certificate: [''],
          bond: [''],
          container: [''],
        });
      }
      // selectedIndex: number | null = null;

      // selectRow(index: number): void {
      //   this.selectedIndex = index;
      // }
  
    // @ViewChild('jobno') jobno!: ElementRef;
    // @ViewChild('search') search!: ElementRef;
    // @ViewChild('job') job!: ElementRef;
    // @ViewChild('icecode') icecode!: ElementRef;
    // @ViewChild('name') name!: ElementRef;
    // @ViewChild('chacode') chacode!: ElementRef;
    // @ViewChild('branchno') branchno!: ElementRef;
    // @ViewChild('address1') address1!: ElementRef;
    // @ViewChild('address2') address2!: ElementRef;
    // @ViewChild('city') city!: ElementRef;
    // @ViewChild('state') state!: ElementRef;
    // @ViewChild('pincode') pincode!: ElementRef;
    // @ViewChild('adcode') adcode!: ElementRef;
    // @ViewChild('editjobno') editjobno!: ElementRef;
    // @ViewChild('CusHouse') CusHouse!: ElementRef;
    // @ViewChild('Branch') Branch!: ElementRef;
    // @ViewChild('transit') transit!: ElementRef;
    // @ViewChild('certificate') certificate!: ElementRef;
    // @ViewChild('bond') bond!: ElementRef;
    // @ViewChild('container') container!: ElementRef;
    // @ViewChild('betype') betype!: ElementRef;
    // @ViewChild('kacha') kacha!: ElementRef;
    // @ViewChild('hss') hss!: ElementRef;
    // @ViewChild('sec') sec!: ElementRef;
    // @ViewChild('beno') beno!: ElementRef;
    // @ViewChild('bedate') bedate!: ElementRef;
    
    ngOnInit(): void {
      this.jobForm = this.fb.group({
        voucher: [new Date().toISOString().split('T')[0], Validators.required],
      
          ad_code: [''] ,
          chaCode: [''],
          branchSrNoState: [''],
          importer_iec_no: [''],
          importer_name : [''],
          importerAddress: [''],
          consignmentNumber: [''],
          deliveryStateName: [''],
          importerAddress1: [''],
          cusHouseCode: [''],
          regionalName: [''],
          transitTypeId:[''],
          transitTypeName:[''],
          typeBoeCode:[''],
          beContainer:[''],
          bond:[''],
          certificate:[''],
          secFourEdight:[''],
          kacha:[''],
          hss:[''],
          userJobNo:[''],
          bedate:[''],
    })
    this.fetchNonUploadData();
    this.fetchUploadData();
    }
    onEnter(nextField: string): void {
      const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
    isDisabled = true;
    isButtonDisabled = true;
    isModalOpen = false;
    isModal = false;
    isModalquery = false;
 
  openModal() {
    this.isModalOpen = true;
   // this.isModal = true;
  }
  open(){

  this.isModal = true;
}
  openquery(){
    this.isModalquery = true;
  }
  closeModal() {
    this.isModalOpen = false;
   this.isModal = false;
   this.isModalquery = false;
  }
  filteredData: any[] = [];
  searchText: string = '';
  searchdata: string = '';
  filtered: any[] = [];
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
  preventClose(event: MouseEvent): void {
 
    event.stopPropagation();
  }
  table1Data: any[] = [];
  table2Data: any[] = []; 
  itembased: any[] = []; 
  invoicebased: any[] = []; 
  importerIecNo = '-1';
  consignmentNumber = '-1';
  status = '18';

  

  
  fetchNonUploadData(): void {
    this.service.getNonUploadData(this.importerIecNo, this.consignmentNumber, this.status).subscribe({
      next: (response:any) => {
        this.table1Data = response;
        this.filteredData=response;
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
        this.filtered=response;
      },
      error: (error) => {
        console.error('Error fetching Upload data:', error);
      },
    });
  }

  // Handle row click
  onRowClick(row: any) {
    this.selectedRow = row.consignmentNumber; 
   
    this.isButtonDisabled = false;
    this.isDisabled = true;
    this.fetchJobBasedItem(row.consignmentNumber);
    this.fetchJobBasedInvoice(row.consignmentNumber);
    this.fetchConsignmentJobEntryAssign(row.consignmentNumber);
  }

  RowClick(row: any) {
    this.selectedRow2  = row.consignmentNumber; 
    this.isButtonDisabled = true;
   
    this.isDisabled = false;
    this.fetchJobBasedItem(row.consignmentNumber);
    this.fetchJobBasedInvoice(row.consignmentNumber);
    this.fetchConsignmentJobEntryAssign(row.consignmentNumber);
  }

 
  fetchJobBasedItem(consignmentNumber: string) {
    this.service.getJobBasedItem(consignmentNumber).subscribe(
      (response) => {
        this.itembased = response;
        console.log("API Response:", response);
       
      },
      (error) => {
        console.error("API Error:", error);
      }
    );
  }
  fetchJobBasedInvoice(consignmentNumber: string) {
    this.service.getJobBasedInvoice(consignmentNumber).subscribe(
      (data) => {
         this.invoicebased = data;
        console.log('Job Based Invoice Data:', data);
        
      },
      (error) => {
        console.error('Error fetching job-based invoice:', error);
      }
    );
  }

  fetchConsignmentJobEntryAssign(consignmentNumber: string) {
    this.selectedRow = consignmentNumber; 

    this.service.getConsignmentJobEntry(consignmentNumber).subscribe(
      data => {
        if (data && data.length > 0) {
          const invoiceData = data[0];

          
          this.jobForm.patchValue({
            ad_code: invoiceData.ad_code,
            chaCode:invoiceData.chaCode,
            branchSrNoState:invoiceData.branchSrNoState,
            importer_iec_no:invoiceData.importer_iec_no,
            importer_name:invoiceData.importer_name,
           
            importerAddress:invoiceData.importerAddress,
            consignmentNumber:invoiceData.consignmentNumber,
            deliveryStateName:invoiceData.deliveryStateName,
            importerAddress1:invoiceData.importerAddress1,
            cusHouseCode:invoiceData.cusHouseCode,
            regionalName:invoiceData.regionalName,
            transitTypeId:invoiceData.transitTypeId,
            transitTypeName:invoiceData.transitTypeName,
            typeBoeCode:invoiceData.typeBoeCode,
            beContainer:invoiceData.beContainer,
            bond:invoiceData.bond,
            certificate:invoiceData.certificate,
            secFourEdight:invoiceData.secFourEdight,
            kacha:invoiceData.kacha,
            hss:invoiceData.hss,
            userJobNo:invoiceData.userJobNo,
            bedate:invoiceData.bedate,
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
  clearForm() {
    this.jobForm.reset(); 
    this.invoicebased = [];
    this.itembased=[];
    this.isButtonDisabled = true;
    this.isDisabled = true;
  }
  audit()
  {
    this.coloredToast("Success",'success');
  }
  nonaudit(){
    this.coloredToast("Success",'success');
  }

  update(){
    this.coloredToast("Success",'success');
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
  }