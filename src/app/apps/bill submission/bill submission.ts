import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators,FormControl} from '@angular/forms';
import {BillSubmissionService} from 'src/app/services/billsubmission.service';
@Component({
    moduleId: module.id,
    templateUrl: './bill submission.html',
  })
  export class BillSubmissionComponent {
    Form!: FormGroup;
    options: any[] = [];
    table1Data: any[] = [];
  table2Data: any[] = [];
    consignmentNumber= '-1';
    importer_iec_no= '-1'; 
    status='19';
    
  constructor(private fb: FormBuilder,private service:BillSubmissionService) { }
  @ViewChild('text') text!: ElementRef;
  @ViewChild('jobno') jobno!: ElementRef;
  @ViewChild('bill') bill!: ElementRef;
  @ViewChild('search') search!: ElementRef;
  @ViewChild('sts') sts!: ElementRef;
  @ViewChild('remark') remark!: ElementRef;
  @ViewChild('to') to!: ElementRef;
  @ViewChild('entry') entry!: ElementRef;
  //@ViewChild('app') app!: ElementRef;
  @ViewChild('refresh') refresh!: ElementRef;
  @ViewChild('check') check!: ElementRef;
  @ViewChild('id') id!: ElementRef;
  @ViewChild('approval') approval!: ElementRef;
  @ViewChild('cc') cc!: ElementRef;
  
  filteredData: any[] = [];
  searchText:string='';
  searchdata:string='';
  filteredDatas: any[] = [];
  searchterm:string='';
  searchdatas:string='';
  ngOnInit(): void {
    // Initialize the `Form` using FormBuilder
    this.Form = this.fb.group({
      jobSearch: [''], // Default empty value
      billSearch: [''], /// Default value is an empty string
      billdate: [new Date().toISOString().split('T')[0], Validators.required], // Default date with validation
    });

   
    

    this.loadEmployeeDetails();
    this.fetchNonUploadData();
    this.fetchUploadData();
  }
  filterTable(): void {
    this.filteredData = this.table1Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchText.toLowerCase())
    );
  }
  filter(): void {
    this.filteredData = this.table1Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchdata.toLowerCase())
    );
  }
  filter2table(): void {
    this.filteredDatas = this.table2Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchterm.toLowerCase())
    );
  }
  filter3table(): void {
    this.filteredDatas = this.table2Data.filter((row) =>
      row.consignmentNumber
        ?.toString()
        .toLowerCase()
        .includes(this.searchdatas.toLowerCase())
    );
  }
  loadEmployeeDetails(): void {
    this.service.getEmployeeDetails().subscribe(
      (data) => {
        this.options = data; 
      },
      (error) => {
        console.error('Error fetching importer details:', error);
      }
    );
  }
  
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
    fetchUploadData(): void {
      this.service.getUploadData(this.importer_iec_no, this.consignmentNumber, this.status).subscribe({
        next: (response:any) => {
          this.table2Data = response;
         this.filteredDatas=response;
          console.log('Filtered Data:', this.filteredData);

        },
        error: (error) => {
          console.error('Error fetching Upload data:', error);
        },
      });
    }
  onEnter(nextField: string): void {
    const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
    if (nextInput) {
      nextInput.focus();
    }
  }
  }