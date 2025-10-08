import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(private http:HttpClient) { }
  server_url="http://localhost:4001"

  registerAPI(reqBody:any){
    return this.http.post(`${this.server_url}/api/auth/register`,reqBody)
  }

  loginAPI(reqBody:any){
    return this.http.post(`${this.server_url}/api/auth/login`,reqBody)
  }
  
}
