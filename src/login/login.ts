// import { FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { Component } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { OtpPage } from '../otp-page/otp-page';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-login',
//   imports: [OtpPage, FormsModule, CommonModule],
//   templateUrl: './login.html',
//   styleUrl: './login.css',
// })
// export class Login {
//   name: string = '';
//   password: string = '';

//   // onNameChange(event: Event) {
//   //   const input = event.target as HTMLInputElement;
//   //   this.name = input.value;
//   // }

//   // onPasswordChange(event: Event) {
//   //   const input = event.target as HTMLInputElement;
//   //   this.password = input.value;
//   // }

//   submit() {
//     console.log('Name:', this.name);
//     console.log('Password:', this.password);
//   }

//   resetForm(event: any) {
//     this.name = '';
//     this.password = '';
//     console.log('Form reset from child', event);
//   }

// }

// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
// import { OtpPage } from '../otp-page/otp-page';
// import { CommonModule } from '@angular/common';
// import { debounceTime, filter, switchMap } from 'rxjs';

// @Component({
//   selector: 'app-login',
//   imports: [OtpPage, FormsModule, CommonModule, ReactiveFormsModule],
//   templateUrl: './login.html',
//   styleUrl: './login.css',
// })
// export class Login implements OnInit {
//   loginForm!: FormGroup;

//   constructor(private fb: FormBuilder) {
//     this.loginForm = this.fb.group({
//       name: [''],
//       password: [''],
//     });
//   }

//   ngOnInit(): void {
//     this.loginForm.controls['name'].valueChanges.subscribe((res) => {
//       console.log('valuechange', res);
//     });
//   }

//   resetForm(event: any) {}
//   submit() {}

// }
import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule,FormField],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  categoryFormModel = signal({
    addName:'',
    urlHandler:'',
  });

  

  categoryForm = form(this.categoryFormModel, (schema) => {
    required(schema.addName, { message: 'Name is a required field' });
    required(schema.urlHandler, { message: 'URL Handler is a required field' });
  });

  submit(){
    
  }
}
