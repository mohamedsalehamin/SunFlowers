import AsyncStorage from '@react-native-async-storage/async-storage';
import {Dispatch, useEffect, useState} from 'react';
import {Alert, Keyboard, Platform} from 'react-native';
import {IDispatch} from './interfaces';
import Geolocation from 'react-native-geolocation-service';
import {decode} from 'html-entities';
import Share from 'react-native-share';

export enum AsyncKeys {
  COOKIE = 'COOKIE',
  IS_LOGIN = 'IS_LOGIN',
  USER_DATA = 'USER_DATA',
  CUSTOMER_ID = 'CUSTOMER_ID',
  LANGUAGE = 'LANGUAGE',
  CURRENCY = 'CURRENCY',
  DEVICE_TOKEN = 'DEVICE_TOKEN',
  COUNTRY = 'COUNTRY',
  SKIPPED_KEY = 'SKIPPED_KEY',
}
export class PersistConfig {
  key: string;
  storage: import('@react-native-async-storage/async-storage').AsyncStorageStatic;
  whitelist?: any;
  constructor(key: string, ...whitelist: any) {
    this.key = key;
    this.storage = AsyncStorage;
    this.whitelist = [...whitelist];
  }
}

export const regex = /<(?:"[^"]*"['"]*|'[^']*'['"]*|[^'">])+>/g;
export const regexSaudiNumber = new RegExp(
  /^(009665|9665|\+9665|05|5)(5|0|3|6|4|9|1|8|7)([0-9]{7})$/,
);

export const saveItem = async (key: string, data: object) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error: any) {
    console.log('error saveItem', error.message);
  }
  return false;
};

export const getItem = async (key: string) => {
  try {
    const retrievedItem: any = await AsyncStorage.getItem(key);
    const item = JSON.parse(retrievedItem);
    return item;
  } catch (error: any) {
    console.log('error getItem', error.message);
  }
  return null;
};

export const removeItem = async (key: string) => {
  try {
    await AsyncStorage.removeItem(key);
    return true;
  } catch (error) {
    console.log('error removeItem', error.message);
  }
  return false;
};

export const clear = async () => {
  await AsyncStorage.clear();
};

export async function SetCookie(cookie: object) {
  const res = await saveItem(AsyncKeys.COOKIE, cookie);
}

export async function GetCookie() {
  const cookie = await getItem(AsyncKeys.COOKIE);
  return cookie;
}

export async function SetCurrency(currency: object) {
  const Currency = await saveItem(AsyncKeys.CURRENCY, currency);
  return Currency;
}

export async function GetCurrency() {
  const currency = await getItem(AsyncKeys.CURRENCY);
  return currency;
}
export async function SetLanguage(language: string) {
  const lang = await saveItem(AsyncKeys.LANGUAGE, language);
  return lang;
}
export async function GetLanguage() {
  const lang = await getItem(AsyncKeys.LANGUAGE);
  if (lang === null) {
    return 'ar';
  }
  return lang;
}

export async function GetSkipLogin() {
  let skipped = await AsyncStorage.getItem(AsyncKeys.SKIPPED_KEY);
  if (skipped === null) {
    return false;
  }
  return Boolean(skipped);
}

/**
 * handel requests errors
 * @param errorMessage response error message
 * @param response response error
 * @returns actions
 */

export function RemoveHTMLFromString(encodedString: string) {
  var translate_re = /&(nbsp|amp|quot|lt|gt);/g;
  var translate: any = {
    nbsp: ' ',
    amp: '&',
    quot: '"',
    lt: '<',
    gt: '>',
  };
  return encodedString
    ?.replace(translate_re, function (match, entity) {
      return translate[entity];
    })
    ?.replace(/&#(\d+);/gi, function (match, numStr) {
      var num = parseInt(numStr, 10);
      return String.fromCharCode(num);
    });
}
export function htmlEntities(encodedString: string) {
  if (Array.isArray(encodedString)) {
    return decode(encodedString[0]);
  } else {
    return decode(encodedString);
  }
}
export function normalizeText(text: string) {
  //remove special characters
  text = text.replace(
    /([^\u0621-\u063A\u0641-\u064A\u0660-\u0669a-zA-Z 0-9])/g,
    '',
  );

  //normalize Arabic
  text = text.replace(/(آ|إ|أ)/g, 'ا');
  text = text.replace(/(ة)/g, 'ه');
  text = text.replace(/(ئ|ؤ)/g, 'ء');
  text = text.replace(/(ى)/g, 'ي');

  //convert arabic numerals to english counterparts.
  var starter = 0x660;
  for (var i = 0; i < 10; i++) {
    text.replace(String.fromCharCode(starter + i), String.fromCharCode(48 + i));
  }

  return text;
}

export const onShareFN = async (shareMessage: string) => {
  try {
    const result = await Share.open({
      message: shareMessage,
    });
    if (result.action === Share.sharedAction) {
      if (result.activityType) {
        // shared with activity type of result.activityType
      } else {
        // shared
      }
    } else if (result.action === Share.dismissedAction) {
      // dismissed
    }
  } catch (error: any) {
    // Alert.alert(error.message);
    console.log('error onShareFN', error);
  }
};
export const validateEmail = email => {
  const filter =
    /^([a-zA-Z0-9_\.\-\+])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
  if (filter.test(email)) {
    return true;
  } else {
    return false;
  }
};
export const validateNumber = number => {
  const filter = /[0-9]/;
  if (filter.test(number)) {
    return true;
  } else {
    return false;
  }
};
export const extractSVG = priceText => {
  const svgMatch = priceText?.match(/(<svg[\s\S]*?<\/svg>)/);
  const textMatch = priceText?.replace(/<svg[\s\S]*?<\/svg>/, '').trim();

  return {
    svg: svgMatch ? svgMatch[0] : null,
    text: textMatch || priceText,
  };
};
export const NewSARCurrency = () => {
  return '<svg class="curreny_icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1124.14 1256.39" width="16" height="16"><path d="M699.62,1113.02h0c-20.06,44.48-33.32,92.75-38.4,143.37l424.51-90.24c20.06-44.47,33.31-92.75,38.4-143.37l-424.51,90.24Z"></path><path d="M1085.73,895.8c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.33v-135.2l292.27-62.11c20.06-44.47,33.32-92.75,38.4-143.37l-330.68,70.27V66.13c-50.67,28.45-95.67,66.32-132.25,110.99v403.35l-132.25,28.11V0c-50.67,28.44-95.67,66.32-132.25,110.99v525.69l-295.91,62.88c-20.06,44.47-33.33,92.75-38.42,143.37l334.33-71.05v170.26l-358.3,76.14c-20.06,44.47-33.32,92.75-38.4,143.37l375.04-79.7c30.53-6.35,56.77-24.4,73.83-49.24l68.78-101.97v-.02c7.14-10.55,11.3-23.27,11.3-36.97v-149.98l132.25-28.11v270.4l424.53-90.28Z"></path></svg>';
};
export const useKeyboardVisible = () => {
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      },
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      },
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  return isKeyboardVisible;
};
