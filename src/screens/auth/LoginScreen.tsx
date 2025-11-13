import React, {useEffect, useState} from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import MainInput from '../../components/inputs/MainInput';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

import {useNavigation} from '@react-navigation/native';
import {useTranslation} from 'react-i18next';
import {useDispatch} from 'react-redux';
import {LockIcon, PhoneIcon} from '../../assets/svg/icons';
import {loginNormal} from '../../store/actions/authActions';

import {showMessage} from 'react-native-flash-message';

const LoginScreen = () => {
  const {t} = useTranslation();
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    email: __DEV__ ? '+966512345003' : '',
    password: __DEV__ ? '12345' : '',
    loader: false,
    errors: {},

    pass: true,
  });

  const loginHandler = () => {
    setState(s => ({...s, loader: true, errors: {}}));
    dispatch(
      loginNormal({email: state.email, password: state.password}, success => {
        if (success) {
          showMessage({
            type: 'success',
            message: t('Logged in successfully'),
          });
          navigation.navigate('HomeScreen');
        }
        setState(s => ({...s, loader: false}));
      }),
    );
  };
  useEffect(() => {
    let myInterval = setInterval(() => {
      if (state.seconds > 0) {
        setState(old => ({...old, seconds: state.seconds - 1}));
      }
      if (state.seconds === 0) {
        clearInterval(myInterval);
      }
    }, 1000);
    return () => {
      clearInterval(myInterval);
    };
  });

  return (
    <SafeView>
      <View style={styles.centerView}>
        <>
          <Image
            source={require('../../assets/main/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.loginText}>{t('login')}</Text>

          <MainInput
            mainIcon={<PhoneIcon />}
            value={state.email}
            onChangeText={inputText =>
              setState(old => ({...old, email: inputText}))
            }
            placeholder={t('email')}
            keyboardType="email-address"
            errorText={state.errors.email}
          />
          <MainInput
            mainIcon={<LockIcon />}
            value={state.password}
            onChangeText={inputText =>
              setState(old => ({...old, password: inputText}))
            }
            secureTextEntry={state.pass}
            onEyePress={() => setState(old => ({...old, pass: !state.pass}))}
            endIcon
            placeholder={t('password')}
            style={styles.input}
          />
          <Text
            style={styles.forgetText}
            onPress={() => navigation.navigate('ForgetPass')}>
            {t('passForgot')}
          </Text>
          <ColoredButton
            loading={state.loader}
            title={t('enter')}
            onPress={loginHandler}
            style={{marginTop: PixelPerfect(10)}}
            styleTitle={{color: Colors.secondColor}}
          />
          <ColoredButton
            title={t('New Registration')}
            onPress={() => navigation.navigate('RegisterScreen')}
            style={{
              marginTop: PixelPerfect(10),
              borderWidth: 1,
              borderColor: Colors.mainColor,
              backgroundColor: Colors.white,
            }}
            styleTitle={{color: Colors.mainColor}}
          />

          <View
            style={{
              flex: 1,
              marginTop: PixelPerfect(20),
            }}>
            <Text
              style={styles.vistorText}
              onPress={() => {
                navigation.navigate('HomeScreen');
              }}>
              {t('vistorEnter')}
            </Text>
          </View>
        </>
      </View>
    </SafeView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  logo: {
    marginBottom: PixelPerfect(35),
    height: PixelPerfect(87),
    width: PixelPerfect(87),
    marginTop: PixelPerfect(50),
  },
  centerView: {
    alignItems: 'center',
    paddingHorizontal: PixelPerfect(16),
    flex: 1,
  },
  loginText: {
    color: Colors.black,
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Bold,
    marginBottom: PixelPerfect(21),
  },
  loginsub: {
    color: Colors.black,
    fontSize: PixelPerfect(13),
    marginTop: PixelPerfect(9),
    marginBottom: PixelPerfect(17),
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  forgetText: {
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
    fontSize: PixelPerfect(13),
    marginBottom: PixelPerfect(11),
  },
  input: {
    marginTop: 16,
    marginBottom: 23,
  },
  noAccountText: {
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(14),
    color: Colors.black,
    marginHorizontal: 3,
  },
  registerText: {
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(14),
    color: Colors.secondColor,
  },
  vistorText: {
    fontFamily: Fonts.Bold,
    color: Colors.mainColor,
    fontSize: PixelPerfect(14),
  },
});
