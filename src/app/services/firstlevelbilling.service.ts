// importer.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FirstLevelBillingService {
  private apiUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/master/getImporterDetails';
  private paymentUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaymentType  ';
 private paidUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidBy ';
 private voucherUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getVoucherType ';
 //private billUrl='http://192.168.1.22:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getBillPaidTo ';
 private printUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getPrintedType ';
 private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
 private dataUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing';
 private billurl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/master/billing/getQuotationBasedOnCustomerType'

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
//   getBillPaidTo(): Observable<any> {
//     return this.http.get<any>(this.billUrl);
//   }
  getPrintedType (): Observable<any> {
    return this.http.get<any>(this.printUrl);
  }
  getBillName(billType: string): Observable<any> {
    const url = `${this.dataUrl}/getbillName?billType=${billType}`;
    return this.http.get(url);
  }
  // getdata(consignmentId: string): Observable<any> {
  //   const url = `${this.baseUrl}/getJobDetailsAssign??consignmentId=${consignmentId}`;
  //   return this.http.get(url);
  // }
  getdata(consignmentId: string): Observable<any> {
    const url = `${this.baseUrl}/getJobDetailsAssign?consignmentId=${consignmentId}`;
    return this.http.get<any>(url);
  }
  getPayment(consignmentId: string, billType: number = -1): Observable<any> {
    const url = `${this.baseUrl}/getAllPayment?consignmentId=${consignmentId}&billType=${billType}`;
    return this.http.get<any>(url);
  }
  getcustodian(consignmentId: string, billType: number = -1): Observable<any> {
    const url = `${this.dataUrl}/getBillingCustodian?consignmentId=${consignmentId}&billType=${billType}`;
    return this.http.get<any>(url);
  }
  getcustom(consignmentId: string, billType: number = -1): Observable<any> {
    const url = `${this.dataUrl}/getBillingCustom?consignmentId=${consignmentId}&billType=${billType}`;
    return this.http.get<any>(url);
  }
  getquotation(consignmentId: string): Observable<any> {
    const url = `${this.dataUrl}/getBillingQuotationDetails?consignmentId=${consignmentId}`;
    return this.http.get<any>(url);
  }
  getsummary(consignmentId: string): Observable<any> {
    const url = `${this.dataUrl}/getBillingSummary?consignmentId=${consignmentId}`;
    return this.http.get<any>(url);
  }
  getPaymentReqPurpose(cmId: string, requestStatus: string, status: string): Observable<any> {
    const url = `${this.dataUrl}/getPaymentReqPurpose`;
   
    // Payload is created here
    const payload = {
      cmId: cmId,
      requestStatus: requestStatus,
      status: status,
    };

    return this.http.post<any>(url, payload);
  }

  getjobdetails(consignmentNumber: string): Observable<any> {
    const url = `${this.baseUrl}/getJobDetailsOperationTypeBillPreview?consignmentNumber=${consignmentNumber}`;
    return this.http.get<any>(url);
  }
  getjobdetailstype(consignmentNumber: string): Observable<any> {
    const url = `${this.baseUrl}/getJobDetailsBasedonOperationType?consignmentNumber=${consignmentNumber}`;
    return this.http.get<any>(url);
  }
  getweight(Flag:number,consignmentId: string): Observable<any> {
    const url = `${this.baseUrl}/getJobWeight?Flag=${Flag}&consignmentId=${consignmentId}`;
    return this.http.get<any>(url);
  }
  update(payload: any): Observable<any> {
    const url = `${this.baseUrl}/updateJobBillPreview`;
    return this.http.post<any>(url,payload);
  }
  update1stLevelVerification(payload: any): Observable<any> {
    const url = `${this.dataUrl}/update1stLevelVerification`;
    return this.http.put<any>(url,payload);
  }
  deleteBilling(billId: number): Observable<any> {
    const url = `${this.dataUrl}/deletedOverAllBilling?billId=${billId}`;
    return this.http.delete(url);
  }
  getQuotationBasedOnCustomerType (payload:any): Observable<any> {
    return this.http.get<any>(this.billurl,payload);
  }
}

