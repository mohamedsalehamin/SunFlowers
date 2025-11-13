import {t} from 'i18next';
import {showMessage} from 'react-native-flash-message';
import {axiosAPI, baseUrl} from '../../api/config';
import {AsyncKeys, GetCookie, saveItem} from '../../constants/helpers';
import {ActionType} from '../types/types';
import {navigationRef} from '../../screens/AppInitializer';

export const StartLoading = () => {
  return {type: ActionType.LOADING_STARTED, payload: null};
};

export const EndLoading = () => {
  return {type: ActionType.LOADING_END, payload: null};
};

export const registerAction = (
  body: object,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      let response = await axiosAPI.post('ocapi/account/register', body);
      let {data} = response;

      if (data.hasOwnProperty('error_warning')) {
        const errorArr = [
          'error_firstname',
          'error_lastname',
          'error_email',
          'error_telephone',
          'error_password',
          'error_confirm',
          'error_warning',
        ];
        errorArr.forEach(element => {
          if (data.hasOwnProperty(element) && data[element].trim()) {
            showMessage({
              message: data[element],
              type: 'danger',
            });
          }
        });

        cb(false);
      } else {
        cb(true);
      }
      dispatch(EndLoading());
    } catch (error) {
      cb(false);
      dispatch(EndLoading());
    }
  };
};
export const inittRegisterAction = cb => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      let response = await axiosAPI.get('account/register');
      let {data} = response;
      cb && cb('success', data);
    } catch (error) {
      cb && cb('error', error);
      console.log('initRegisterError = ' + error);
    }
  };
};
export const ititRegisterAction = (groubID: number) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      let response = await axiosAPI.get(
        `account/register/customfield&customer_group_id=${groubID}`,
      );
      let {data} = response;

      console.log('ititRegisterAction', data);
    } catch (error) {
      console.log('initRegisterError = ' + error);
    }
  };
};

export const normalUserRegisterAction = (
  body: object,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      let cookie = await GetCookie();
      let response = await axiosAPI.post(
        `login_otp/login_otp/register_submit&cookie=${cookie}`,
        body,
        {
          headers: {'Content-Type': 'multipart/form-data'},
        },
      );

      let {data} = response;

      if (data.hasOwnProperty('errors') && !data.success) {
        const errorArr = ['email', 'telephone', 'otp', 'zone_id'];
        errorArr.forEach(element => {
          if (
            data?.errors?.hasOwnProperty(element) &&
            data.errors[element].trim()
          ) {
            showMessage({
              message: data.errors[element].replace(/<[^>]*>?/gm, ''),
              type: 'danger',
            });
          }
        });

        cb(false);
      } else {
        cb(true, data.timer);
      }
      dispatch(EndLoading());
    } catch (error) {
      cb(false);
      dispatch(EndLoading());
    }
  };
};
export const checkOtpAction = (
  body: object,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      let response = await axiosAPI.post(
        'login_otp/login_otp/check_otp',
        body,
        {
          headers: {'Content-Type': 'multipart/form-data'},
        },
      );

      let {data} = response;

      if (data.hasOwnProperty('errors')) {
        const errorArr = [
          'error_firstname',
          // 'error_lastname',
          'email',
          'telephone',
          'error_password',
          'error_confirm',
          'error_warning',
        ];
        errorArr.forEach(element => {
          if (
            data?.errors?.hasOwnProperty(element) &&
            data.errors[element].trim()
          ) {
            showMessage({
              message: data.errors[element].replace(/<[^>]*>?/gm, ''),
              type: 'danger',
            });
          }
        });

        cb(false);
      } else if (data.hasOwnProperty('error') && data.error != false) {
        showMessage({
          message: data.error.replace(/<[^>]*>?/gm, ''),
          type: 'danger',
        });
      } else {
        if (body.process != 'register') {
          let cookie = await GetCookie();
          let res = await axiosAPI.get(`ocapi/me&cookie=${cookie}`);
          const {firstname, lastname, email, telephone, newsLetter, affiliate} =
            res.data;
          dispatch({
            type: ActionType.LOAD_AUTH_DATA,
            payload: {
              firstname,
              lastname,
              email,
              telephone,
              newsLetter,
              affiliate,
            },
          });
          const {currency, currencies, language, languages} = res.data;

          // saveItem(AsyncKeys.CUSTOMER_ID, data.logged);
          saveItem(AsyncKeys.CURRENCY, currency.code);
          saveItem(AsyncKeys.LANGUAGE, language);
          saveItem(AsyncKeys.USER_DATA, {
            firstname,
            lastname,
            email,
            telephone,
            newsLetter,
          });

          dispatch({
            type: ActionType.LOAD_APP_SETTINGS,
            payload: {currency, currencies, language, languages},
          });

          dispatch({type: ActionType.LOG_USER_IN, payload: null});
        }

        cb(true);
      }
      dispatch(EndLoading());
    } catch (error) {
      cb(false);
      dispatch(EndLoading());
    }
  };
};

