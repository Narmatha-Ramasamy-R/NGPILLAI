import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UpdationService {
    private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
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
      getjobtracking(consignmentNumber: string): Observable<any> {
        const url = `${this.baseUrl}/getJobTrackingDetails?consignmentNumber=${consignmentNumber}`;
        return this.http.get<any>(url);
      }
        
      getjobboe(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getBOE?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }
      getjobentry(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getJobEntryAssign?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }
      
    insertboe(payload: any): Observable<any> {
     const url = `${this.baseUrl}/insertBOE?`
    return this.http.post<any>(url,payload);
    }
  updateboe(payload: any): Observable<any> {
    const url = `${this.baseUrl}/updateBOE?`
      return this.http.put<any>(url,payload);
    }
    deleteboe(consignmentId: number): Observable<any> {
      const url = `${this.baseUrl}/deleteBOE?consignmentId=${consignmentId}&flag=1`;
      return this.http.delete(url);
    }

}