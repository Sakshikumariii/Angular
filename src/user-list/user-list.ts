// import { Component, inject, OnInit } from '@angular/core';
// import { AuthService } from '../auth-service';
// import { Router } from '@angular/router';
// import { mergeMap, switchMap, toArray } from 'rxjs';
// import { of } from 'rxjs';

// @Component({
//   selector: 'app-user-list',
//   imports: [],
//   templateUrl: './user-list.html',
//   styleUrl: './user-list.css',
// })
// export class UserList implements OnInit {
//   private readonly userService = inject(AuthService);
//   router = inject(Router);
//   userList: any = [];
//   productDetails: any[] = [];
//   // ngOnInit(): void {
//   //   this.userService.getUserList().subscribe({
//   //     next: (res) => {
//   //       console.log(res.products);
//   //       this.userList = res.products;
//   //     },
//   //     error: (err) => {
//   //       console.log(err);
//   //     },
//   //   });
//   // }

//   // ngOnInit(): void {
//   //   this.userService
//   //     .getUserList()
//   //     .pipe(
//   //       switchMap((res: any) => {
//   //         console.log('Inside switchMap', res);

//   //         return of(res);
//   //       }),
//   //     )
//   //     .subscribe({
//   //       next: (res: any) => {
//   //         console.log('Final result in subscribe:', res);
//   //         this.userList = res.products;
//   //       },
//   //       error: (err) => {
//   //         console.log(err);
//   //       },
//   //     });
//   // }

//   ngOnInit(): void {
//     this.userService
//       .getUserList()
//       .pipe(
//         mergeMap((res: any) => res.products),

//         mergeMap((product: any) => this.userService.getProductById(product.id)),

//         toArray(),
//       )
//       .subscribe({
//         next: (details: any[]) => {
//           console.log('All product details:', details);
//           this.productDetails = details;
//         },
//         error: (err) => console.error(err),
//       });
//   }
//   navigateToEdit() {
//     this.router.navigate(['/edit-user']);
//     // this.router.navigateByUrl('/edit-user');
//   }
// }

// import { Component, inject, OnInit } from '@angular/core';
// import { AuthService } from '../auth-service';
// import { Router } from '@angular/router';
// import { mergeMap, toArray } from 'rxjs';

// @Component({
//   selector: 'app-user-list',
//   templateUrl: './user-list.html',
//   styleUrl: './user-list.css',
// })
// export class UserList implements OnInit {
//   private readonly userService = inject(AuthService);
//   router = inject(Router);

//   userList: any[] = [];

//   ngOnInit(): void {
//     this.userService
//       .getUserList()
//       .pipe(

//         mergeMap((res: any) => res.products),

//         mergeMap((product: any) => this.userService.getProductById(product.id)),

//         toArray(),
//       )
//       .subscribe({
//         next: (details: any[]) => {
//           console.log('All product details:', details);

//           this.userList = details;
//         },
//         error: (err) => console.error(err),
//       });
//   }

//   navigateToEdit() {
//     this.router.navigate(['/edit-user']);
//   }
// }

import { Component, inject } from '@angular/core';
import { AuthService } from '../auth-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  imports: [CommonModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserList {
  private readonly userService = inject(AuthService);

  usersResource = this.userService.getUserList();
}
