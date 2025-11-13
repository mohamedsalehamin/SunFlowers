import {useNavigation} from '@react-navigation/native';
import React, {FC} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useDispatch} from 'react-redux';
import ColoredButton from '../components/touchables/ColoredButton';
import {logOut} from '../store/actions/authActions';
import {Colors, Fonts, PixelPerfect} from '../styles/stylesConstants';
import {useTranslation} from 'react-i18next';

const LogOutContent: FC<{onCancelPress: () => void}> = ({onCancelPress}) => {
  const dispatch = useDispatch();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const logOutHandler = () => {
    dispatch(
      logOut(success => {
        success && navigation.navigate('LoginScreen');
      }),
    );
  };
  return (
    <View>
      <Text style={styles.alertTitle}>{t('Logout')}</Text>
      <Text style={styles.alertMessage}>
        {t('Are you sure you want to log out?')}
      </Text>

      <View style={styles.buttonsCont}>
        <ColoredButton
          title={t('yes')}
          style={styles.confirmButton}
          isLinear={false}
          styleTitle={{fontSize: PixelPerfect(14), color: Colors.mainColor}}
          onPress={logOutHandler}
        />

        <ColoredButton
          title={t('no')}
          style={styles.cancelButton}
          isLinear={false}
          onPress={onCancelPress}
          styleTitle={{fontSize: PixelPerfect(14)}}
        />
      </View>
    </View>
  );
};

export default LogOutContent;

const styles = StyleSheet.create({
  alertTitle: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Medium,
    color: Colors.black,
    textAlign: 'center',
    marginVertical: 5,
  },
  alertMessage: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Medium,
    color: Colors.black,
    textAlign: 'center',
    marginBottom: PixelPerfect(20),
  },
  buttonsCont: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    marginBottom: PixelPerfect(40),
  },
  cancelButton: {
    backgroundColor: Colors.mainColor,
    height: PixelPerfect(50),
  },
  confirmButton: {
    backgroundColor: '#E5E5E5',
    height: PixelPerfect(50),
    marginBottom: PixelPerfect(10),
  },
});
