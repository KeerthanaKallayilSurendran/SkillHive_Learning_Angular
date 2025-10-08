import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginForm:FormGroup

  constructor(private fb:FormBuilder, private router:Router, private api:ApiService, private snackBar:MatSnackBar){
    this.loginForm = this.fb.group({
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required]]
    })
  }

  login(){
    if(this.loginForm.valid){
      this.api.loginAPI(this.loginForm.value).subscribe({
        next:(res:any)=>{
          sessionStorage.setItem('user',JSON.stringify(res.user))
          this.snackBar.open(res.message,'close',{
            duration:3000
          })
          this.router.navigateByUrl('/')
        },
        error:(err:any)=>{
          this.snackBar.open(err.error.message)
        }
      })
    }
  }
}
