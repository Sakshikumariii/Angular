import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { counterReducer } from '../store/counter.reducer';
import { categoryReducer } from '../store/async.reducer';
import { provideEffects } from '@ngrx/effects';
import { CategoryEffect } from '../store/async.effect';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideStore({ count: counterReducer, category: categoryReducer }),
    provideEffects([CategoryEffect]),
    provideHttpClient(),
  ],
};
