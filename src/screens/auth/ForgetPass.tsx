import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import MainInput from '../../components/inputs/MainInput';
import ColoredButton from '../../components/touchables/ColoredButton';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {forgetPassword} from '../../store/actions/authActions';
import {SharedStyles} from '../../styles/sharedStyles';

const ForgetPass = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [email, setEmail] = useState(__DEV__ ? 'sawy22417@gmail.com' : '');

  return (
    <SafeView>
      <MainHeader
        title={t('passForgot')}
        styleTitle={{color: '#939393'}}
        arrowColor={'#C1C1C1'}
        style={{backgroundColor: 'transparent'}}
      />

      <View style={styles.centred}>
        <Text style={styles.forgetText}>{t('enterEmail')}</Text>
        <View style={styles.titleCon}>
          <Text style={styles.title}>{t('email')}</Text>
        </View>
        <MainInput
          style={styles.input}
          onChangeText={(inputText: string) => setEmail(inputText)}
          keyboardType="email-address"
          value={email}
        />
        <ColoredButton
          title={t('send')}
          styleTitle={{color: Colors.secondColor}}
          onPress={() =>
            dispatch(
              forgetPassword(
                {email: email},
                success => success && navigation.navigate('EmailSent'),
              ),
            )
          }
        />
      </View>
    </SafeView>
  );
};

export default ForgetPass;

const styles = StyleSheet.create({
  forgetText: {
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    color: Colors.black,
    marginTop: 51,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  centred: {
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 32,
  },
  input: {
    marginBottom: 21,
    paddingHorizontal: 25,
  },
  titleCon: {
    paddingHorizontal: 25,
    width: '100%',
    marginTop: 10,
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginBottom: 8,
    ...SharedStyles.textAlign,
  },
});
