import { Component, HostListener, ViewChild, ElementRef, OnInit } from '@angular/core';
import { FormBuilder, FormGroup,Validators} from '@angular/forms';



@Component({
    moduleId: module.id,
    templateUrl: './tracking.html',
  })
  export class TrackingComponent {
    isModalVisible: boolean = false;
    isModalOpen = false;

    // Function to open the modal
    openModal() {
      this.isModalOpen = true;
    }
  
    // Function to close the modal
    closeModal() {
      this.isModalOpen = false;
    }
  // Show the modal
  showModal(): void {
    this.isModalVisible = true;
    
  }
  
  // Close the modal when clicking outside
  closeOnOutsideClick(event: MouseEvent): void {
    this.isModalVisible = false;
 
  }
  selectedOption:string='';
  }