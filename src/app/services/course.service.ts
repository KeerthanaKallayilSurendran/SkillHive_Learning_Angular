import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  constructor(private http:HttpClient) { }
  server_url="http://localhost:4001"

  

  addCourseAPI(reqBody:any,token:any){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    })
    return this.http.post(`${this.server_url}/courses/add`, reqBody, {headers})
  }
  getAllCoursesOfInstructorAPI(token:any){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    })
    return this.http.get(`${this.server_url}/courses/view`,{headers})
  }
  editCourseAPI(reqBody:any,token:any,courseId:any){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    })
    return this.http.put(`${this.server_url}/courses/edit/${courseId}`,reqBody,{headers})
  }

  deleteCourseAPI(courseId:any,token:any){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`,
    })
    return this.http.delete(`${this.server_url}/courses/delete/${courseId}`,{headers})
  }

}
