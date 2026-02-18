import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { mergeMap, map } from 'rxjs';
import { AuthService } from '../auth-service';
import { loadCategory, localCategorySuccess } from './async.action';

@Injectable()
export class CategoryEffect {
  private readonly actions = inject(Actions);

  constructor(private readonly service: AuthService){}

  loadCategory = createEffect(() =>
    this.actions.pipe(
      ofType(loadCategory),          
      mergeMap(() =>
        this.service.getUserList().pipe(
          map((category: any) => localCategorySuccess({  category: category.products  })) 
        )
      )
    )
  );
}
