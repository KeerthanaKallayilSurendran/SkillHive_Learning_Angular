import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms'
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar'
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  registerForm:FormGroup

  constructor(private fb:FormBuilder, private api:ApiService, private router:Router, private snackBar:MatSnackBar){
    this.registerForm = this.fb.group({
      name:['',[Validators.required, Validators.minLength(3)]],
      email:['',[Validators.required, Validators.email]],
      password:['',[Validators.required]],
      role:['student',[Validators.required]]
    })
  }

  register(){
    if(this.registerForm.valid){
      this.api.registerAPI(this.registerForm.value).subscribe({
        next:(res:any)=>{
          console.log(res)
          this.snackBar.open(res.message, 'close', {
            duration: 3000,})
          this.router.navigateByUrl('/login')
        },
        error:(err)=>{
          console.error(err)
          this.snackBar.open(err.error.message,'close',{duration:3000})
        }
      })
    }
  }
}
