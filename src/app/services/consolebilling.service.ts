// importer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConsoleBillingService {
  private apiUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/master/getImporterDetails';
  private paymentUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaymentType  ';
 private paidUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidBy ';
 private voucherUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getVoucherType ';
 private billUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidTo ';
 private printUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getPrintedType ';
 private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
 private dataUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing';
 private insertUrl ='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/insertBilling';
 private updateUrl ='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/updateBilling';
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

// Fetch Upload Data with dynamic parameters
getUploadData(importer_iec_no: string, consignmentNumber: string, status: string): Observable<any[]> {
  const url = `${this.baseUrl}/getJobNoBasedImpCMUploadCL`;
  const payload = {
    importer_iec_no: importer_iec_no,
    consignmentNumber: consignmentNumber,
    status: status,
  };
  return this.http.post<any[]>(url, payload);
}
  getImporterDetails(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }
  getBillPaymentType(): Observable<any> {
    return this.http.get<any>(this.paymentUrl);
  }
  getBillPaidBy(): Observable<any> {
    return this.http.get<any>(this.paidUrl);
  }
  getVoucherType(): Observable<any> {
    return this.http.get<any>(this.voucherUrl);
  }
  getBillPaidTo(): Observable<any> {
    return this.http.get<any>(this.billUrl);
  }
  getPrintedType (): Observable<any> {
    return this.http.get<any>(this.printUrl);
  }
  getBillName(billType: string): Observable<any> {
    const url = `${this.dataUrl}/getbillName?billType=${billType}`;
    return this.http.get(url);
  }
  getBillingDetails(consignmentId: string, billType: number = -1): Observable<any> {
    const url = `${this.dataUrl}/getBilling?consignmentId=${consignmentId}&billType=${billType}`;
    return this.http.get<any>(url);
  }
  getdata(consignmentId: string): Observable<any> {
    const url = `${this.baseUrl}/getJobDetailsAssign?consignmentId=${consignmentId}`;
    return this.http.get<any>(url);
  }
  insertBilling(payload: any): Observable<any> {
    return this.http.post(this.insertUrl, payload);
  }
  updateBilling(payload: any): Observable<any> {
    return this.http.put(this.updateUrl,payload);
  }
  deleteBilling(billId: number): Observable<any> {
    const url = `${this.dataUrl}/deleteBilling?billId=${billId}`;
    return this.http.delete(url);
  }
 
}
