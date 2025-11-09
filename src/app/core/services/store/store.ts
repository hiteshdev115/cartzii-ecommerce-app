/* tslint:disable: import-blacklist */
import {select, Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {takeWhile} from 'rxjs/operators';
import {BehaviorSubject} from 'rxjs';

import * as fromRoot from '../../../store/reducers/index.reducer';
import * as fromAppState from '../../../store/reducers/app-state.reducer';
import * as fromAppStateActions from '../../../store/actions/app-state.action';
import * as fromAppUser from '../../../store/reducers/app-user.reducer';
import * as fromAppUserActions from '../../../store/actions/app-user.action';
import {
  ApplicationPage,
  Language,
  Province
} from '../../models/common.enum';

import {Storage} from './../storage';

/**
 * This is to be used as a drop in replacement for ngrx store.
 * Any addition to the redux store should be reflected here.
 * Also, bundleAdd custom methods to abstract direct dispatch of actions
 */
@Injectable({
  providedIn: 'root'
})
export class StoreService {
  appState$: BehaviorSubject<fromAppState.AppState> = new BehaviorSubject(fromAppState.initialState);
  appUser$: BehaviorSubject<fromAppUser.AppUserState> = new BehaviorSubject(fromAppUser.initialState);
  alive = true;
  checkProvinceMismatch: (reload?: boolean) => boolean = (reload?: boolean) => false;
  // checkProvinceMismatch is reassigned with checkProvinceMismatch fn from Rchuserservice, to resolve circular dependancy.

  constructor(
    private store: Store<fromRoot.State>,
    private storageService: Storage
  ) {
    this.store.pipe(
      select(fromRoot.getAppStateSelector),
      takeWhile(() => this.alive)
    ).subscribe(appState => this.appState$.next(appState));

    this.store.pipe(
      select(fromRoot.getAppUserSelector),
      takeWhile(() => this.alive)
    ).subscribe(appUser => this.appUser$.next(appUser));
  }

  public clearEverything() {
    this.storageService.clearEverything();
    // TODO: not sure to clear store values or not
  }

  public teardown() {
    this.alive = false;
  }

  public setAppPage(applicationPage: ApplicationPage) {
    console.log("store service set app page called", applicationPage);
    this.store.dispatch(new fromAppStateActions.SetAppPage(applicationPage));
  }

  public setAddToCartAllowed(val: boolean) {
    this.store.dispatch(new fromAppStateActions.SetAddToCartAllowed(val));
  }

  public setLanguage(language: Language) {
    this.store.dispatch(new fromAppUserActions.SetLanguage(language));
    this.storageService.setLanguage(language);
  }

  public setProvince(province: Province) {
    this.store.dispatch(new fromAppUserActions.SetProvince(province));
    this.storageService.setProvince(province);
  }
}
