// src/app/state/order.actions.ts

export const ORDER_SUCCESS = '[Order] Order Success';
export const ORDER_FAILURE = '[Order] Order Failure';

export interface OrderSuccessAction {
  type: typeof ORDER_SUCCESS;
  payload: any;
}

export interface OrderFailureAction {
  type: typeof ORDER_FAILURE;
  payload: any;
}

export type OrderActions = OrderSuccessAction | OrderFailureAction;

export const orderSuccess = (response: any): OrderSuccessAction => ({
  type: ORDER_SUCCESS,
  payload: response,
});

export const orderFailure = (error: any): OrderFailureAction => ({
  type: ORDER_FAILURE,
  payload: error,
});