export const RestaurantRegisterAction = (
  body: object,
  cb: (success?: boolean) => void,
  cdResTaurant?: () => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    try {
      console.log('Fired');

      let response = await axiosAPI.post('account/register', body, {
        headers: {'Content-Type': 'multipart/form-data'},
      });

      let {data} = response;

      if (
        data.hasOwnProperty('continue') &&
        data?.continue ==
          'https://sunflowersksa.com.sa/store/index.php?route=account/account'
      ) {
        cdResTaurant();
        showMessage({
          message: data?.error_approved,
          type: 'success',
        });
      }

      if (
        data.hasOwnProperty('error_warning') &&
        !data.hasOwnProperty('continue')
      ) {
        console.log('CCCCCCCCondetions');

        const errorArr = [
          'error_firstname',
          // 'error_lastname',
          'error_email',
          'error_telephone',
          'error_password',
          'error_confirm',
          'error_warning',
        ];
        errorArr.forEach(element => {
          if (data.hasOwnProperty(element) && data[element].trim()) {
            showMessage({
              message: data[element],
              type: 'danger',
            });
          }
        });

        cb(false);
      } else {
        // cb(true);
      }
      dispatch(EndLoading());
    } catch (error) {
      cb(false);
      dispatch(EndLoading());
    }
  };
};

export const loginNormal = (body: object, cb: (success?: boolean) => void) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());

    try {
      let cookie = await GetCookie();

      let response = await axiosAPI.post(
        `ocapi/account/login&cookie=${cookie}`,
        body,
      );
      let data = response.data;

      if (data.hasOwnProperty('error_warning')) {
        cb(false);
        console.log('FAIL');
        showMessage({
          message: data.error_warning,
          type: 'danger',
        });
        dispatch(EndLoading());
      } else {
        dispatch(EndLoading());
        console.log('SUCCESS');

        const {
          firstname,
          lastname,
          email,
          image,
          telephone,
          newsLetter,
          access_token,
        } = data;

        dispatch({
          type: ActionType.LOAD_AUTH_DATA,
          payload: {
            firstname,
            lastname,
            email,
            image,
            telephone,
            newsLetter,
            access_token,
          },
        });

        const {currency, currencies, language, languages} = data;

        saveItem(AsyncKeys.CURRENCY, currency?.code);
        saveItem(AsyncKeys.LANGUAGE, language);
        saveItem(AsyncKeys.USER_DATA, {
          firstname,
          lastname,
          email,
          image,
          telephone,
          newsLetter,
        });

        //   dispatch({
        //     type: SettingTypes.LOAD_APP_SETTINGS,
        //     payload: {currency, currencies, language, languages},
        //   });

        dispatch({type: ActionType.LOG_USER_IN, payload: null});
        //   dispatch(lodAcountPage());
        dispatch(EndLoading());
        cb(true);
      }
    } catch (error) {
      dispatch(EndLoading());
      cb(false);
    }
  };
};

export const forgetPassword = (
  body: object,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());

    try {
      let cookie = await GetCookie();

      let response = await axiosAPI.post(
        `ocapi/account/forgotten&cookie=${cookie}`,
        body,
      );
      let {data} = response;

      console.log('===================datadatadata=================');
      console.log(data);
      console.log('====================================');

      if (data.hasOwnProperty('success')) {
        dispatch({type: ActionType.FORGET_PASSWORD, payload: null});
        showMessage({
          message: data.success,
          type: 'success',
        });
        dispatch(EndLoading());
        cb(true);
      } else {
        dispatch(EndLoading());
        showMessage({
          message: data.error_warning,
          type: 'danger',
        });
        cb(false);
      }
    } catch (error) {
      dispatch(EndLoading());
      console.log('===FORGET_PASSWORD===');
      console.log({error});
    }
  };
};

