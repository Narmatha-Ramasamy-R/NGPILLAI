import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ChecklistSendService{
    private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
    private dataUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/master/getImporterDetails'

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
        return this.http.get<any>(this.dataUrl);
      }
      getdata(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getConsignmentJobEntryAssign?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }
      getjobtracking(consignmentNumber: string): Observable<any> {
        const url = `${this.baseUrl}/getJobTrackingDetails?consignmentNumber=${consignmentNumber}`;
        return this.http.get<any>(url);
      }
      getchecklist(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getChecklistAPPVERISUBMISSION?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }

}