import { createAction, props } from "@ngrx/store";
import { CategoryDataType } from "./model";

export const loadCategory=createAction('[Category] load category');
export const localCategorySuccess= createAction('[Category] load category success', props<{category:CategoryDataType[]}>());