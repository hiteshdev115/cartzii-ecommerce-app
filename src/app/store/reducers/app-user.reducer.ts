import { Language, Province } from './../../core/models/common.enum';
import {AppUserActions, AppUserActionTypes} from '../actions/app-user.action';

export interface AppUserState {
  language: Language;
  province: Province;
}

export const initialState: AppUserState = {
  language: Language.EN,
  province: Province.ON
  
};

export function reducer(state: AppUserState = initialState, action: AppUserActions): AppUserState {
  switch (action.type) {
    case AppUserActionTypes.SetProvince: {
      return {...state, province: action.payload};
    }
    case AppUserActionTypes.SetLanguage: {
      return {...state, language: action.payload};
    }
    default: {
      return state;
    }
  }
}

export const getAppUser = (state: AppUserState) => state;