export const logOut = (cb: (success?: boolean) => void) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());

    try {
      let cookie = await GetCookie();

      let response = await axiosAPI.post(`account/logout&cookie=${cookie}`);

      let {data} = response;

      console.log(JSON.stringify(data, null, 3));

      // if (data.hasOwnProperty('error_warning')) {
      //   console.log('FAIL');
      //   console.log('err = ', data['error_warning']);
      //   dispatch(EndLoading());
      //   //   Toast.show(data['error_warning']);
      // } else {
      // }
      console.log('Logged out');
      dispatch(EndLoading());

      dispatch({type: ActionType.LOG_USER_OUT, payload: null});
      cb(true);
    } catch (error) {
      dispatch(EndLoading());
      cb(false);

      console.log('================error==============');
      console.log(error);
      console.log('==============error===============');
    }
  };
};

export const editProfile = (body: object, cb: (success: boolean) => void) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());
    console.log('Ysss');

    let cookie = await GetCookie();
    let response = fetch(`${baseUrl}account/edit&cookie=${cookie}`, {
      body: body,
      method: 'post',
      headers: {
        'Content-Type': 'multipart/form-data',
        Pragma: 'no-cache',
        Expires: '0',
        'x-requested-api': 'ocapi',
        'x-requested-with': 'XMLHttpRequest',
        Accept: 'application/json',
      },
    })
      .then(res => res.json())
      .then(data => {
        if (data.hasOwnProperty('error_warning')) {
          dispatch(EndLoading());
          cb(false);

          const errorArr = [
            'error_firstname',
            'error_lastname',
            'error_email',
            'error_telephone',
            'error_warning',
          ];
          errorArr.forEach(element => {
            if (data.hasOwnProperty(element) && data[element].trim()) {
              showMessage({
                message: data[element],
                type: 'danger',
              });
            }
          });
        } else {
          showMessage({
            message: data.success,
            type: 'success',
          });
          const {
            firstname,
            lastname,
            email,
            image,
            telephone,
            newsLetter,
            affiliate,
          } = data;

          dispatch({
            type: ActionType.LOAD_AUTH_DATA,
            payload: {
              firstname,
              lastname,
              email,
              image,
              telephone,
              newsLetter,
              affiliate,
            },
          });

          dispatch(EndLoading());
          cb(true);
        }
      })
      .catch(error => {
        dispatch(EndLoading());
        console.log('================error==============');
        console.log(error);
        cb(false);
      });
  };
};

export const mailingListSub = (
  want: object,
  cb: (success: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());

    try {
      const cookie = await GetCookie();
      const {data} = await axiosAPI.post(
        `/account/newsletter&cookie=${cookie}`,
        {newsletter: want},
      );

      dispatch({
        type: ActionType.SWITCH_MAIL_LIST_SUB,
        payload: want,
      });
      cb(true);
      showMessage({
        message: t('saveChangesSuccess'),
        type: 'success',
      });
    } catch (error) {
      console.log({error});
    }
  };
};

export const resetPasswordAction = (
  body: object,
  cookie: string,
  code: string,
  cb: (success?: boolean) => void,
) => {
  return async (dispatch: any) => {
    dispatch(StartLoading());

    try {
      let response = await axiosAPI.post(
        `account/reset&cookie=${cookie}&code=${code}`,
        body,
      );
      let {data} = response;

      if (data.hasOwnProperty('success') && data.success.length != 0) {
        showMessage({
          message: data.success,
          type: 'success',
        });

        dispatch(EndLoading());
        cb(true);
      } else {
        dispatch(EndLoading());
        showMessage({
          message: data.error_warning,
          type: 'danger',
        });
        cb(false);
      }
    } catch (error) {
      dispatch(EndLoading());
      console.log('===RESET PASS===');
      console.log({error});
    }
  };
};
export const setDeliveryTo = (zone_id, cb) => {
  return async (dispatch: any) => {
    const cookie = await GetCookie();

    try {
      const {data} = await axiosAPI.get(
        `common/zone/updateZone&selectd=${zone_id}&cookie=${cookie}`,
      );
      dispatch({
        type: ActionType.SET_ZONE_ID,
        payload: zone_id,
      });
      cb && cb(data.deliverytimes);
    } catch (error) {
      console.log('error setDeliveryTo', error);
    }
  };
};
