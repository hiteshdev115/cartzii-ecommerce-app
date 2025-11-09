import { AppUserActions } from './app-user.action';
import { AppStateActions } from './app-state.action';

export type RootActions = AppUserActions | AppStateActions;
