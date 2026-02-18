import { createReducer, on } from '@ngrx/store';
import { loadCategory, localCategorySuccess } from './async.action';
import { CategoryDataType } from './model';

export interface CategoryState {
  category: CategoryDataType[];
  loading: boolean;
}

export const initialState: CategoryState = {
  category: [],
  loading: false,
};

export const categoryReducer = createReducer(
  initialState,
  on(loadCategory, (state: any) => ({
    ...state,
    loading: true,
  })),
  on(localCategorySuccess, (state: any, { category }) => ({
    ...state,
    category,
    loading: false,
  })),
);
