// src/app/state/order.reducer.ts

import { AppState, initialState } from './app.state';
import { OrderActions, ORDER_SUCCESS, ORDER_FAILURE } from './order.actions';

export function orderReducer(state: AppState = initialState, action: OrderActions): AppState {
  switch (action.type) {
    case ORDER_SUCCESS:
      return {
        ...state,
        orderResponse: action.payload, // Update state with order response
      };
    case ORDER_FAILURE:
      return {
        ...state,
        orderResponse: null, // Optionally reset order response or handle failure state
      };
    default:
      return state;
  }
}
