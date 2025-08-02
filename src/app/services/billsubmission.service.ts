// importer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BillSubmissionService {
private apiUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getEmployeeDetails ';
//   private paymentUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaymentType  ';
//  private paidUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidBy ';
//  private voucherUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getVoucherType ';
 //private billUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidTo ';
 //private printUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getPrintedType ';
 private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
 //private dataUrl = 'http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing';
 constructor(private http: HttpClient) {}
 
 getNonUploadData(importer_iec_no: string, consignmentNumber: string, status: string): Observable<any[]> {
  const url = `${this.baseUrl}/getJobNoBasedImpCMNonUploadCL`;
  const payload = {
    importer_iec_no: importer_iec_no,
    consignmentNumber: consignmentNumber,
    status: status,
  };
  return this.http.post<any[]>(url, payload);
}
getUploadData(importer_iec_no: string, consignmentNumber: string, status: string): Observable<any[]> {
    const url = `${this.baseUrl}/getJobNoBasedImpCMUploadCL`;
    const payload = {
      importer_iec_no: importer_iec_no,
      consignmentNumber: consignmentNumber,
      status: status,
    };
    return this.http.post<any[]>(url, payload);
  }


// Fetch Upload Data with dynamic parameters

getEmployeeDetails(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
//   getBillPaymentType(): Observable<any> {
//     return this.http.get<any>(this.paymentUrl);
//   }
//   getBillPaidBy(): Observable<any> {
//     return this.http.get<any>(this.paidUrl);
//   }
//   getVoucherType(): Observable<any> {
//     return this.http.get<any>(this.voucherUrl);
//   }
// //   getBillPaidTo(): Observable<any> {
// //     return this.http.get<any>(this.billUrl);
// //   }
//   getPrintedType (): Observable<any> {
//     return this.http.get<any>(this.printUrl);
//   }
//   getBillName(billType: string): Observable<any> {
//     const url = `${this.dataUrl}/getbillName?billType=${billType}`;
//     return this.http.get(url);
//   }
}
