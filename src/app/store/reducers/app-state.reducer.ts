import {ApplicationPage} from '../../core/models/common.enum';
import {AppStateActions, AppStateActionTypes} from '../actions/app-state.action';

export interface AppState {
  applicationPage: ApplicationPage;
  addToCartAllowed: boolean;
}


export const initialState: AppState = {
  applicationPage: ApplicationPage.BLANK,
  addToCartAllowed: true,
};

export function reducer(appState: AppState = initialState, action: AppStateActions): AppState {
  switch (action.type) {
    case AppStateActionTypes.SetAppPage: {
      console.log("reducer app state called", action.payload);
      return {...appState, applicationPage: action.payload};
    }
    case AppStateActionTypes.SetAddToCartAllowed: {
      return {...appState, addToCartAllowed: action.payload};
    }
    default: {
      return appState;
    }
  }
}

export const getAppState = (appState: AppState) => appState;
