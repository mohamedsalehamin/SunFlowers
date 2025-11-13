import {t} from 'i18next';
import {Alert} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {axiosAPI, baseUrl} from '../../api/config';
import {GetCookie} from '../../constants/helpers';
import {ActionType} from '../types/types';
import axios from 'axios';
var qs = require('qs');
const queryString = require('query-string');

export const StartLoading = () => {
  return {type: ActionType.LOADING_STARTED, payload: null};
};

export const EndLoading = () => {
  return {type: ActionType.LOADING_END, payload: null};
};

export const addToCart = (
  prodID: number,
  quantity: number,
  selecedOptions: any,
  cb?: () => void,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      let body = `product_id=${prodID}&quantity=${quantity}`;
      selecedOptions.forEach((o: any) => {
        body += `&option[${o.product_option_id}]=${o.option_value_id}`;
      });

      let {data} = await axiosAPI.post(
        `checkout/cart/add&cookie=${cookie}`,
        body,
      );

      dispatch({
        type: ActionType.ADD_TO_CART,
        payload: data.items_count,
      });
      if (data.hasOwnProperty('success')) {
        dispatch(getCart());
        showMessage({
          type: 'success',
          message: t('addedToCart'),
        });
        cb(true);
      }

      if (data.hasOwnProperty('error')) {
        console.log(data.error);

        showMessage({
          type: 'danger',
          message: t('youMustChooseChoices'),
        });
        cb(false);
      }
      console.log('addToCart');
    } catch (error) {
      console.log({error});

      // showMessage({
      //   type: 'danger',
      //   message: Object.keys(error)[0],
      // });
    }
  };
};

export const getCart = () => {
  const source = axios.CancelToken.source();
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      let {data} = await axiosAPI.get(`ocapi/checkout/cart&cookie=${cookie}`, {
        cancelToken: source.token,
      });
      console.log('getCart', data.items_count);

      dispatch({
        type: ActionType.GET_CART,
        payload: data,
      });

      dispatch({
        type: ActionType.ADD_TO_CART,
        payload: data.items_count,
      });
    } catch (error) {
      dispatch(EndLoading());
      if (axios.isCancel(error)) {
        console.log('getCart Request canceled', error.message);
      } else {
        console.log('getCart error', error);
      }
    }
  };
};

export const deleteFromCart = (cartID: number) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      let {data} = await axiosAPI.get(
        `ocapi/checkout/cart&remove=${cartID}&cookie=${cookie}`,
      );

      dispatch({
        type: ActionType.DELETE_FROM_CART,
        payload: data.products,
      });
      dispatch(getCart());
    } catch (error) {
      console.log({error});
    }
  };
};

export const ChangeCartQuanitity = (
  cart_id: number,
  quanitity: number | string,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();

    try {
      let body = `quantity[${cart_id}]=${quanitity}`;
      // body[`quantity[${cart_id}]`] = `${quanitity}`;
      let response = await axiosAPI.post(
        `ocapi/checkout/cart&cookie=${cookie}`,
        body,
      );
      dispatch(getCart());
    } catch (error) {
      dispatch(EndLoading());
    }
  };
};

export const addVoucher = (voucher: string) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      dispatch(StartLoading());
      let {data} = await axiosAPI.post(
        `/extension/total/voucher/voucher&cookie=${cookie}`,
        {
          voucher: voucher,
        },
      );

      if (data.hasOwnProperty('redirect')) {
        showMessage({
          type: 'success',
          message: t('addedd'),
        });
        dispatch(getCart());
        dispatch(EndLoading());
      }
      if (data.hasOwnProperty('error')) {
        showMessage({
          type: 'danger',
          message: data.error,
        });
        dispatch(EndLoading());
      }
    } catch (error) {
      console.log({error});
      dispatch(EndLoading());
    }
  };
};

