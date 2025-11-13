import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import MainInput from '../../components/inputs/MainInput';
import ColoredButton from '../../components/touchables/ColoredButton';

const ResetPass = ({navigation}) => {
  const [hide, setHide] = useState({
    pass: true,
    confirmPass: true,
  });

  return (
    <SafeView>
      <MainHeader title={t('resetPass')} />
      <View style={styles.centerView}>
        <MainInput
          secureTextEntry={hide.pass}
          onEyePress={() => setHide(old => ({...old, pass: !hide.pass}))}
          endIcon
          placeholder={t('newPass')}
          style={styles.input}
        />
        <MainInput
          secureTextEntry={hide.confirmPass}
          onEyePress={() =>
            setHide(old => ({...old, confirmPass: !hide.confirmPass}))
          }
          endIcon
          placeholder={t('confirmNewPass')}
          style={styles.input}
        />
        <ColoredButton
          title={t('reset')}
          style={styles.button}
          onPress={() => navigation.navigate('LoginScreen')}
        />
      </View>
    </SafeView>
  );
};

export default ResetPass;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 39,
  },
  input: {
    marginBottom: 10,
    paddingLeft: 25,
  },
  button: {
    marginTop: 10,
  },
});
