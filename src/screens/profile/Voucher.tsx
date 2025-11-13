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
import {GetCookie} from '../../constants/helpers';
import {showMessage} from 'react-native-flash-message';
import {getMyReturns} from '../../store/actions/accountActions';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../store/store';

const Voucher = () => {
  const {params}: any = useRoute();
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const {userData} = useSelector((state: RootState) => state.authReducer);
  const [pupUp, setpupUp] = useState({
    reason: false,
  });

  const [name, setNames] = useState({
    name: '',
  });

  const [VoucherStyleData, setVoucherStyleData] = useState([]);

  const getVoucherStyle = async () => {
    const cookie = await GetCookie();
    const {data} = await axiosAPI.get(`/account/voucher&cookie=${cookie}`);
    setVoucherStyleData(data.voucher_themes);
  };

  useEffect(() => {
    getVoucherStyle();
  }, []);

  const [state, setState] = useState({
    to_name: '',
    to_email: '',
    from_name: userData?.firstname + ' ' + userData?.lastname,
    from_email: userData?.email,
    voucher_theme_id: 0,
    message: '',
    amount: 1,
    agree: '1',
  });

  const changeAgree = () => {
    console.log(state.agree);

    if (state.agree == '0') {
      setState(old => ({...old, agree: '1'}));
    } else {
      setState(old => ({...old, agree: '0'}));
    }
  };

  const makeReturnRequest = async () => {
    try {
      const cookie = await GetCookie();
      const {data} = await axiosAPI.post(
        `/ocapi/account/voucher&cookie=${cookie}`,
        state,
      );

      if (data.hasOwnProperty('error_warning')) {
        const errorArr = [
          'error_from_email',
          'error_from_name',
          'error_to_email',
          'error_to_name',
          'error_theme',
          'error_amount',
          'error_agree',
        ];
        errorArr.forEach(element => {
          if (data.hasOwnProperty(element) && data[element].trim()) {
            showMessage({
              message: data[element],
              type: 'danger',
            });
          }
        });
      }
      console.log(data);

      if (data.hasOwnProperty('continue')) {
        navigate('CartScreen');
      }
    } catch (error) {
      console.log(error);
      navigate('CartScreen');
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: 100}}>
        <MainHeader title={t('Purchase a Gift Certificate')} />
        <Text
          style={{
            color: '#000',
            fontFamily: Fonts.Medium,
            textAlign: 'center',
            marginTop: PixelPerfect(20),
            marginHorizontal: PixelPerfect(16),
          }}>
          {t(
            'This gift certificate will be emailed to the recipient after your order has been paid for.',
          )}
        </Text>
        <View style={styles.centred}>
          <MainInput
            style={styles.sharedInputs}
            placeholder={t("Recipient's Name")}
            value={state.to_name}
            onChangeText={text => setState(old => ({...old, to_name: text}))}
          />
          <MainInput
            style={styles.sharedInputs}
            placeholder={t("Recipient's E-mail")}
            value={state.to_email}
            onChangeText={text => setState(old => ({...old, to_email: text}))}
          />
          <MainInput
            style={styles.sharedInputs}
            placeholder={t('Your Name')}
            value={state.from_name}
            onChangeText={text => setState(old => ({...old, from_name: text}))}
          />
          <MainInput
            style={styles.sharedInputs}
            placeholder={t('Your E-mail')}
            value={state.from_email}
            onChangeText={text => setState(old => ({...old, from_email: text}))}
          />

          <RoundSelector
            onPress={() => setpupUp(old => ({...old, reason: true}))}
            styleTitle={{
              color:
                state.return_reason_id == 0
                  ? ColorWithOpacity('#0D0E10', 0.5)
                  : 'black',
              fontFamily: Fonts.Regular,
            }}
            style={styles.sharedSelectors}
            title={name.name ? name.name : t('Gift Certificate Theme')}
            iconColor={'#B7B7B7'}
          />
          <MainInput
            style={styles.sharedInputs}
            placeholder={t('Amount')}
            value={state.amount}
            onChangeText={text => setState(old => ({...old, amount: text}))}
          />
          <MainInput
            value={state.message}
            placeholder={t('Message')}
            style={[styles.sharedInputs, styles.largeInput]}
            onChangeText={text => setState(old => ({...old, message: text}))}
            multiline={true}
            underlineColorAndroid="transparent"
          />
          <CheckBox
            style={{marginVertical: 10}}
            checked={state.agree == '1' ? true : false}
            onPress={changeAgree}
            title={t('iRead')}
            diffrentTitle={t('terms')}
          />
          <ColoredButton title={t('send')} onPress={makeReturnRequest} />

          <PopUp
            visible={pupUp.reason}
            onRequestClose={() => setpupUp(old => ({...old, reason: false}))}>
            <FlatList
              contentContainerStyle={{paddingHorizontal: 16}}
              data={VoucherStyleData}
              keyExtractor={item => item.voucher_theme_id}
              renderItem={({item}: any) => (
                <CheckBox
                  title={item.name}
                  checked={name.name == item.name}
                  onPress={() => {
                    setState(old => ({
                      ...old,
                      voucher_theme_id: item.voucher_theme_id,
                    }));
                    setNames(old => ({...old, name: item.name}));
                    setpupUp(old => ({...old, reason: false}));
                  }}
                />
              )}
            />
          </PopUp>
        </View>
      </ScrollView>
    </SafeView>
  );
};

export default Voucher;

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
});
