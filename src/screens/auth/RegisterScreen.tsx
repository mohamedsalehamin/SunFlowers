import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useRef, useState} from 'react';
import {
  I18nManager,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import CheckBox from '../../components/touchables/CheckBox';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {
  regexSaudiNumber,
  validateEmail,
  validateNumber,
} from '../../constants/helpers';
import {getTermsPage} from '../../store/actions/initActions';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import CustomAlert from '../../components/views/CustomAlert';
import HtmlContent from '../../components/views/HTMLcontent';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  normalUserRegisterAction,
  registerAction,
} from '../../store/actions/authActions';
import IntlPhoneInput from '../../components/IntlPhoneInput';

const tempInput = '003';
const RegisterScreen = () => {
  const [state, setState] = useState({
    firstname: __DEV__ ? 'test' : '',
    lastname: __DEV__ ? 'test' : '',
    email: __DEV__ ? `test${tempInput}@gmail.com` : '',
    telephone: __DEV__ ? `966512345${tempInput}` : '',
    password: __DEV__ ? '1234' : '',
    confirm: __DEV__ ? '1234' : '',
    agree: '1',
    approve: true,
    termsAlert: false,
  });

  const [hide, setHide] = useState({
    pass: true,
    confirmPass: true,
  });
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const {terms} = useSelector((state: RootState) => state.initReducer);

  useEffect(() => {
    dispatch(getTermsPage());
  }, []);
  const changeApprove = () => {
    setState(old => ({...old, approve: !state.approve}));
  };

  const registerHandler = () => {
    setState(old => ({...old, errors: {}}));
    let errors = {};
    if (!validateEmail(state.email)) {
      errors.email = t('error_email');
    }
    if (!validateNumber(state.telephone)) {
      errors.telephone = t('error_telephone');
    }

    if (Object.entries(errors).length > 0) {
      setState(old => ({...old, errors}));
    } else {
      setState(s => ({...s, loader: true}));
      dispatch(
        registerAction(
          state,
          success => success && navigation.navigate('RegisterSuccess'),
        ),
      );
    }
  };

  const onChangeText = ({
    dialCode,
    unmaskedPhoneNumber,
    phoneNumber,
    isVerified,
  }) => {
    setState(old => ({
      ...old,
      telephone: dialCode + unmaskedPhoneNumber,
    }));
    // }
  };
  return (
    <SafeView>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: PixelPerfect(20)}}>
        <MainHeader
          title={t('addNewAccount')}
          styleTitle={{color: '#939393'}}
          arrowColor={'#C1C1C1'}
          style={{backgroundColor: 'transparent'}}
        />

        <View style={styles.centerView}>
          <Image
            source={require('../../assets/main/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('firstName')}</Text>
          </View>
          <MainInput
            value={state.firstname}
            onChangeText={inputText =>
              setState(old => ({...old, firstname: inputText}))
            }
            style={styles.input}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('lastName')}</Text>
          </View>
          <MainInput
            value={state.lastname}
            onChangeText={inputText =>
              setState(old => ({...old, lastname: inputText}))
            }
            style={styles.input}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('phone')}</Text>
          </View>

          <IntlPhoneInput
            containerStyle={{
              borderRadius: 50,
              borderColor: '#E5E5E5',
              paddingHorizontal: PixelPerfect(20),
              backgroundColor: '#F2F2F2',
            }}
            value={state.telephone}
            lang={I18nManager.isRTL ? 'ar' : 'en'}
            defaultCountry={'+966'}
            onChangeText={onChangeText}
            filterText={t('Filter')}
            closeText={t('Close')}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('email')}</Text>
          </View>
          <MainInput
            value={state.email}
            keyboardType="email-address"
            style={styles.input}
            onChangeText={inputText =>
              setState(old => ({...old, email: inputText}))
            }
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('password')}</Text>
          </View>
          <MainInput
            value={state.password}
            style={styles.input}
            onChangeText={inputText =>
              setState(old => ({...old, password: inputText}))
            }
            endIcon
            secureTextEntry={hide.pass}
            onEyePress={() => setHide(old => ({...old, pass: !hide.pass}))}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('confirmPassword')}</Text>
          </View>
          <MainInput
            // multiline
            value={state.confirm}
            onChangeText={inputText =>
              setState(old => ({...old, confirm: inputText}))
            }
            style={styles.input}
            endIcon
            secureTextEntry={hide.confirmPass}
            onEyePress={() =>
              setHide(old => ({...old, confirmPass: !hide.confirmPass}))
            }
            onSubmitEditing={registerHandler}
          />
          <CheckBox
            style={{marginTop: 20}}
            checked={state.approve}
            onPress={changeApprove}
            title={t('iRead')}
            diffrentTitle={t('terms')}
            onDiffrentTitlePress={() => {
              setState(old => ({...old, termsAlert: true}));
            }}
            styleDiffrentTitle={{
              textDecorationColor: Colors.mainColor,
              textDecorationLine: 'underline',
            }}
          />
          <ColoredButton
            title={t('Register')}
            style={styles.button}
            onPress={registerHandler}
          />
          <View style={styles.textsCon}>
            <Text
              style={[
                styles.text,
                {
                  color: Colors.black,
                },
              ]}>
              {t('ifHave')}{' '}
            </Text>
            <Text
              onPress={() => navigation.navigate('LoginScreen')}
              style={[
                styles.text,
                {
                  color: Colors.mainColor,
                  textDecorationLine: 'underline',
                },
              ]}>
              {t('Login Now')}
            </Text>
          </View>
        </View>
      </ScrollView>
      {state.termsAlert && (
        <CustomAlert
          onClosePress={() => setState(old => ({...old, termsAlert: false}))}
          styleWhiteView={[styles.alertCon]}>
          <Text style={[styles.alertTitle, {fontFamily: Fonts.Bold}]}>
            {t('terms')}
          </Text>
          <View style={{marginHorizontal: PixelPerfect(20)}}>
            {terms?.description && (
              <View>
                <HtmlContent content={terms?.description} />
              </View>
            )}
          </View>
        </CustomAlert>
      )}
    </SafeView>
  );
};

export default RegisterScreen;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  logo: {
    height: PixelPerfect(87),
    width: PixelPerfect(87),
    marginVertical: PixelPerfect(30),
  },
  input: {
    // marginTop: 10,
  },
  button: {
    marginVertical: 22,
  },
  textsCon: {
    flexDirection: 'row',
  },
  text: {
    fontFamily: Fonts.Medium,
  },
  alertCon: {
    marginVertical:
      Platform.OS == 'android' ? PixelPerfect(40) : PixelPerfect(50),
    padding: 0,
    backgroundColor: '#fff',
    paddingTop: PixelPerfect(10),
    paddingHorizontal: PixelPerfect(0),
  },
  alertTitle: {
    color: Colors.black,
    fontSize: PixelPerfect(16),
    marginTop: 20,
    marginBottom: 10,
    width: '100%',
    paddingHorizontal: PixelPerfect(16),
  },
  titleCon: {
    paddingHorizontal: 25,
    width: '100%',
    marginTop: 10,
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
    marginBottom: 8,
    ...SharedStyles.textAlign,
  },
});