export const addCoupon = (coupon: string) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      dispatch(StartLoading());

      let {data} = await axiosAPI.post(
        `/extension/total/coupon/coupon&cookie=${cookie}`,
        {
          coupon: coupon,
        },
      );

      if (data.hasOwnProperty('redirect')) {
        showMessage({
          type: 'success',
          message: t('addedd'),
        });
        dispatch(getCart());
        dispatch(EndLoading());
      }
      if (data.hasOwnProperty('error')) {
        showMessage({
          type: 'danger',
          message: data.error,
        });
        dispatch(EndLoading());
      }
    } catch (error) {
      console.log({error});
      dispatch(EndLoading());
    }
  };
};
export const addRewardPoints = (reward: string) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    try {
      dispatch(StartLoading());

      let {data} = await axiosAPI.post(
        `/extension/total/reward/reward&cookie=${cookie}`,
        {
          reward: reward,
        },
      );

      if (data.hasOwnProperty('redirect')) {
        showMessage({
          type: 'success',
          message: t('addedd'),
        });
        dispatch(getCart());
        dispatch(EndLoading());
      }
      if (data.hasOwnProperty('error')) {
        showMessage({
          type: 'danger',
          message: data.error,
        });
        dispatch(EndLoading());
      }
    } catch (error) {
      console.log({error});
      dispatch(EndLoading());
    }
  };
};

export const getAddressessList = () => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const {data} = await axiosAPI.get(
        `ocapi/account/address&cookie=${cookie}`,
      );
      console.log('data.addressesdata.addresses', data.addresses);

      let addresses = data.addresses;

      var address_id = data.address_id;
      if (address_id == 0) {
        address_id =
          Object.keys(addresses).length > 0 ? Object.keys(addresses)[0] : 0;
      }

      dispatch({
        type: ActionType.GET_ADDRESSES_LIST,
        payload: data,
      });

      dispatch({
        type: ActionType.SET_DEFAULT_ADDRESS_ID,
        payload: address_id,
      });

      dispatch({
        type: ActionType.SET_SHIPPING_ADDRESS_ID,
        payload: address_id,
      });
      // dispatch(
      //   setShippingAddressId(address_id, () => {
      //     dispatch(setPaymentAddressId(address_id));
      //   }),
      // );

      // dispatch({
      //   type: ActionType.SET_PAYMNET_ADDRESS_ID,
      //   payload: address_id,
      // });
      // if (address_id) {
      //   axiosAPI
      //     .post(`ocapi/checkout/shipping_address/save&cookie=${cookie}`, {
      //       shipping_address: 'existing',
      //       address_id: address_id,
      //     })
      //     .then(() => {
      //       axiosAPI.post(
      //         `ocapi/checkout/payment_address/save&cookie=${cookie}`,
      //         {
      //           payment_address: 'existing',
      //           address_id: address_id,
      //         },
      //       );
      //     });
      // }
    } catch (error) {
      console.log('get addressess list error', error);
    }
  };
};

export const setShippingAddressId = (
  shipping_address_id: number,
  cb: () => void,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    dispatch({
      type: ActionType.SET_SHIPPING_ADDRESS_ID,
      payload: shipping_address_id,
    });
    console.log({
      shipping_address: 'existing',
      address_id: shipping_address_id,
    });

    console.log('-------22222---------');
    console.log('22222');
    console.log('-------22222---------');

    await axiosAPI
      .post(`ocapi/checkout/shipping_address/save&cookie=${cookie}`, {
        shipping_address: 'existing',
        address_id: shipping_address_id,
      })
      .then(data => {
        dispatch(getShipingMethods());
        cb && cb();
        // axiosAPI
        //   .post(`ocapi/checkout/shipping_method&cookie=${cookie}`)
        //   .then(shippingMethodPromise => {
        //     let {shipping_methods, code, error_warning} =
        //       shippingMethodPromise.data;

        //     dispatch({
        //       type: ActionType.GET_SHIPING_METHODS,
        //       payload: shipping_methods,
        //     });
        //     if (code != '') {
        //       dispatch({
        //         type: ActionType.SET_SHIPPING_METHOD,
        //         payload: code,
        //       });
        //     }
        //     cb && cb();
        //   });
      });
  };
};

