import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import RoundSelector from '../../components/touchables/RoundSelector';
import MainInput from '../../components/inputs/MainInput';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';
import CheckBox from '../../components/touchables/CheckBox';
import ColoredButton from '../../components/touchables/ColoredButton';

import PopUp from '../../components/views/PopUp';
import {useNavigation, useRoute} from '@react-navigation/native';
import {axiosAPI} from '../../api/config';
import {GetCookie, GetLanguage} from '../../constants/helpers';
import {showMessage} from 'react-native-flash-message';
import {getMyReturns} from '../../store/actions/accountActions';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {initAction} from '../../store/actions/initActions';

const AffiliateForm = () => {
  const {params}: any = useRoute();
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const {userData} = useSelector((state: RootState) => state.authReducer);
  const [pupUp, setpupUp] = useState({
    reason: false,
  });

  const [name, setNames] = useState({
    name: params?.affiliate?.payment
      ? params?.affiliate?.payment == 'cheque'
        ? t('Cheque')
        : params?.affiliate?.payment == 'paypal'
        ? t('PayPal')
        : t('Bank Transfer')
      : t('Bank Transfer'),
  });

  const [state, setState] = useState({
    company: params?.affiliate?.company ? params?.affiliate?.company : '',
    website: params?.affiliate?.website ? params?.affiliate?.website : '',
    payment: params?.affiliate?.payment ? params?.affiliate?.payment : 'bank',
    cheque: params?.affiliate?.cheque ? params?.affiliate?.cheque : '',
    paypal: params?.affiliate?.paypal ? params?.affiliate?.paypal : '',
    bank_name: params?.affiliate?.bank_name ? params?.affiliate?.bank_name : '',
    bank_branch_number: params?.affiliate?.bank_branch_number
      ? params?.affiliate?.bank_branch_number
      : '',
    bank_swift_code: params?.affiliate?.bank_swift_code
      ? params?.affiliate?.bank_swift_code
      : '',
    bank_account_name: params?.affiliate?.bank_account_name
      ? params?.affiliate?.bank_account_name
      : '',
    bank_account_number: params?.affiliate?.bank_account_number
      ? params?.affiliate?.bank_account_number
      : '',

    agree: '1',
    errors: {},
  });

  const changeAgree = () => {
    console.log(state.agree);

    if (state.agree == '0') {
      setState(old => ({...old, agree: '1'}));
    } else {
      setState(old => ({...old, agree: '0'}));
    }
  };

  const makeRequest = async () => {
    const language = await GetLanguage();
    const url =
      params?.affiliate && Object.keys(params?.affiliate)?.length === 0
        ? 'account/affiliate/add'
        : 'account/affiliate/edit';
    try {
      const cookie = await GetCookie();
      const {data} = await axiosAPI.post(`${url}&cookie=${cookie}`, state);
      let errors = {};
      if (data.hasOwnProperty('error_warning')) {
        const errorArr = [
          'error_cheque',
          'error_paypal',
          'error_bank_account_name',
          'error_bank_account_number',
        ];
        errorArr.forEach(element => {
          if (data.hasOwnProperty(element) && data[element].trim()) {
            errors[element] = data[element];
          }
        });
      }
      console.log('errors', errors);

      if (Object.entries(errors).length > 0) {
        setState(old => ({...old, errors}));
      } else {
        showMessage({
          message: t('Your information updated successfully'),
          type: 'success',
        });
        dispatch(initAction(language));
        navigate('MyProfile');
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: 100}}>
        <MainHeader title={t('Your Affiliate Information')} />

        <View style={styles.centred}>
          <Text style={styles.label}>{t('My Affiliate Account')}</Text>
          <MainInput
            style={styles.sharedInputs}
            placeholder={t('Company')}
            value={state.company}
            onChangeText={text => setState(old => ({...old, company: text}))}
          />
          <MainInput
            style={styles.sharedInputs}
            placeholder={t('Web Site')}
            value={state.website}
            onChangeText={text => setState(old => ({...old, website: text}))}
          />
          <Text style={styles.label}>{t('Payment Method')}</Text>
          <RoundSelector
            onPress={() => setpupUp(old => ({...old, reason: true}))}
            styleTitle={{
              color: 'black',
              fontFamily: Fonts.Regular,
            }}
            style={styles.sharedSelectors}
            title={name.name}
            iconColor={'#B7B7B7'}
          />
          {state.payment == 'cheque' && (
            <>
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('Cheque Payee Name')}
                value={state.cheque}
                onChangeText={text => setState(old => ({...old, cheque: text}))}
                errorText={state.errors?.error_cheque}
              />
            </>
          )}
          {state.payment == 'paypal' && (
            <>
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('PayPal Email Account')}
                value={state.paypal}
                onChangeText={text => setState(old => ({...old, paypal: text}))}
                errorText={state.errors?.error_paypal}
              />
            </>
          )}
          {state.payment == 'bank' && (
            <>
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('Bank Name')}
                value={state.bank_name}
                onChangeText={text =>
                  setState(old => ({...old, bank_name: text}))
                }
              />
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('ABA/BSB number (Branch Number)')}
                value={state.bank_branch_number}
                onChangeText={text =>
                  setState(old => ({...old, bank_branch_number: text}))
                }
              />
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('SWIFT Code')}
                value={state.bank_swift_code}
                onChangeText={text =>
                  setState(old => ({...old, bank_swift_code: text}))
                }
              />
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('Account Name')}
                value={state.bank_account_name}
                onChangeText={text =>
                  setState(old => ({...old, bank_account_name: text}))
                }
                errorText={state.errors?.error_bank_account_name}
              />
              <MainInput
                style={styles.sharedInputs}
                placeholder={t('Account Number')}
                value={state.bank_account_number}
                onChangeText={text =>
                  setState(old => ({...old, bank_account_number: text}))
                }
                errorText={state.errors?.error_bank_account_number}
              />
            </>
          )}
          {params?.affiliate &&
            Object.keys(params?.affiliate)?.length === 0 && (
              <CheckBox
                style={{marginVertical: 10}}
                checked={state.agree == '1' ? true : false}
                onPress={changeAgree}
                title={t('iRead')}
                diffrentTitle={t('terms')}
              />
            )}

          <ColoredButton title={t('send')} onPress={makeRequest} />

          <PopUp
            visible={pupUp.reason}
            onRequestClose={() => setpupUp(old => ({...old, reason: false}))}>
            <View style={{marginHorizontal: PixelPerfect(16)}}>
              <CheckBox
                title={t('Cheque')}
                checked={name.name == t('Cheque')}
                onPress={() => {
                  setState(old => ({
                    ...old,
                    payment: 'cheque',
                  }));
                  setNames(old => ({...old, name: t('Cheque')}));
                  setpupUp(old => ({...old, reason: false}));
                }}
              />
              <CheckBox
                title={t('PayPal')}
                checked={name.name == t('PayPal')}
                onPress={() => {
                  setState(old => ({
                    ...old,
                    payment: 'paypal',
                  }));
                  setNames(old => ({...old, name: t('PayPal')}));
                  setpupUp(old => ({...old, reason: false}));
                }}
              />
              <CheckBox
                title={t('Bank Transfer')}
                checked={name.name == t('Bank Transfer')}
                onPress={() => {
                  setState(old => ({
                    ...old,
                    payment: 'bank',
                  }));
                  setNames(old => ({...old, name: t('Bank Transfer')}));
                  setpupUp(old => ({...old, reason: false}));
                }}
              />
            </View>
          </PopUp>
        </View>
      </ScrollView>
    </SafeView>
  );
};

export default AffiliateForm;

const styles = StyleSheet.create({
  centred: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sharedInputs: {
    marginBottom: 10,
  },
  sharedSelectors: {
    backgroundColor: Colors.mainBack,
    marginBottom: 10,
    height: 50,
  },
  selectCountryText: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  largeInput: {
    height: 100,
    borderRadius: 20,
    justifyContent: 'flex-start',
    alignItems: 'baseline',
  },
  label: {
    color: Colors.black,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.SemiBold,
    marginHorizontal: PixelPerfect(16),
    marginBottom: PixelPerfect(10),
  },
});
