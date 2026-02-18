import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  http = inject(HttpClient);
  // constructor(private readonly http: HttpClient) {}

  getUserList(): Observable<any> {
    return this.http.get('https://dummyjson.com/products');
  }

  getProductById(id: number) {
    return this.http.get(`https://dummyjson.com/products/${id}`);
  }
  username = signal('');

  setUserName(name: any) {
    this.username.set(name);
    console.log(this.username());
  }
  getUserName() {
    return this.username;
  }
}

// import { HttpClient, httpResource } from '@angular/common/http';
// import { inject, Injectable, signal } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class AuthService {
//   private http = inject(HttpClient);

//   getUserList() {
//     return httpResource<any>(() => 'https://dummyjson.com/products');
//   }

//   getProductById(id: number) {
//     return this.http.get<any>(`https://dummyjson.com/products/${id}`);
//   }

//   username = signal('');

//   setUserName(name: any) {
//     this.username.set(name);
//     console.log(this.username());
//   }
//   getUserName() {
//     return this.username;
//   }
// }
