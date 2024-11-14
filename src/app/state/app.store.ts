// src/app/state/app.store.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { AppState, initialState } from './order/app.state';
import { OrderActions } from './order/order.actions';
import { orderReducer } from './order/order.reducer';

@Injectable({
  providedIn: 'root',
})
export class StoreService {
  private stateSubject: BehaviorSubject<AppState> = new BehaviorSubject<AppState>(initialState);

  // Get the current state of the application
  get state() {
    return this.stateSubject.asObservable();
  }

  // Dispatch an action and update the state accordingly
  dispatch(action: OrderActions) {
    const newState = orderReducer(this.stateSubject.getValue(), action);
    this.stateSubject.next(newState);
  }
}