export const setPaymentAddressId = (payment_address_id: number) => {
  return async (dispatch: any) => {
    dispatch({
      type: ActionType.SET_PAYMNET_ADDRESS_ID,
      payload: payment_address_id,
    });

    let cookie = await GetCookie();
    await axiosAPI
      .post(`ocapi/checkout/payment_address/save&cookie=${cookie}`, {
        payment_address: 'existing',
        address_id: payment_address_id,
      })
      .then(() => {
        dispatch(getPaymentsMethods());
      });
  };
};
export const validatePaymentAddress = (
  body: any,
  cb: (success?: boolean) => void,
  error: (err: any) => void,
) => {
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let {data} = await axiosAPI.post(
        `ocapi/checkout/payment_address/validate&cookie=${cookie}`,
        body,
      );

      if (data.hasOwnProperty('error')) {
        error(data.error);
      } else {
        // dispatch({type: ActionType.SET_GUEST_CHECKOUT_DATA, payload: body});
        cb(true);
      }
    } catch (error) {
      console.log('error error', error);
    }
  };
};
export const validateShippingAddress = (
  body: any,
  cb: (success?: boolean) => void,
  error: (err: any) => void,
) => {
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let {data} = await axiosAPI.post(
        `ocapi/checkout/shipping_address/validate&cookie=${cookie}`,
        body,
      );

      if (data.hasOwnProperty('error')) {
        error(data.error);
      } else {
        // dispatch({type: ActionType.SET_GUEST_CHECKOUT_DATA, payload: body});
        cb(true);
      }
    } catch (error) {
      console.log(error);
    }
  };
};
export const ShippingSetted = (payload: boolean) => ({
  type: ActionType.SHIPPING_SETTED,
  payload,
});
export const PaymentSetted = (payload: boolean) => ({
  type: ActionType.PAYMENT_SETTED,
  payload,
});

export const SetPaymentMethod = (payment_method: string, comment: string) => {
  const source = axios.CancelToken.source();
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let body = `payment_method=${payment_method}&agree=1`;

      let respnose = await axiosAPI
        .post(
          `ocapi/checkout/payment_method/save&cookie=${cookie}`,
          queryString.stringify({
            payment_method: payment_method,
            comment: comment,
            agree: 1,
          }),
          {
            cancelToken: source.token,
          },
        )
        .then(respnose => {
          console.log('SetPaymentMethod respnoserespnoserespnose', respnose);

          dispatch(PaymentSetted(true));
          dispatch(getCart());
        });
    } catch (error) {
      if (axios.isCancel(error)) {
        console.log('SetPaymentMethod Request canceled', error.message);
      } else {
        console.log('SetPaymentMethod error', error);
      }
    }
  };
};

export const SetShippingtMethod = data => {
  const source = axios.CancelToken.source();

  return async (dispatch: any) => {
    let cookie = await GetCookie();

    let respnose = await axiosAPI
      .post(
        `ocapi/checkout/shipping_method/save&cookie=${cookie}`,
        queryString.stringify(data),
        {
          cancelToken: source.token,
        },
      )
      .then(ddd => {
        console.log('SetShippingtMethod respnose', ddd);
        dispatch(ShippingSetted(true));
        dispatch(getCart());
      })
      .catch(error => {
        if (axios.isCancel(error)) {
          console.log('SetShippingtMethod Request canceled', error.message);
        } else {
          console.log('SetShippingtMethod error', error);
        }
      });
  };
};

export const initCheckout = () => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      axiosAPI
        .get(`ocapi/checkout/checkout&cookie=${cookie}`)
        .then(async checkoutData => {
          dispatch({
            type: ActionType.SET_CHECKOUT_DATA,
            payload: checkoutData?.data,
          });
          // dispatch(getAddressessList());
          const {data} = await axiosAPI.get(
            `ocapi/account/address&cookie=${cookie}`,
          );

          let addresses = data.addresses;

          var address_id = data.address_id;
          if (address_id == 0) {
            address_id =
              Object.keys(addresses).length > 0 ? Object.keys(addresses)[0] : 0;
          }

          dispatch({
            type: ActionType.GET_ADDRESSES_LIST,
            payload: data,
          });

          dispatch({
            type: ActionType.SET_DEFAULT_ADDRESS_ID,
            payload: address_id,
          });

          dispatch({
            type: ActionType.SET_SHIPPING_ADDRESS_ID,
            payload: address_id,
          });

          dispatch({
            type: ActionType.SET_PAYMNET_ADDRESS_ID,
            payload: address_id,
          });

          console.log('-------333333---------');
          console.log('333333');
          console.log('-------333333---------');

          axiosAPI
            .post(`ocapi/checkout/shipping_address/save&cookie=${cookie}`, {
              shipping_address: 'existing',
              address_id: address_id,
            })
            .then(() => {
              axiosAPI
                .post(`ocapi/checkout/payment_address/save&cookie=${cookie}`, {
                  payment_address: 'existing',
                  address_id: address_id,
                })
                .then(async () => {
                  await axiosAPI
                    .get(`ocapi/checkout/shipping_method&cookie=${cookie}`)
                    .then(shipping_method => {
                      dispatch({
                        type: ActionType.GET_SHIPING_METHODS,
                        payload: shipping_method.data,
                      });
                    })
                    .then(async () => {
                      await axiosAPI
                        .get(`ocapi/checkout/payment_method&cookie=${cookie}`)
                        .then(payment_method => {
                          dispatch({
                            type: ActionType.GET_PAYMENTS_METHODS,
                            payload: payment_method.data,
                          });
                        });
                    });
                });
            });
        });
    } catch (error) {
      console.log('error initcheckout', error);
    }
  };
};

