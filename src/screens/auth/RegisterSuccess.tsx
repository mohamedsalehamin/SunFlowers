import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {TickMarkIcon} from '../../assets/svg/icons';
import ColoredButton from '../../components/touchables/ColoredButton';
import {useNavigation} from '@react-navigation/native';

const RegisterSuccess = ({}) => {
  const navigation: any = useNavigation();
  return (
    <SafeView>
      <MainHeader
        style={{backgroundColor: 'transparent'}}
        styleTitle={{color: '#939393'}}
        title={t('Create new account')}
        noArrow
      />
      <View style={styles.centerView}>
        <View style={styles.cyrcle}>
          <TickMarkIcon />
        </View>
        <Text style={styles.successText}>{t('createdSuccessfully')}</Text>
        <Text style={styles.youCanText}>{t('YouCanBenefit')}</Text>

        <ColoredButton
          title={t('login')}
          onPress={() => navigation.navigate('LoginScreen')}
          styleTitle={{color: Colors.secondColor}}
        />
      </View>
    </SafeView>
  );
};

export default RegisterSuccess;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  cyrcle: {
    height: PixelPerfect(111),
    width: PixelPerfect(111),
    backgroundColor: '#FFF29D',
    borderRadius: PixelPerfect(100),
    marginTop: PixelPerfect(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  successText: {
    fontSize: PixelPerfect(18),
    fontFamily: Fonts.Bold,
    color: Colors.black,
    marginTop: PixelPerfect(30),
    marginBottom: PixelPerfect(24),
    textAlign: 'center',
  },
  youCanText: {
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginTop: 5,
    textAlign: 'center',
    marginBottom: 30,
  },
});
