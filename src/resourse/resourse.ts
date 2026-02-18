import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../auth-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Appstore } from '../store/counter.reducer';
import { select, Store } from '@ngrx/store';
import { decrement, increment } from '../store/counter.action';
import { selectCategory, selectLoading } from '../store/async.selector';
import { loadCategory } from '../store/async.action';

@Component({
  selector: 'app-resourse',
  imports: [CommonModule, FormsModule],
  templateUrl: './resourse.html',
  styleUrl: './resourse.css',
})
export class Resourse {
  firstName: any;

  router = inject(Router);
  userService = inject(AuthService);

  store = inject(Store<Appstore>);
  counter: any;

  category = this.store.select(selectCategory);
  loading = this.store.select(selectLoading);

  constructor() {}

  ngOnInit(): void {
    this.counter = this.store.pipe(select('count'));
    this.store.dispatch(loadCategory());
  }
  addResourse() {
    const fullName = this.firstName;
    this.userService.setUserName(fullName);
  }
  navigateToSkills() {
    // this.router.navigate(['/skills'],{
    //   queryParams: { name: this.firstName },
    // });

    this.router.navigate(['/skills'], {
      state: { name: this.firstName },
    });
  }
  handleIncrement() {
    this.store.dispatch(increment());
  }
  handleDecrement() {
    this.store.dispatch(decrement());
  }
}