export const initCheckoutAnotherAddress = selectedAddressId => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      axiosAPI
        .get(`ocapi/checkout/checkout&cookie=${cookie}`)
        .then(async checkoutData => {
          dispatch({
            type: ActionType.SET_CHECKOUT_DATA,
            payload: checkoutData?.data,
          });

          dispatch({
            type: ActionType.SET_DEFAULT_ADDRESS_ID,
            payload: selectedAddressId,
          });

          dispatch({
            type: ActionType.SET_SHIPPING_ADDRESS_ID,
            payload: selectedAddressId,
          });

          dispatch({
            type: ActionType.SET_PAYMNET_ADDRESS_ID,
            payload: selectedAddressId,
          });

          console.log('-------44444---------');
          console.log('44444');
          console.log('-------44444---------');

          axiosAPI
            .post(`ocapi/checkout/shipping_address/save&cookie=${cookie}`, {
              shipping_address: 'existing',
              address_id: selectedAddressId,
            })
            .then(() => {
              axiosAPI
                .post(`ocapi/checkout/payment_address/save&cookie=${cookie}`, {
                  payment_address: 'existing',
                  address_id: selectedAddressId,
                })
                .then(async () => {
                  await axiosAPI
                    .get(`ocapi/checkout/shipping_method&cookie=${cookie}`)
                    .then(shipping_method => {
                      dispatch({
                        type: ActionType.GET_SHIPING_METHODS,
                        payload: shipping_method.data,
                      });
                    })
                    .then(async () => {
                      await axiosAPI
                        .get(`ocapi/checkout/payment_method&cookie=${cookie}`)
                        .then(payment_method => {
                          dispatch({
                            type: ActionType.GET_PAYMENTS_METHODS,
                            payload: payment_method.data,
                          });
                        });
                    });
                });
            });
        });
    } catch (error) {
      console.log('error initcheckoutanotheraddress', error);
    }
  };
};

export const initGuestCheckout = () => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    axiosAPI
      .get(`ocapi/checkout/checkout&cookie=${cookie}`)
      .then(async checkoutData => {
        dispatch({
          type: ActionType.SET_CHECKOUT_DATA,
          payload: checkoutData?.data,
        });
      });
  };
};
export const setGuestPaymentAddress = (
  data: any,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    console.log('setGuestPaymentAddress', data);

    axiosAPI
      .post(
        `ocapi/checkout/payment_method/set&cookie=${cookie}`,
        queryString.stringify(data),
      )
      .then(async checkoutData => {
        console.log('checkoutData', checkoutData?.data);

        cb && cb();
      });
  };
};
export const setGuestShippingAddress = (
  data: any,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    axiosAPI
      .post(
        `ocapi/checkout/shipping_method/set&cookie=${cookie}`,
        queryString.stringify(data),
      )
      .then(async checkoutData => {
        console.log('setGuestShippingAddress data', checkoutData?.data);

        cb && cb();
      });
  };
};
export const setAskSender = ask => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    axiosAPI.post(
      `extension/quickcheckout/checkout/ask&ask=${ask}&cookie=${cookie}`,
    );
  };
};

