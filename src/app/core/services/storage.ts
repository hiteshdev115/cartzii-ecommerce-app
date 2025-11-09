import {Injectable} from '@angular/core';
import {CookieService} from 'ngx-cookie-service';
import { Language, Province} from '../../core/models/common.enum';
import {Constants} from '../../core/constants/constants';

import {environment} from '../../../environments/environments';


export enum StorageStore {
  Session = 'session',
  Cookie = 'cookie',
  LocalStorage = 'localStorage'
}

export interface StorageOptions {
  expires?: number | Date;
  path?: string;
  domain?: string;
  secure?: boolean;
  sameSite?: 'Lax' | 'Strict';
}


export interface UserPrefStorage {
  userId?: string;
  userName?:string;
}

export interface SignInUser {
  userEmail: string;
  userName: string;
  userPassword: string;
  userType: number;
}


/**
 * To store data into session or cookies
 * Don't use put, get and delete method outside of this class
 * To store / get / delete any new cookies, bundleAdd it to enum first and then
 * implement methods to manipulate cookie / session storage, this keeps all the cookie / session manipulation
 * code at one place
 */
@Injectable({
  providedIn: 'root'
})
export class Storage {

  /**
   * constructor function
   * @param cookieService
   */
  constructor(
    private cookieService: CookieService
  ) {
  }

  hostUrl = window.location.host.split('.').filter(v => v !== 'www').join('.');

  public clearEverything() {
    this.deleteUserInfo();
  }

  /**
   * get language from cookie
   */
  public getLanguage(): Language {
    return this.fetch('language', StorageStore.Cookie);
  }

  /**
   * set language cookie
   */
  public setLanguage(value: Language) {
    // TODO: MUHAMMAD check the logic once
    const hostUrl = window.location.host.split('.').filter(v => v !== 'www').join('.');
    this.cookieService.set('language', value, 30, '/', hostUrl, true, 'Strict');
    this.cookieService.set('language', value, 30, '/', `.${hostUrl}`, true, 'Strict');
  }
  /**
   * get isSmartStreamTargeted from cookie
   */
  public getIsSmartStreamTargeted(): string {
    return this.fetch('isSmartStreamTargeted', StorageStore.Cookie);
  }

  /**
   * set isSmartStreamTargeted cookie
   */
  public setIsSmartStreamTargeted(value: string) {
    this.cookieService.set('isSmartStreamTargeted', value, 30, '/', 'rogers.com', true, 'Strict');
  }

  /**
   * get Province from cookie
   */
  public getProvince(): Province {
    return this.fetch('province', StorageStore.Cookie);
  }

  /**
   * set Province cookie
   */
  public setProvince(value: Province) {
    const province = value.toUpperCase();
    const hostUrl = window.location.host.split('.').filter(v => v !== 'www').join('.');
    // tslint:disable-next-line:max-line-length
    this.cookieService.set('province', province, 30, '/', undefined, true, 'Strict'); // This was added to update the province cookie of www.rogers.com domain CH-5870
    this.cookieService.set('province', province, 30, '/', `.${hostUrl}`, true, 'Strict');
    if (!environment.production) {
      this.cookieService.set('province', province, 30, '/', '.rogers.com', true, 'Strict');
      if (environment.name === Constants.environment.Local) {
        this.cookieService.set('province', province, 30, '/', 'localhost', true, 'Strict');
      }
    }
  }

  public getUserInfo() {
    const data = this.fetch(Constants.browserSessions.USERINFO, StorageStore.Session) || {};
    // to match with /web/consumer
    // TODO: RAJIV check SELECTED_ACCOUNT_NUMBER vs ACCOUNT_NUMBER
    if (!data.accountNumber && data[Constants.browserSessions.SELECTED_ACCOUNT_NUMBER]) {
      data.accountNumber = data[Constants.browserSessions.SELECTED_ACCOUNT_NUMBER];
    }

    if (!data.subAccountId && data[Constants.browserSessions.SUB_ACCOUNT_ID]) {
      data.subAccountId = data[Constants.browserSessions.SUB_ACCOUNT_ID];
    }
    if (!data.subscriptionId && data[Constants.browserSessions.SUBSCRIPTION_ID]) {
      data.subscriptionId = data[Constants.browserSessions.SUBSCRIPTION_ID];
    }
    return data;
  }

