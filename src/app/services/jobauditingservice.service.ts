import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class JobAuditingService {
  private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
  private dataUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing';
  private apiUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/ob/billing/getConsignmentJobEntryAssign';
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
  getJobBasedItem(consignmentNumber: string): Observable<any> {
    return this.http.post(`${this.dataUrl}/getJobBasedItem`, {
      consignmentNumber:consignmentNumber,
      invoiceNumber: '-1',
      flag: 1
    });
  }

  getJobBasedInvoice(consignmentNumber: string): Observable<any> {
    return this.http.post(`${this.dataUrl}/getJobBasedInvoice`, {
      consignmentNumber:consignmentNumber,
      flag: 1
    });
  }

  getConsignmentJobEntry(consignmentNumber: string): Observable<any> {
    const payload = {
      consignmentId: consignmentNumber,
      consignmentNumber: "-1",
      flag: 1
    };

    return this.http.post<any>(this.apiUrl, payload);
  }
}
