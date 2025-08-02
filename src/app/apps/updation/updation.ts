import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { UpdationService} from 'src/app/services/updation.service';

import Swal from 'sweetalert2';
@Component({
    moduleId: module.id,
    templateUrl: './updation.html',
  })
  export class UpdationComponent {
    Formmethod!: FormGroup;
    currentDate: string;
    Formdata!: FormGroup;
    isButtonDisabled= true;
    isDisabled= false;
    filteredData:any;
    searchText:string='';
    constructor( private service: UpdationService,
      private fb: FormBuilder,
    ) {
     
      const today = new Date();
      this.currentDate = today.toISOString().split('T')[0];
    }
    ngOnInit(): void {
      this.Formmethod = this.fb.group({
        boe_no: [''],
        boe_date: [''],
        assableValue: [''],
        dutyAmt: [''],
        consignmentId:[''],
    })
    this.Formdata = this.fb.group({
      
      branchId: [''] ,
      branchName: [''],
      importer_name: [''],
      importer_iec_no: [''],
      cusHouseCode : [''],
      cusHouseName: [''],
      serviceType: [''],
       accessableValue: [''],
     
     
    });
      this.fetchNonUploadData()
      this.fetchUploadData()
    }
  @ViewChild('sts') sts!: ElementRef;
  @ViewChild('no') no!: ElementRef;
  @ViewChild('duty') duty!: ElementRef;
  @ViewChild('update') update!: ElementRef;
  @ViewChild('del') del!: ElementRef;
  @ViewChild('refresh') refresh!: ElementRef;
  @ViewChild('remark') remark!: ElementRef;
  @ViewChild('approval') approval!: ElementRef;
  @ViewChild('check') check!: ElementRef;
  @ViewChild('refre') refre!: ElementRef;
  @ViewChild('entry') entry!: ElementRef;
  @ViewChild('job') job!: ElementRef;
  @ViewChild('jobs') jobs!: ElementRef;
  selectedRow: string | null = null;
    onRowClick(row: any): void {
      this.selectedRow = row.consignmentNumber; 
      this.loadjobtracking(row.consignmentNumber);
     this.loadjobboe(row.consignmentNumber);
     this.loadgetdata(row.consignmentNumber);
     this.isButtonDisabled=true;
     this.isDisabled= false;
    }
    onClick(row: any): void {
      this.selectedRow = row.consignmentNumber; 
      this.loadjobtracking(row.consignmentNumber);
     this.loadjobboe(row.consignmentNumber);
     this.loadgetdata(row.consignmentNumber);
     this.isButtonDisabled=false;
     this.isDisabled= true;
    }
    filterTable(): void {
      this.filteredData = this.table1Data.filter((row) =>
        row.consignmentNumber
          ?.toString()
          .toLowerCase()
          .includes(this.searchText.toLowerCase())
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
  tabledata:any;
  loadjobboe(consignmentId: string) {
    this.selectedRow = consignmentId; 

    this.service.getjobboe(consignmentId).subscribe(
      data => {
        if (data && data.length > 0) {
          const invoiceData = data[0];
         
          this.tabledata = data; 
          console.log('Patching form values:', invoiceData);
          this.Formmethod.patchValue({
          boe_no: invoiceData.boe_no,
          boe_date: invoiceData.boe_date,
           assableValue: invoiceData.assableValue,
           dutyAmt:invoiceData.dutyAmt,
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
    
  // loadjobboe(consignmentId: string) {
  //   this.selectedRow = consignmentId; 
  //   this.service.getjobboe(consignmentId).subscribe(
  //     (data) => {
  //      this.tabledata = data; 
  //       this.Formmethod.patchValue({
  //         assableValue:data.assableValue,
  //         dutyAmt: data.dutyAmt,
  //         //field3: data.field3,
  //       });
  //     },
  //     (error) => {
  //       console.error('Error fetching data:', error);
  //     }
  //   );
 // }
  
  table1Data: any[] = [];
  table2Data: any[] = []; 

 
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
      },
      error: (error) => {
        console.error('Error fetching Upload data:', error);
      },
    });
  }
  loadgetdata(consignmentId: string) {
    this.selectedRow = consignmentId; 

    this.service.getjobentry(consignmentId).subscribe(
      data => {
        if (data && data.length > 0) {
          const invoiceData = data[0];

         
          this.Formdata.patchValue({
            branchId: invoiceData.branchId,
            
            importer_name:invoiceData.importer_name,
            importer_iec_no:invoiceData.importer_iec_no,
            branchName:invoiceData.branchName,
           
            cusHouseCode:invoiceData.cusHouseCode,
            
            cusHouseName:invoiceData.cusHouseName,
            serviceType:invoiceData.serviceType,
            accessableValue:invoiceData.accessableValue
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

  onSave(): void {
    
    if (this.Formmethod.valid) {
      const payload = {
        consignmentId: this.selectedRow,
        boe_no: this.Formmethod.value.boe_no, 
        boe_date: this.Formmethod.value.boe_date, 
        createdBy: 206,
        pointId: 16, 
        assableValue: this.Formmethod.value.assableValue, 
        dutyAmt: this.Formmethod.value.dutyAmt,  
        flag: 1,
        roslAmt:  "null"
       
      };
      console.log('Payload to be sent:', payload);
      this.service.insertboe(payload).subscribe({
        next: (response: any) => {
         
          this.fetchNonUploadData(); 
          this.fetchUploadData();
          this.coloredToast("Success", 'success');
          this.clear(); 
        },
        error: (error) => {
          console.error('Error while inserting data:', error);
        },
      });
    } else {
    this.coloredToast("Please fill all required fields", 'danger');
    }
  }
  updateboe(): void {
  
    const payload = {
      consignmentId: this.selectedRow,
      boe_no: this.Formmethod.value.boe_no, 
      boe_date: this.Formmethod.value.boe_date, 
      createdBy: 206,
      preparedId:206,
      pointId: 16, 
      assableValue: this.Formmethod.value.assableValue, 
      dutyAmt: this.Formmethod.value.dutyAmt,  
      flag: 1,
      roslAmt:  "null"
    };

    this.service.updateboe(payload).subscribe({
      next: (response: any) => {
        console.log('Update successful:', response);
       
        this.fetchNonUploadData(); 
        this.fetchUploadData();
        this.coloredToast("Success", 'success');
        
        // this.isDisabled=false;
        // this.isbuttonDisabled=true;
      },
      error: (error) => console.error('Error updating item:', error),
    });
    this.coloredToast("please select table data",'danger')
  }
  
  deleteRow(): void {
  const consignmentId = Number(this.selectedRow);
 this.service.deleteboe(consignmentId).subscribe({
        next: (response: any) => {
          console.log('Delete successful:', response);
          this.table1Data = this.table1Data.filter(row => row.consignmentNumber !== this.selectedRow);
          this.table2Data = this.table2Data.filter(row => row.consignmentNumber !== this.selectedRow);
          this.selectedRow = null;
        this.fetchNonUploadData(); 
        this.fetchUploadData();
        this.coloredToast("Success", 'success');

        },
        error: (error) => {
          console.error('Error while deleting data:', error);
        },
      });
    
    this.coloredToast("please select table data",'danger')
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
              clear() {
                this.Formmethod.reset();  
                this.trackdata = [];
                this.tabledata=[];
                 this.isDisabled=false;
               this.isButtonDisabled = true;
            
              }
  onEnter(nextField: string): void {
    const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
    if (nextInput) {
      nextInput.focus();
    }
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




  }