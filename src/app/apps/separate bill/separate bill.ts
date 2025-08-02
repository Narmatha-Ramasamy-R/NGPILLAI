import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';
@Component({
    moduleId: module.id,
    templateUrl: './separate bill.html',
  })
  export class SeparateBillComponent {
    Formshow!: FormGroup;
    // Default to 'page1'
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
    constructor() { }
  
    ngOnInit(): void {
    }
    onEnter(nextField: string): void {
      const nextInput = document.querySelector(`[formControlName='${nextField}']`) as HTMLElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  
    currentPage: string = '';
  showButtons: boolean = false;

  setActivePage(page: string): void {
    this.currentPage = page;
    this.showButtons = true; // Show buttons when this page is active
  }

  navigateToPage(page: string): void {
    console.log(`Navigating to ${page}`);
    this.showButtons = false; // Hide buttons after navigation
    this.currentPage = page; // Update currentPage to reflect navigation
    // Add your actual navigation logic here, e.g., using Angular Router:
    // this.router.navigate([page]);
  }
}