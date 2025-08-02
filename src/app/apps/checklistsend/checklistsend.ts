import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { ChecklistSendService } from 'src/app/services/checklistsend.service';
import Swal from 'sweetalert2';


@Component({
    moduleId: module.id,
    templateUrl: './checklistsend.html',
  })
  export class ChecklistSendComponent {
    Form!: FormGroup;
    Formdata!: FormGroup;
    constructor(private fb: FormBuilder,private service: ChecklistSendService) { }
    @ViewChild('customer') customer!: ElementRef;
    @ViewChild('jobno') jobno!: ElementRef;
    @ViewChild('send') send!: ElementRef;
    @ViewChild('search') search!: ElementRef;
    @ViewChild('content') content!: ElementRef;
    @ViewChild('list') list!: ElementRef;
    @ViewChild('to') to!: ElementRef;
    @ViewChild('entry') entry!: ElementRef;
    //@ViewChild('app') app!: ElementRef;
    @ViewChild('refresh') refresh!: ElementRef;
    @ViewChild('check') check!: ElementRef;
    @ViewChild('id') id!: ElementRef;
    @ViewChild('mail') mail!: ElementRef;
    @ViewChild('cc') cc!: ElementRef;
    @ViewChild('importer') importer!: ElementRef;
    @ViewChild('download') download!: ElementRef;
    ngOnInit(): void {
      this.loadImporterDetails()
      this.fetchNonUploadData()
      this.fetchUploadData()
      this.Form = this.fb.group({
        send: [new Date().toISOString().split('T')[0], Validators.required],
        customer: [''] ,
        jobno: [''] ,
       // send: [''] ,
        mail: [''] ,
        content: [''] ,
        id: [''] ,
        list: [''] ,
        cc: [''] ,

    })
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
    }
    onEnter(nextField: string): void {
        const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
        if (nextInput) {
          nextInput.focus();
        }
      }
      selectedRow: string | null = null;
      onRowClick(row: any): void {
        this.selectedRow = row.consignmentNumber; 
        this.loadjobtracking(row.consignmentNumber);
      this.loadgetdata(row.consignmentNumber);
       this.loadchecklist(row.consignmentNumber);
        //this.isDisabled = false; // Call the API with the selected consignmentNumber
      }
    options:any;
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
    trackdata:any[] = [];
    loadjobtracking(consignmentNumber: string): void {
      this.selectedRow = consignmentNumber; 
      this.service.getjobtracking(consignmentNumber).subscribe(
        (data) => {
          this.trackdata = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
    listdata:any;
    loadchecklist(consignmentId: string): void {
      this.selectedRow = consignmentId; 
      this.service.getchecklist(consignmentId).subscribe(
        (data) => {
          this.listdata = data; 
        },
        (error) => {
          console.error('Error fetching importer details:', error);
        }
      );
    }
      table1Data:any;
      table2Data:any;
      importerIecNo = '-1';
      consignmentNumber = '-1';
      status = '3';
      fetchNonUploadData(): void {
        this.service.getNonUploadData(this.importerIecNo, this.consignmentNumber, this.status).subscribe({
          next: (response:any) => {
            this.table1Data = response;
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
          },
          error: (error) => {
            console.error('Error fetching Upload data:', error);
          },
        });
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
                // beContainer:invoiceData.beContainer,
                // bond:invoiceData.bond,
                // certificate:invoiceData.certificate,
                // secFourEdight:invoiceData.secFourEdight,
                // kacha:invoiceData.kacha,
                // hss:invoiceData.hss,
                // userJobNo:invoiceData.userJobNo,
                // bedate:invoiceData.bedate,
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

      isModalOpen = false;

      // Function to open the modal
      openModal() {
        this.isModalOpen = true;
      }
    
      // Function to close the modal
      closeModal() {
        this.isModalOpen = false;
      }
       go(){
          this.coloredToast("please select JobNo",'warning');
          
          
          }
          clearForm() {
            this.Form.reset(); 
            this.Formdata.reset(); 
            this.listdata=[];
            this.trackdata=[];
            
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