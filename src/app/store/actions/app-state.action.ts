/* tslint:disable:max-classes-per-file */
/* tslint:disable:import-blacklist */
import {Action} from '@ngrx/store';
import {ApplicationPage} from '../../core/models/common.enum';

export enum AppStateActionTypes {
  SetAppPage = '[AppState] AppPage',
  SetAddToCartAllowed = '[AppState] AddToCartAllowed',
}

export class SetAppPage implements Action {
  readonly type = AppStateActionTypes.SetAppPage;

  constructor(
    public payload: ApplicationPage
  ) {
  }
}

export class SetAddToCartAllowed implements Action {
  readonly type = AppStateActionTypes.SetAddToCartAllowed;

  constructor(
    public payload: boolean
  ) {
  }
}

export type AppStateActions =
  SetAppPage | SetAddToCartAllowed;
