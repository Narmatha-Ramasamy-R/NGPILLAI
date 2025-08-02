import { Component, HostListener, ViewChild, ElementRef, OnInit,OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
import { CustomActivityService} from 'src/app/services/customactivity.service';
import Swal from 'sweetalert2';


@Component({
    moduleId: module.id,
    templateUrl: './customactivity.html',
  })
  export class CustomActivityComponent {
    customForm!: FormGroup;
    consignmentForm!: FormGroup;
    currentDateTime: string = '';
    listdata: any[] = []; 
    tableData: any[] = []; 
    isDisabled=false;
    isbuttonDisabled=true;
  private intervalId: any;
  constructor(private fb: FormBuilder,
    private service: CustomActivityService
  ){}
  importer_iec_no: number = -1;
  ngOnInit() {
    this.updateDateTime();
    this.loadgetdata(this.importer_iec_no); 
    this.loadImporterDetails();
    this.loadoperation()
    this.customForm = this.fb.group({
      consignmentId: ['', Validators.required],
      operationDate: [this.currentDateTime, Validators.required],
      operationStatus: ['', Validators.required]
    });
    this.consignmentForm = this.fb.group({
      
      consignmentId: [''],
      wayBillNumber: [''],
      importer_name: [''],
      importer_iec_no: [''],
      deliveryStateName: [''],
      importerAddress: [''],
      senderAddress: [''],
      transitTypeName: [''],
      shipmentCompanyName: [''],
      countryName: [''],
      origin_portName: [''],
      destinationName: [''],
      expectedArrivalDateTime: [''],
      hawb_no: [''],
    })

    this.intervalId = setInterval(() => {
      this.updateDateTime();
    }, 1000); 
  }
  selectedRow: string | null = null;
  onRowClick(row: any): void {
    this.selectedRow = row.consignmentNumber; 

    this.loadjobdata(row.consignmentNumber);
    this.loadconsignmetdata(row.consignmentNumber);
   
  }
 
  //listdata:any;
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
  operation:any;
  loadoperation(): void {
    this.service.getoperation().subscribe(
      (data) => {
        this.operation = data; 
      },
      (error) => {
        console.error('Error fetching importer details:', error);
      }
    );
  }
  loadgetdata(importer_iec_no: number): void {
    this.service.getdata(importer_iec_no).subscribe(
      (data) => {
        this.listdata=data;
      
      },
      (error) => {
        console.error('Error fetching importer details:', error);
      }
    );
  }
  relateddata:any;
  loadjobdata(consignmentId: string): void {
    this.customForm.patchValue({ consignmentId });
    this.service.getjobnumber(consignmentId).subscribe(
      (data) => {
        this.relateddata = data;
      },
      (error) => {
        console.error('Error fetching importer details:', error);
      }
    );
  }
 
  
  fetchFilteredData(importer_iec_no: string) {
    
    this.service.getimporter(importer_iec_no).subscribe(
      (data) => {
        this.listdata = data;
        
    
      },
      (error) => {
        console.error('Error fetching filtered data:', error);
     
      }
    );
  }

  loadconsignmetdata(consignmentId: string) {
    this.selectedRow = consignmentId; 

    this.service.getconsignment(consignmentId).subscribe(
      data => {
        if (data && data.length > 0) {
          const invoiceData = data[0];

          
          this.consignmentForm.patchValue({
            consignmentId: invoiceData.consignmentId,
            wayBillNumber:invoiceData.wayBillNumber,
            importer_name:invoiceData.importer_name,
            importer_iec_no:invoiceData.importer_iec_no,
            deliveryStateName:invoiceData.deliveryStateName,
           
            importerAddress:invoiceData.importerAddress,
            senderAddress:invoiceData.senderAddress,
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

  onSave(): void {
    if (this.customForm.valid) {
      const payload = {
        consignmentId: this.customForm.value.consignmentId, 
        pointId: 16, 
        operationStatus: this.customForm.value.operationStatus, 
        operationDate: this.currentDateTime,
        createdBy: 206, 
        remarks: '', 
      };
      console.log('Payload to be sent:', payload);
      this.service.insertCustomActivity(payload).subscribe({
        next: (response: any) => {
          this.tableData.push(payload);
          const consignmentId = this.customForm.value.consignmentId;
          this.fetchCustomActivity(consignmentId); 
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
  
  
  fetchCustomActivity(consignmentId: string): void {
    this.service.getjobnumber(consignmentId).subscribe({
      next: (response: any) => {
        if (Array.isArray(response)) {
          this.tableData = response;
        } else {
          console.error('Unexpected response structure:', response);
        }
      },
      error: (error) => console.error('Error fetching data:', error),
    });
  }
  updateCustomActivity(): void {
  

  
    const updatedData = {
      customActivityId: this.selectedMethod.customActivityId,
      consignmentId: this.selectedMethod.consignmentId,
      pointId: this.selectedMethod.pointId, 
      operationStatus: this.customForm.value.operationStatus, 
      operationDate: this.customForm.value.operationDate,
      createdBy: 206, 
      remarks: this.customForm.value.remarks || '', 
    };

    this.service.updateCustomActivity(updatedData).subscribe({
      next: (response: any) => {
        console.log('Update successful:', response);
        const consignmentId = this.customForm.value.consignmentId; 
        this.fetchCustomActivity(consignmentId);
        this.coloredToast("Success",'success')
        this.isDisabled=false;
        this.isbuttonDisabled=true;
      },
      error: (error) => console.error('Error updating item:', error),
    });
    this.coloredToast("please select table data",'danger')
  }

 
  selectedMethod: any = null;
  RowClick(method: any): void {
    this.selectedMethod = method;
    this.isDisabled=true;
    this.isbuttonDisabled=false;
    this.customForm.patchValue(method);
  }
  deleteCustom(): void {
    
    this.service.deleteCustomActivity(this.selectedMethod.customActivityId).subscribe({
      next: (response: any) => {
       
        this.tableData = this.tableData.filter(
          (item) => item.customActivityId !== this.selectedMethod.customActivityId
        );
        const consignmentId = this.customForm.value.consignmentId; 
        this.fetchCustomActivity(consignmentId);
        console.log(`Item with ID ${this.selectedMethod.customActivityId} deleted successfully.`);
        this.selectedMethod = null;
        this.coloredToast("Success",'success')
        this.clear();
        this.isDisabled=false;
        this.isbuttonDisabled=true;
      },
      
      error: (error) => console.error('Error deleting item:', error),
      
    });
    this.coloredToast("please select table data",'danger')
  }
  clear() {
    this.customForm.reset();  
    this.tableData = [];     
    this.isbuttonDisabled = true;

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
  onSelectChange(event: Event) {
    const selectedValue = (event.target as HTMLSelectElement).value;
    this.fetchFilteredData(selectedValue);
  }
  
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateDateTime() {
    const now = new Date();
    this.currentDateTime = now.toLocaleString(); 
  }
  onEnter(nextField: string): void {
    const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
    if (nextInput) {
      nextInput.focus();
    }
  }
  }