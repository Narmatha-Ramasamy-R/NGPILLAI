import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { retry, catchError } from 'rxjs/operators';
import { Constant } from '../constant/constant';

@Injectable({
  providedIn: 'root'
})
export class MasterServiceService {
  base_api = 'http://localhost/fileupload-api/'
  constructor(private http: HttpClient) { }
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  }
  delete_des(id: string){
    return this.http.delete('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/v1_SP_ds_ticket_sales_Delete/'+id).pipe(retry(2))
  }
  get_des_tab(id: string,point_id: string){
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/v1_SP_ds_ticket_sales_Select?ticket_id='+id+'&point_id='+point_id).pipe(retry(2))
  }
  Update_des(item: any) {
    return this.http.put('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/v1_SP_ds_ticket_sales_Update', JSON.stringify(item)).pipe(retry(2))
  }
get_des_insert(item: any){
  return this.http.post('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/v1_SP_ds_ticket_sales_Insert', JSON.stringify(item)).pipe(retry(2))
}
  get_des(){
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/v1_SP_m_ticket_destination_Select').pipe(retry(2))
  }
  get_country(){
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Master/ST_Master_php_testing/index.php/get_country').pipe(retry(2))
  }
  getCountry() {
    return this.http.get(Constant.CONSTANT_API3 + 'get_country').pipe(retry(2))
  }
  get_deliverd(values: { origin_country: string; dest_country: string; branch: string; fromdate: string; todate: string; }){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_Report_Admin_get_delivered?origin_country='+values.origin_country+'&dest_country='+values.dest_country+'&branch='+values.branch+'&fromdate='+values.fromdate+'&todate='+values.todate).pipe(retry(2))
  }
  get_undeliverd(values: { origin_country: string; dest_country: string; delivery_area_id: string; region_id: string; branch: string; fromdate: string; todate: string; }){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_Report_Admin_get_Undelivered?origin_country='+values.origin_country+'&dest_country='+values.dest_country+'&delivery_area_id='+values.delivery_area_id+'&region_id='+values.region_id+'&branch='+values.branch+'&fromdate='+values.fromdate+'&todate='+values.todate).pipe(retry(2))
  }
  get_area(id: string){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_get_loading_delivery_area_by_region?region_id_area='+id).pipe(retry(2))
  }
  get_branchwise(values: { country: string; branch: string; fromdate: string; todate: string; }){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_Report_Admin_get_branch_stock?country='+values.country+'&branch='+values.branch+'&fromdate='+values.fromdate+'&todate='+values.todate).pipe(retry(2))
  }
  insertExpesneList(data: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API + 'insertExpesneList', JSON.stringify(data), this.httpOptions).pipe(retry(1))
  }
  getConsignmentBilling(datas: { from_date: string; to_date: string; }): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/getConsignmentBilling?from_date=" + datas.from_date + "&to_date=" + datas.to_date).pipe(retry(2))
  }
  o_billing_expense_get_based_on_cm(id: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API + "read/o_billing_expense_get_based_on_cm?id=" + id ).pipe(retry(2))
  }
  getwharehouse(values: { country: string; exchange_point_id: string; fromdate: string; todate: string; }){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_Report_Admin_get_warehouse_stock?country='+values.country+'&exchange_point_id='+values.exchange_point_id+'&fromdate='+values.fromdate+'&todate='+values.todate).pipe(retry(2))

  }
  InsertVoucher(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN+'insert_payment_voucher', JSON.stringify(userItem), this.httpOptions).pipe(retry(2))
  }
  updateVoucher(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN+'update_payment_voucher', JSON.stringify(userItem), this.httpOptions).pipe(retry(2))
  }
  printPdf(num: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'download_voucher?no='+num)
  }
  getVoucher(id: string,_t: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN+'v1_get_payment_voucher?date='+id+'&_t='+_t)
  }
  deleteVoucher(id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN+'deleteVoucher?_id='+id)
  }
  get_region(country_code: string){
    return this.http.get(Constant.CONSTANT_API3+'get_regionname_by_country?country_code='+country_code).pipe(retry(2))
  
  }
  get_agent_report(values: { country: string; agent_point_id: string; fromdate: string; todate: string; }){
    return this.http.get(Constant.CONSTANT_API + 'v1_SP_Report_Admin_get_agent_stock?country='+values.country+'&agent_point_id='+values.agent_point_id+'&fromdate='+values.fromdate+'&todate='+values.todate).pipe(retry(2))

  }
  getagent(){
    return this.http.get( 'http://65.0.1.125:81/stcargo.net/ST_Master/ST_Master_php_testing/index.php/get_booking_agent')
  }
  get_country_warehouse(id: string) {
    return this.http.get( 'http://65.0.1.125:81/stcargo.net/ST_Master/ST_Master_php_testing/index.php/get_country_based_WH?id='+id)
  }
  get_origin(id: string){
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Master/ST_Master_php_testing/index.php/get_loading_country_based_origin?country_code='+id).pipe(retry(2))
  }
  get_pdf(id: string,point_id: string): Observable<any>{
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/ticket_print_pdf?ticket_id='+id+'&point_id='+point_id).pipe(retry(2))
  }
  get_pdf_label(id: string,point_id: string): Observable<any>{
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin/St_api_php_booking/index.php/ticket_print_pdf_new?ticket_id='+id+'&point_id='+point_id).pipe(retry(2))
  }
  getLogin(id: string):Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_login?id=' + id).pipe(retry(2))
  }
  change_cp(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'change_ps', JSON.stringify(userItem)).pipe(retry(2))
  }
  request_send(id: string,num: string,pr: string) {
    return this.http.get('http://www.saudialert.com/pushsms.php?username=jaheerst&api_password=6f5f5fd21npkryfg4&sender=ST-CARGO-AD&to='+num+'&message=One Time Password for your application is '+id+'&priority='+pr+'&e_id=123&t_id=112')
  }
  branch_bulk(userItem: any): Observable<any> {
    return this.http.post('http://65.0.1.125:81/stcargo.net/ST_Master/ST_Master_php_testing/index.php/branch_bulk_upload', JSON.stringify(userItem)).pipe(retry(2))
  }
  request_send_log(num: string,mail: string):Observable<any> {
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin_v1/send_email/index.php/request_send_log?no='+num+'&mail='+mail)
  }
  get_print_inv_pdf(num: string) {
    return this.http.get('http://65.0.1.125:81/stcargo.net/ST_Origin_v1/St_cargo_origin_api/index.php/get_manifest_dispatch_report?No='+num)
  }
  ins_track_history(no: string,pnt: string,usr: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'ins_track_history?invNo='+no+'&pnt='+pnt+'&usr='+usr)
  }
  get_track_history(no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_track_history?pnt='+no)
  }
  getDestination_receiving_f_branch(point_type: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_receiving_f_branch?point_type=' + point_type).pipe(retry(2))
  }
  getManifest_receiving_f_branch(pointId: string,f: string,t: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_receiving_f_branch?pointId=' + pointId+'&f='+f+'&t='+t).pipe(retry(2))
  }
  InsertManifest_receiving_f_branch(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_receiving_f_branch', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_receiving_f_branch(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_manifest_receiving_f_branch', JSON.stringify(item)).pipe(retry(2))
  }
  deleteManifest_receiving_f_branch(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_manifest_receiving_f_branch/' + id).pipe(retry(2))
  }
  getDestination_receiving_f_warehouse(point_type: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_receiving_f_warehouse?point_type=' + point_type).pipe(retry(2))
  }
  getManifest_receiving_f_warehouse(pointId: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_receiving_f_warehouse?pointId=' + pointId).pipe(retry(2))
  }
  InsertManifest_receiving_f_warehouse(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_receiving_f_warehouse', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_receiving_f_warehouse(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_manifest_receiving_f_warehouse', JSON.stringify(item)).pipe(retry(2))
  }
  deleteManifest_receiving_f_warehouse(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_manifest_receiving_f_warehouse/' + id).pipe(retry(2))
  }
  getDestination_B_To_B(point_type: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_b_to_b?point_type=' + point_type).pipe(retry(2))
  }
  getDestination_branch_new(point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_branch_new?point_id=' + point_id).pipe(retry(2))
  }
  getDestination_warehouse_new(point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_warehouse_new?point_id=' + point_id).pipe(retry(2))
  }
  getDestination_dispatch(cid: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_dispatch_dest?cid=' + cid).pipe(retry(2))
  }
  getManifest_B_To_B(pointId: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_b_to_b?pointId=' + pointId).pipe(retry(2))
  }
  InsertManifest_B_To_B(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_b_to_b', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_B_To_B(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_manifest_b_to_b', JSON.stringify(item)).pipe(retry(2))
  }
  deleteManifest_B_To_B(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_manifest_b_to_b/' + id).pipe(retry(2))
  }
  getDestination_B_To_W(point_type: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_b_to_w?point_type=' + point_type).pipe(retry(2))
  }
  getManifest_b_to_w(pointId: string,f: string,t: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_b_to_w?pointId=' + pointId+'&f='+f+'&t='+t).pipe(retry(2))
  }
  InsertManifest_b_to_w(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_b_to_w', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_b_to_w(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_manifest_b_to_w', JSON.stringify(item)).pipe(retry(2))
  }
  deleteManifest_b_to_w(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_manifest_b_to_w/' + id).pipe(retry(2))
  }
  //receiving
  getPackingConditionReceivingBranch() {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_packing_condition_receiving_branch').pipe(retry(2))
  }
  getRackReceivingBranch(current_point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_rack_receiving_branch?current_point_id=' + current_point_id).pipe(retry(2))
  }
  getPalleteReceivingBranch(wh_rack_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_pallete_receiving_branch?wh_rack_id=' + wh_rack_id).pipe(retry(2))
  }
  getNonClearedCartonDetailsReceivingBranch(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_non_cleared_cartondetails_receiving_branch?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  getStopCartonDetailsReceivingBranch(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stopcarton_details_receiving_branch?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  getReceivedConsignmentNumberReceivingBranch(manifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_received_consignment_number_receiving_branch?manifestNumber=' + manifestNumber).pipe(retry(2))
  }
  getClearedCartonDetailsReceivingBranch(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_cleared_carton_details_receiving_branch?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  getassignbyinvoice_no_receiving_branch(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_invoice_details_receiving_branch?invoice_no=' + invoice_no).pipe(retry(2))
  }
  InsertReceivingBranch(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_receiving_branch', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateReceivingBranch(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_receiving_branch', JSON.stringify(item)).pipe(retry(2))
  }
  deleteClearedCartonReceivingBranch(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_cleared_carton_receiving_branch/' + id).pipe(retry(2))
  }
  deleteClearedCartonReceivingBranchall(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'delete_cleared_carton_receiving_branch_all', JSON.stringify(userItem)).pipe(retry(2))
  }
  getDestination_from_booking_agent(point_type: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_destination_from_booking_agent?point_type=' + point_type).pipe(retry(2))
  }
  getManifest_from_booking_agent(pointId: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_from_booking_agent?pointId=' + pointId).pipe(retry(2))
  }
  InsertManifest_from_booking_agent(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_from_booking_agent', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_from_booking_agent(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_manifest_from_booking_agent', JSON.stringify(item)).pipe(retry(2))
  }
  deleteManifest_from_booking_agent(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_manifest_from_booking_agent/' + id).pipe(retry(2))
  }
  // receiving booking agent
  getPackingConditionfrom_boooking_agnet() {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_packing_condition_from_boooking_agnet').pipe(retry(2))
  }
  getRackfrom_boooking_agnet(current_point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_rack_from_boooking_agnet?current_point_id=' + current_point_id).pipe(retry(2))
  }
  getPalletefrom_boooking_agnet(wh_rack_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_pallete_from_boooking_agnet?wh_rack_id=' + wh_rack_id).pipe(retry(2))
  }
  getNonClearedCartonDetailsfrom_boooking_agnet(p_currentManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_non_cleared_cartondetails_from_boooking_agnet?p_currentManifestNumber=' + p_currentManifestNumber).pipe(retry(2))
  }
  getStopCartonDetailsfrom_boooking_agnet(p_currentManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stopcarton_details_from_boooking_agnet?p_currentManifestNumber=' + p_currentManifestNumber).pipe(retry(2))
  }
  getReceivedConsignmentNumberfrom_boooking_agnet(manifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_received_consignment_number_from_boooking_agnet?manifestNumber=' + manifestNumber).pipe(retry(2))
  }
  getClearedCartonDetailsfrom_boooking_agnet(p_currentManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_cleared_carton_details_from_boooking_agnet?p_currentManifestNumber=' + p_currentManifestNumber).pipe(retry(2))
  }
  Insertfrom_boooking_agnet(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_from_boooking_agnet', JSON.stringify(userItem)).pipe(retry(2))
  }
  Updatefrom_boooking_agnet(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_from_boooking_agnet', JSON.stringify(item)).pipe(retry(2))
  }
  deleteClearedCartonfrom_boooking_agnet(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_cleared_carton_from_boooking_agnet/' + id).pipe(retry(2))
  }
  //receiving  warehouse
  getPackingConditionreceiving_warehouse() {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_packing_condition_receiving_warehouse').pipe(retry(2))
  }
  getRackreceiving_warehouse(current_point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_rack_receiving_warehouse?current_point_id=' + current_point_id).pipe(retry(2))
  }
  getPalletereceiving_warehouse(wh_rack_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_pallete_receiving_warehouse?wh_rack_id=' + wh_rack_id).pipe(retry(2))
  }
  getNonClearedCartonDetailsreceiving_warehouse(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_non_cleared_cartondetails_receiving_warehouse?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  getStopCartonDetailsreceiving_warehouse(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stopcarton_details_receiving_warehouse?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  getReceivedConsignmentNumberreceiving_warehouse(manifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_received_consignment_number_receiving_warehouse?manifestNumber=' + manifestNumber).pipe(retry(2))
  }
  getClearedCartonDetailsreceiving_warehouse(p_currentManifestNumber: string, p_refManifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_cleared_carton_details_receiving_warehouse?p_currentManifestNumber=' + p_currentManifestNumber + '&p_refManifestNumber=' + p_refManifestNumber).pipe(retry(2))
  }
  Insertreceiving_warehouse(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_receiving_warehouse', JSON.stringify(userItem)).pipe(retry(2))
  }
  Updatereceiving_warehouse(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_receiving_warehouse', JSON.stringify(item)).pipe(retry(2))
  }
  deleteClearedCartonreceiving_warehouse(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_cleared_carton_receiving_warehouse/' + id).pipe(retry(2))
  }
  deleteClearedCartonreceiving_warehouseall(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'delete_cleared_carton_receiving_warehouse_all', JSON.stringify(userItem)).pipe(retry(2))
  }
  getstock_B_To_B(manifest: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stock_b_to_b?manifest=' + manifest).pipe(retry(2))
  }
  get_non_booking_B_To_B(manifest: string, childmanifest: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_non_booking_b_to_b?manifest=' + manifest + '&childmanifest=' + childmanifest).pipe(retry(2))
  }
  get_booking_B_To_B(manifest: string, childmanifest: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_booking_b_to_b?manifest=' + manifest + '&childmanifest=' + childmanifest).pipe(retry(2))
  }
  getInvoiceCartonDetailsreceiving_warehouse(barcode_no: string, manifestNumber: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_invoice_carton_details_receiving_warehouse?barcode_no=' + barcode_no + '&manifestNumber=' + manifestNumber).pipe(retry(2))
  }
  getStockDetailsgodown_b_to_b(point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stockdetailsgodown_b_to_b?point_id=' + point_id).pipe(retry(2))
  }
  getStockDetailsgodown_b_to_b_details(point_id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_stockdetailsgodown_b_to_b_details?point_id=' + point_id).pipe(retry(2))
  }
  InsertForwardingBranchBooking(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_forwarding_branch_booking', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateForwardingBranchBooking(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_forwarding_branch_booking', JSON.stringify(item)).pipe(retry(2))
  }
  deleteForwardingBranchBooking(mf_details_id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'delete_forwarding_branch_booking/' + mf_details_id).pipe(retry(2))
  }
  deleteForwardingBranchBookingall(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'delete_forwarding_branch_booking_all', JSON.stringify(userItem)).pipe(retry(2))
  }
  InsertNonbookToBookBulk(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_nonbook_to_book_bulk', JSON.stringify(userItem)).pipe(retry(2))
  }
  getconfigure_destination_b_to_b() {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_configure_destination_b_to_b').pipe(retry(2))
  }
  getReasonCombobox_b_to_b(getStatusTypeId: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_reason_combobox_b_to_b?getStatusTypeId=' + getStatusTypeId).pipe(retry(2))
  }
  getfrom_branch_reci_available_manifest(sourcePointId: string, destinationPointId: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_from_branch_reci_available_manifest?sourcePointId=' + sourcePointId + '&destinationPointId=' + destinationPointId).pipe(retry(2))
  }
  getPostbookingPdf(point_id: string, manifest_number: string) {
    return this.http.get(Constant.CONSTANT_API2 + 'get_postbooking_pdf?point_id=' + point_id + '&manifest_number=' + manifest_number).pipe(retry(2))
  }
  getPostbookingPdfopen(point_id: string, manifest_number: string,TotalInvoice: string,BookingDate: string,
    TotalCarton: string,VehicleNo: string,BookedBy: string,TotalWeight: string,DriverName: string,DriverNo: string) {
    return this.http.get(Constant.CONSTANT_API2 + 'download/hawb_print_label?point_id=' + point_id + '&manifest_number=' 
    + manifest_number+'&TotalInvoice='+TotalInvoice+'&BookingDate='+BookingDate+'&TotalCarton='+
    TotalCarton+'&VehicleNo='+VehicleNo+'&BookedBy='+BookedBy+'&TotalWeight='+TotalWeight+'&DriverName='+
    DriverName+'&DriverNo='+DriverNo).pipe(retry(2))
  }
  getShipmentMode() {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_shipment_mode').pipe(retry(2))
  }
  getShipmentCompany(id: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_shipment_company?id=' + id).pipe(retry(2))
  }
  getdesAgent(id: string,c: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'getdes_Agent?_t_id='+id+'&_c_id='+c).pipe(retry(2))
  }
  InsertManifest_DP_to_SC(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_manifest_Dispatch_to_sCompany', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateManifest_DP_to_SC(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'update_manifest_Dispatch_to_sCompany', JSON.stringify(userItem)).pipe(retry(2))
  }
  deleteManifest_DP_to_SC(id: string) {
    return this.http.delete(Constant.CONSTANT_API_ORIGIN + 'deleteManifest_DP_to_SC/' + id).pipe(retry(2))
  }
  getManifest_DP_to_SC(pointId: string,s: string,e: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_DP_to_SC?pointId=' + pointId+'&f='+s+'&t='+e).pipe(retry(2))
  }
  insertDispatch(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'Dispatch_manifest_to_sCompany', JSON.stringify(userItem)).pipe(retry(2))
  }
  insertunDispatch(mf_no: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'UnDispatch_manifest_to_sCompany?mf_no=' + mf_no).pipe(retry(2))
  }
  export_manifest(mf_no: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'export_manifest?no=' + mf_no).pipe(retry(2))
  }
  ktm_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/writeDispatchExcelKTM',data).pipe(retry(2))
  }
  ubccj_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/writeDispatchExcelUb_Cjj',data).pipe(retry(2))
  }
  packing_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/writeDispatchExcelPackingList',data).pipe(retry(2))
  }
  checklist_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/writeDispatchExcelchecklist',data).pipe(retry(2))
  }
  courier_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/DRCourierManifest',data).pipe(retry(2))
  }
  delivery_manifest(data: any): Observable<any> {
    return this.http.post('http://65.0.1.125:8080/DrCourierReport_V1/st_cargo/sit/private/v1/prelogin/report/DRCourierDeliveryManifest',data).pipe(retry(2))
  }
  export_dispatch_manifest(mf_no: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manifest_dispatch_report_export?no=' + mf_no).pipe(retry(2))
  }
  getClr_Org(): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_clr_Org?no=').pipe(retry(2))
  }
  non_booked_ctn(mf_no: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_nonBooked_Ctn?mf_no='+mf_no).pipe(retry(2))
  }
  booked_ctn(mf_no: string): Observable<any> {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_Booked_Ctn?mf_no='+mf_no).pipe(retry(2))
  }
  InsertToGoCargo(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API_ORIGIN + 'insert_to_go_cargo', JSON.stringify(userItem)).pipe(retry(2))
  }
  UpdateToGoCargo(item: any): Observable<any> {
    return this.http.put(Constant.CONSTANT_API_ORIGIN + 'update_to_go_cargo', JSON.stringify(item)).pipe(retry(2))
  } 
  // hawb Allocation 
  
  getBranchHawbAllocation(point_type: string,point_id: string) {
    return this.http.get(Constant.CONSTANT_API + 'get_branch_allocation?point_type=' + point_type + '&point_id=' + point_id).pipe(retry(2))
  }
  getBranchName(location_type: string,location_id: string) {
    return this.http.get(Constant.CONSTANT_API + 'get_branch_master?location_type=' + location_type + '&location_id=' + location_id).pipe(retry(2))
  }
  getBranchStockStartNo(issueingpointId: string, receivingpointid: string,pointcodeprefix: string) {
    return this.http.get(Constant.CONSTANT_API + 'get_branch_stock_startNo?issueingpointId=' + issueingpointId + '&receivingpointid=' + receivingpointid  + '&pointcodeprefix=' + pointcodeprefix).pipe(retry(2))
  }
  InsertBranchAllocation(userItem: any): Observable<any> {
    return this.http.post(Constant.CONSTANT_API + 'insert_branch_allocation', JSON.stringify(userItem)).pipe(retry(2))
  }
  deleteBranchAllocation(c_note_issue_id: string,awb_starting_no: string,awb_ending_no: string,issuing_point_id: string,receiving_point_id: string) {
    return this.http.delete(Constant.CONSTANT_API + 'delete_Branch_Allocation/' + c_note_issue_id +'/' + awb_starting_no + '/' +awb_ending_no + '/'+issuing_point_id+'/'+receiving_point_id).pipe(retry(2))
  }

  // Quick Tracking
  getQuickTracking(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_quick_tracking?invoice_no=' + invoice_no).pipe(retry(2))
  }

  // Admin Tracking
  getInvoiceTracking(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_invoice_tracking?invoice_no=' + invoice_no).pipe(retry(2))
  }
  getCtnCmTracking(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_ctn_cm_tracking?invoice_no=' + invoice_no).pipe(retry(2))
  }
  getCartonCurrentStatus(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_carton_current_status?invoice_no=' + invoice_no).pipe(retry(2))
  }
  getCartonSummary(invoice_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_carton_summary?invoice_no=' + invoice_no).pipe(retry(2))
  }
  getCtnOprDate(invoice_no: string,carton_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_ctn_opr_date?invoice_no=' + invoice_no + '&carton_no=' + carton_no).pipe(retry(2))
  }
  getCartonTracking(invoice_no: string,carton_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_carton_tracking?invoice_no=' + invoice_no + '&carton_no=' + carton_no).pipe(retry(2))
  }
  getDeliveryTracking(invoice_no: string,carton_no: string) {
    return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_delivery_tracking?invoice_no=' + invoice_no + '&carton_no=' + carton_no).pipe(retry(2))
  }
    //DLY Schedule---------------------------------------
    Get_dly_schedule() {
      return this.http.get(Constant.CONSTANT_API + 'getDLY_schedule').pipe(retry(2))
    }
    Insert_dly_schedule(userItem: any): Observable<any> {
      return this.http.post(Constant.CONSTANT_API + 'insertDLY_schedule', JSON.stringify(userItem)).pipe(retry(2))
    }
    Update_dly_schedule(item: any): Observable<any> {
      return this.http.post(Constant.CONSTANT_API + 'updateDLY_schedule', JSON.stringify(item)).pipe(retry(2))
    }
    delete_dly_schedule(id: string) {
      return this.http.delete(Constant.CONSTANT_API + 'deleteDLY_schedule/' + id).pipe(retry(2))
    }
    //DLY Schedule-------------------------------------------------

    //DLY Schedule---------------------------------------
    getBranchRate() {
      return this.http.get(Constant.CONSTANT_API + 'getBranchRate').pipe(retry(2))
    }
    InsertBranchRate(userItem: any): Observable<any> {
      return this.http.post(Constant.CONSTANT_API + 'insertBranchRate', JSON.stringify(userItem)).pipe(retry(2))
    }
    UpdateBranchRate(item: any): Observable<any> {
      return this.http.post(Constant.CONSTANT_API + 'updateBranchRate', JSON.stringify(item)).pipe(retry(2))
    }
    deleteBranchRate(id: string) {
      return this.http.delete(Constant.CONSTANT_API + 'deleteBranchRate/' + id).pipe(retry(2))
    }
    getWarehouse() {
      return this.http.get(Constant.CONSTANT_API + 'get_Warehouse').pipe(retry(2))
    }
    getOriginBranchs() {
      return this.http.get(Constant.CONSTANT_API + 'get_origin_branch').pipe(retry(2))
    }
    get_ServiceArea() {
      return this.http.get(Constant.CONSTANT_API + 'getServiceArea').pipe(retry(2))
    }
    GetRegion() {
      return this.http.get(Constant.CONSTANT_API + 'get_Region').pipe(retry(2))
    }
    getTransit() {
      return this.http.get(Constant.CONSTANT_API + 'get_transit').pipe(retry(2))
    }
    getStockPdfopen(point_id: string) {
      return this.http.get(Constant.CONSTANT_API2 + 'download/stock_pdf?point_id=' + point_id).pipe(retry(2))
    }
    getClrorg() {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_clr_org').pipe(retry(2))
    }
    getveh_ship_com(vh_no: string): Observable<any> {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_veh_id_shi_com?vh_no='+vh_no).pipe(retry(2))
    }
    getBranchRateDashBoard(ip_branch: string) {
      return this.http.get(Constant.CONSTANT_API + 'getBranchRateDashBoard?ip_branch=' + ip_branch).pipe(retry(2))
    }
    getManualInvoiceDetails(invoice_no: string) {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manual_invoice_details?invoice_no=' + invoice_no).pipe(retry(2))
    }
    getManualCartonDetails(carton_no: string,manifestNumber: string,invoice_no: string,oprMode: string) {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manual_carton_details?carton_no=' + carton_no+'&manifestNumber='+manifestNumber+'&invoice_no='+invoice_no+'&oprMode='+oprMode).pipe(retry(2))
    }
    getManualbarcodeDetails(manifestNumber: string,barcode_no: string,oprMode: string) {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'get_manual_carton_details?manifestNumber='+manifestNumber+'&barcode_no='+barcode_no+'&oprMode='+oprMode).pipe(retry(2))
    }
    // 
    v1_SP_Report_Dispatch_Manifest_Wise_clearance_excel(manifest: string): Observable<any> {
      return this.http.get(Constant.CONSTANT_API_ORIGIN + 'v1_SP_Report_Dispatch_Manifest_Wise_clearance_excel?manifest='+manifest).pipe(retry(2))
    }
}