  /**
   * NOT supposed to be updated from outside
   * @param data
   */
  private setUserInfo(data: any) {
    const userInfo = this.getUserInfo();
    data = {
      ...userInfo,
      ...data
    };
    // to match with /web/consumer
    // TODO: RAJIV check SELECTED_ACCOUNT_NUMBER vs ACCOUNT_NUMBER
    this.put(Constants.browserSessions.USERINFO, data, StorageStore.Session);
    if (data.accountNumber && !data[Constants.browserSessions.SELECTED_ACCOUNT_NUMBER]) {
      data[Constants.browserSessions.SELECTED_ACCOUNT_NUMBER] = data.accountNumber;
    }
    if (data.subAccountId && !data[Constants.browserSessions.SUB_ACCOUNT_ID]) {
      data[Constants.browserSessions.SUB_ACCOUNT_ID] = data.subAccountId;
    }
    if (data.subscriptionId && !data[Constants.browserSessions.SUBSCRIPTION_ID]) {
      data[Constants.browserSessions.SUBSCRIPTION_ID] = data.subscriptionId;
    }
    this.put(Constants.browserSessions.USERPREF, data.prefs, StorageStore.Session);
    // TODO: RAJIV REMOVE USERPREF LATER
  }

  public deleteUserInfo() {
    this.delete(Constants.browserSessions.USERINFO, StorageStore.Session);
  }

  public deleteUserPref() {
    this.delete(Constants.browserSessions.USERPREF, StorageStore.Session);
  }


  public getUserPref(): UserPrefStorage {
    // TODO: Rajiv : check the userpref logic
    const userInfo = this.getUserInfo();
    const data = this.fetch(Constants.browserSessions.USERPREF, StorageStore.Session) || {};
    return data || userInfo.prefs || {} ;
  }

  public setUserPref(userPref: UserPrefStorage) {
    const storedUserPref = this.getUserPref() || {};
    userPref = {
      ...storedUserPref,
      ...userPref
    };
    this.setUserInfo({
      prefs: userPref
    });
  }

  /**
   * to store something in session or cookie
   * @param key
   * @param value
   * @param store - null, 'session' or anything else
   * @param options
   */

  /**
   * Unit testing comments: 15th May 2019
   * private method put
   * @param options: no public methods uses the optional params - Please remove
   */

  /**
   * Unit testing comments: 15th May 2019
   * private method put
   * else if part is not at all used - Please remove
   */

  private put(key: string, value: any, store: StorageStore, options?: StorageOptions) {
    if ((value !== null && typeof value === 'object') || Array.isArray(value)) {
      value = JSON.stringify(value);
    }

    if (!store || store === StorageStore.Session) {
      sessionStorage.setItem(key, value);
    } else if (store === StorageStore.LocalStorage) {
      localStorage.setItem(key, value);
    } else {
      if (!options) {
        options = {};
      }

      if (!options.path) {
        options.path = '/';
      }

      if (options.secure !== false) {
        options.secure = true;
      }

      if (!options.expires) {
        const now = new Date();
        // Cookie will expire after 1000 years from now
        const exp = new Date(now.getFullYear() + 1000, now.getMonth(), now.getDate());
        options.expires = exp;
      }

      this.cookieService.set(key, value, options && options.expires, options && options.path,
        options && options.domain, options && options.secure);
    }
  }

  /**
   * to get something from session or cookie
   * @param key
   * @param store - null, 'session' or anything else
   */

  /**
   * Unit testing comments: 15th May 2019
   * private method fetch
   * else if part is not at all used - Please remove
   */

  private fetch(key: string, store?: StorageStore): any {
    let value;
    if (!store || store === StorageStore.Session) {
      value = sessionStorage.getItem(key);
    } else if (store === StorageStore.LocalStorage) {
      value = localStorage.getItem(key);
    } else {
      value = this.cookieService.get(key);
    }
    if (value) {
      try {
        value = JSON.parse(value);
      } catch (e) {
        return value === 'undefined' ? undefined : value === '' ? '' : value;
      }
    }
    return value;
  }

  /**
   * Unit testing comments: 15th May 2019
   * private method delete
   * else part is not at all used - Please remove
   */

  private delete(key: string, store?: StorageStore): void {
    if (!store || store === StorageStore.Session) {
      sessionStorage.removeItem(key);
    } else if (store === StorageStore.LocalStorage) {
      localStorage.removeItem(key);
    } else {
      this.cookieService.delete(key);
    }
  }
}