export const validateGuest = (
  body: any,
  cb: (success?: boolean) => void,
  error: (err: any) => void,
) => {
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let {data} = await axiosAPI.post(
        `ocapi/checkout/guest/validate&cookie=${cookie}`,
        body,
      );

      if (data.hasOwnProperty('error')) {
        error(data.error);
      } else {
        dispatch({type: ActionType.SET_GUEST_CHECKOUT_DATA, payload: body});
        cb(true);
      }
    } catch (error) {
      console.log('error validateGuest', error);
    }
  };
};
export const validateGuestShipping = (
  body: any,
  cb: (success?: boolean) => void,
  error: (err: any) => void,
) => {
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let {data} = await axiosAPI.post(
        `ocapi/checkout/guest_shipping/validate&cookie=${cookie}`,
        body,
      );

      if (data.hasOwnProperty('error')) {
        error(data.error);
      } else {
        // dispatch({type: ActionType.SET_GUEST_CHECKOUT_DATA, payload: body});
        cb(true);
      }
    } catch (error) {
      console.log('error validateGuestShipping', error);
    }
  };
};
export const validateShippingMethod = (
  body: any,
  cb: (success?: boolean) => void,
  error: (err: any) => void,
) => {
  return async (dispatch: any) => {
    try {
      let cookie = await GetCookie();
      let {data} = await axiosAPI.post(
        `ocapi/checkout/shipping_method/validate&cookie=${cookie}`,
        body,
      );
      console.log('datadatadatadatadatadatadata', data);

      if (data.hasOwnProperty('error')) {
        error(data.error);
      } else {
        // dispatch({type: ActionType.SET_GUEST_CHECKOUT_DATA, payload: body});
        cb(true);
      }
    } catch (error) {
      console.log('error validateShippingMethod', error);
    }
  };
};

export const submitCheckout = (
  cbWebView: (param: string) => void,
  cb: (success: boolean) => void,
  cbAgain: () => void,
) => {
  return async (dispatch: any) => {
    let cookie = await GetCookie();
    // let validation = await axiosAPI.post(
    //   `ocapi/checkout/validation&cookie=${cookie}`,
    // );
    // console.log('validation', validation.data.error);

    // if (validation.data.hasOwnProperty('error')) {
    //   console.log('ERRRRRRRRRRRRR');
    //   cbAgain();
    // }

    // if (validation.status != 200) {
    //   Alert.alert('حدث خطأ ما، يرجى المحاولة لاحقا أو الإتصال بنا');
    //   return;
    // } else if (
    //   validation.data.hasOwnProperty('error') &&
    //   validation.data.error.warning
    // ) {
    //   Alert.alert(validation.data.error.warning);
    // } else {
    let confirmCheckout = await axiosAPI.post(
      `ocapi/checkout/confirm&cookie=${cookie}`,
    );

    if (confirmCheckout.status != 200) {
      Alert.alert('حدث خطأ ما، يرجى المحاولة لاحقا أو الإتصال بنا');
      return;
    }
    let quickConfirmCheckout = await axiosAPI.get(
      `ocapi/checkout/quickconfirm&cookie=${cookie}`,
    );
    if (quickConfirmCheckout.data.hasOwnProperty('newOrderId')) {
      dispatch({
        type: ActionType.SAVE_LAST_ORDER_ID,
        payload: quickConfirmCheckout.data.newOrderId,
      });
    }
    if (
      quickConfirmCheckout.data.hasOwnProperty('message') &&
      quickConfirmCheckout.data.message == false
    ) {
      // Go to webview
      cbWebView(`${baseUrl}ocapi/checkout/confirm_order&cookie=${cookie}`);
      // cb(true);
    } else {
      // go to success screen
      cb(true);
    }
    // }
  };
};

export const getShipingMethods = (cb?: any) => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const data = await axiosAPI.get(
        `ocapi/checkout/shipping_method&cookie=${cookie}`,
      );
      dispatch({
        type: ActionType.GET_SHIPING_METHODS,
        payload: data.data,
      });
      cb && cb(true);
    } catch (error) {
      cb && cb(false);
      console.log('error getShipingMethods', error);
    }
  };
};

export const getPaymentsMethods = () => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const {data} = await axiosAPI.get(
        `ocapi/checkout/payment_method&cookie=${cookie}`,
      );

      dispatch({
        type: ActionType.GET_PAYMENTS_METHODS,
        payload: data,
      });
    } catch (error) {
      console.log('error getPaymentsMethods', error);
    }
  };
};
export const updateComment = comment => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const {data} = await axiosAPI.get(
        `checkout/cart/updateComment&comment=${comment}&cookie=${cookie}`,
      );
    } catch (error) {
      console.log('error updateComment', error);
    }
  };
};
export const getDeleveryTimes = (comment, cb) => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const {data} = await axiosAPI.get(
        `extension/deliverydatetime/loadtime&day=${comment}&cookie=${cookie}`,
      );
      cb && cb(data.deliverytimes);
    } catch (error) {
      console.log('error getDeleveryTimes', error);
    }
  };
};
