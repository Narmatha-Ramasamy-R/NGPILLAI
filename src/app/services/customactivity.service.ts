import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomActivityService{
    private baseUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation';
    private dataUrl='http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/master/getImporterDetails'
    private insertApiUrl = 'http://localhost:8080/ngp_erp_stsV1/ng_pillai/sit/operation/insertCustomActivity';

    constructor(private http: HttpClient) {}
  
      getImporterDetails(): Observable<any> {
        return this.http.get<any>(this.dataUrl);
      }
      getdata(importer_iec_no: number = -1): Observable<any> {
        const url = `${this.baseUrl}/getImporterBasedConsignment?importer_iec_no=${importer_iec_no}`;
        return this.http.get<any>(url);
      }
      getimporter(importer_iec_no:string): Observable<any> {
        const url = `${this.baseUrl}/getImporterBasedConsignment?importer_iec_no=${importer_iec_no}`;
        return this.http.get<any>(url);
      }
      
      getoperation(): Observable<any> {
        const url = `${this.baseUrl}/getOperationStatus?`;
        return this.http.get<any>(url);
      }
      getjobnumber(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getCustomActivity?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }
      getconsignment(consignmentId: string): Observable<any> {
        const url = `${this.baseUrl}/getConsignmentJobEntryAssign?consignmentId=${consignmentId}`;
        return this.http.get<any>(url);
      }
      
    



  insertCustomActivity(payload: any): Observable<any> {
    return this.http.post(this.insertApiUrl, payload);
  }
  deleteCustomActivity(customActivityId: number): Observable<any> {
    const url = `${this.baseUrl}/deleteCustomActivity?customActivityId=${customActivityId}`;
    return this.http.delete(url);
  }
  updateCustomActivity(updatedData: any): Observable<any> {
    const url = `${this.baseUrl}/updateCustomActivity`;
    return this.http.put(url, updatedData);
  }
}