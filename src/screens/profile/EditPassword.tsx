import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useState} from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {changePassword} from '../../store/actions/accountActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';

const EditPassword = () => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const [state, setState] = useState({
    password: '',
    confirm: '',
  });
  const [hide, setHide] = useState({
    password: true,
    confirm: true,
  });

  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: 50}}>
        <MainHeader title={t('changePassword')} />
        <View style={styles.centerView}>
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('newPass')}</Text>
          </View>
          <MainInput
            style={styles.newPass}
            endIcon
            value={state.password}
            secureTextEntry={hide.password}
            onEyePress={() =>
              setHide(old => ({...old, password: !hide.password}))
            }
            onChangeText={txt => setState(old => ({...old, password: txt}))}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('confirmNewPass')}</Text>
          </View>
          <MainInput
            style={styles.newPass}
            endIcon
            value={state.confirm}
            onEyePress={() =>
              setHide(old => ({...old, confirm: !hide.confirm}))
            }
            secureTextEntry={hide.confirm}
            onChangeText={txt => setState(old => ({...old, confirm: txt}))}
          />
          <ColoredButton
            title={t('reset')}
            style={{marginTop: 10}}
            onPress={() =>
              dispatch(
                changePassword(
                  state,
                  success => success && navigation.navigate('MyProfile'),
                ),
              )
            }
          />
        </View>
      </ScrollView>
      <Pressable
        onPress={() => {
          Linking.openURL(`https://wa.me/${settingsData?.contact?.phone}`);
        }}
        style={{
          backgroundColor: '#25D366',
          height: PixelPerfect(50),
          width: PixelPerfect(50),
          borderRadius: PixelPerfect(50) / 2,
          position: 'absolute',
          bottom: PixelPerfect(20),
          left: PixelPerfect(20),
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 25,
        }}>
        <Whatsapp
          fill="#fff"
          height={PixelPerfect(25)}
          width={PixelPerfect(25)}
        />
      </Pressable>
    </SafeView>
  );
};

export default EditPassword;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginTop: 12,
  },
  oldPass: {
    marginTop: 26,
    marginBottom: 30,
  },
  newPass: {
    marginBottom: 10,
  },
  input: {
    color: ColorWithOpacity(Colors.black, 0.5),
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
