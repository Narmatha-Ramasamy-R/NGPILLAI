import { Component, ViewChild } from '@angular/core';
import { AwbServiceService } from '../services/awb-service.service';
import { ReportServiceService } from '../services/report-service.service';
import { DatePipe } from '@angular/common';
import { FormBuilder, FormGroup } from '@angular/forms';
import { CustomerServiceService } from '../services/customer-service.service';
import Swal from 'sweetalert2';

@Component({
    moduleId: module.id,
    templateUrl: './dispatchReport.html',
})
export class DispatchReportComponent {
   
  @ViewChild('fnInv') fnInv: any;
  myDate= new Date();
  Date:any;
  userdetails
  userid
  valForm:FormGroup;
  reportlist: any;
  search_btn: string | undefined;
  save_spin: boolean | undefined;
  term:any
  invNo: any;
  search_spin:boolean=false;
  export_spin:boolean=false;
  export_btn:number=2;
  constructor( private excelService:ReportServiceService,private datep: DatePipe, fb: FormBuilder,
    public service: AwbServiceService, private service2: CustomerServiceService,
    private service3: ReportServiceService,private datePipe: DatePipe) {
      this.Date = this.datep.transform(this.myDate, 'yyyy-MM-dd')
      const data:any=sessionStorage.getItem("log_data")
      this.userdetails = JSON.parse(data)
      this.userid = "1";
      this.valForm = fb.group({
        'from_date':[""],
        'to_date':[""],
      })
     this.valForm.patchValue({
       from_date:this.Date,
       to_date:this.Date
     })
     }
     coloredToast(color: string, msg: any) {
        const toast = Swal.mixin({
          toast: true,
          position: 'bottom-start',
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
  ngOnInit() {
  }
  export():void {
    this.export_spin=true;
    this.export_btn=1;
    if (this.reportlist == null || this.reportlist == undefined || this.reportlist.length==0)
    {
      this.coloredToast('danger','No Report Found!')
    }else{
   this.excelService.exportAsExcelFile(this.reportlist, 'Dispatch report');
}
this.export_spin=false;
this.export_btn=2;
}

getreport()
    {
      this.search_btn='1'
      this.save_spin=true;
      this.reportlist=[]
      this.search_spin=true;
      this.service3.get_otg_dispatch_report(this.valForm.value).subscribe(data => {
        
        if(data['data'])
        {
          this.reportlist = data['data']
          this.search_btn='2'
          this.save_spin=false
        }
        else
        {
          this.search_btn='2'
          this.save_spin=false
          this.coloredToast('danger','No Consignment found!')
        }
      },
      error=>{ 
        this.coloredToast('danger',error)
      })

      this.search_btn='2'
          this.save_spin=false
    }
}
