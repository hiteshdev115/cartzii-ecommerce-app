/* tslint:disable:import-blacklist*/
import {Action, ActionReducer, ActionReducerMap, createFeatureSelector, createSelector, MetaReducer,} from '@ngrx/store';
import * as fromAppUser from './app-user.reducer';
import * as fromAppState from './app-state.reducer';
import { environment } from '../../../environments/environments';
import {storeFreeze} from 'ngrx-store-freeze';

export interface State {
  appUserState: fromAppUser.AppUserState;
  appState: fromAppState.AppState;
}

// Use a broad action type here so each reducer can keep its own specific action union
export const reducers: ActionReducerMap<State, any> = {
  appUserState: fromAppUser.reducer,
  appState: fromAppState.reducer,
};

export function logger(reducer: ActionReducer<State, any>): ActionReducer<State, any> {
  return function (state: State | undefined, action: any): State {
    // Uncomment this if you want to log actions:
    // console.log('Action:', action);
    return reducer(state, action);
  };
}

export const metaReducers: MetaReducer<State>[] = !environment.production
  ? [logger, storeFreeze]
  : [];



export const getAppUserState = createFeatureSelector<fromAppUser.AppUserState>('appUserState');
export const getAppUserSelector = createSelector(getAppUserState, fromAppUser.getAppUser);

export const getAppState = createFeatureSelector<fromAppState.AppState>('appState');
export const getAppStateSelector = createSelector(getAppState, fromAppState.getAppState);
