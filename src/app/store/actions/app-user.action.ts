/* tslint:disable: max-classes-per-file */
/* tslint:disable: import-blacklist */
import {Action} from '@ngrx/store';

import * as fromUser from '../reducers/app-user.reducer';
import {
  Language,
  Province,
} from '../../core/models/common.enum';

export enum AppUserActionTypes {
  SetProvince = '[AppUser] SetProvince',
  SetLanguage = '[AppUser] SetLanguage',
}

export class SetProvince implements Action {
  readonly type = AppUserActionTypes.SetProvince;

  constructor(
    public payload: Province
  ) {
  }
}

export class SetLanguage implements Action {
  readonly type = AppUserActionTypes.SetLanguage;

  constructor(
    public payload: Language
  ) {
  }
}

export type AppUserActions =
  | SetProvince
  | SetLanguage;
