import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useState} from 'react';
import {
  Linking,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import CheckBoxRound from '../../components/touchables/CheckBoxRound';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {mailingListSub} from '../../store/actions/authActions';
import {RootState} from '../../store/store';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

const MailingList = ({}) => {
  const {newsLetter, settingsData} = useSelector(
    (state: RootState) => state.authReducer,
  );

  const navigation: any = useNavigation();
  const [want, setWant] = useState(newsLetter);
  const dispatch = useDispatch();

  return (
    <SafeView>
      <StatusBar backgroundColor={Colors.mainColor} />
      <MainHeader title={t('Newsletter')} />
      <View style={styles.centerView}>
        <View>
          <Text style={styles.title}>{t('SubscribeMailingList')}</Text>
          <View style={{flexDirection: 'row'}}>
            <View style={{flex: 1}}>
              <CheckBoxRound
                checked={want == 1 ? true : false}
                onPress={() => setWant(1)}
                styleIconCon={{flex: 2}}
                title={t('yes')}
              />
            </View>
            <View
              style={{
                flex: 1,
                alignItems: 'flex-end',
              }}>
              <CheckBoxRound
                checked={want == 0 ? true : false}
                onPress={() => setWant(0)}
                styleIconCon={{flex: 2}}
                title={t('no')}
              />
            </View>
          </View>
        </View>

        <ColoredButton
          title={t('save')}
          style={styles.button}
          onPress={() =>
            dispatch(mailingListSub(want, () => navigation.goBack()))
          }
        />
      </View>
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

export default MailingList;

const styles = StyleSheet.create({
  centerView: {
    paddingHorizontal: PixelPerfect(16),
    marginTop: 27,
  },
  button: {
    marginTop: 35,
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    marginBottom: 23,
    color: '#000',
    textAlign: 'center',
  },
});
