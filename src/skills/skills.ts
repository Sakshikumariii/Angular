import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from '../auth-service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills implements OnInit {
  service = inject(AuthService);

  router = inject(Router);

  // route = inject(ActivatedRoute);
  username = this.service.getUserName();

  ngOnInit() {
    // this.route.queryParams.subscribe((params)=>{
    //   this.username.set(params['username'] || "");
    // });

    const nav = this.router.getCurrentNavigation();
    const state=nav?.extras.state;
    console.log(state);
  }
}
