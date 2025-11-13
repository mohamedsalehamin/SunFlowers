import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useCallback, useState} from 'react';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import LogoHeader from '../../components/headers/LogoHeader';
import ColoredButton from '../../components/touchables/ColoredButton';
import ProfileSection from '../../components/touchables/ProfileSection';
import CustomAlert from '../../components/views/CustomAlert';
import SafeView from '../../components/views/SafeView';
import {onShareFN} from '../../constants/helpers';
import DeleteAccountContent from '../../content/DeleteAccount';
import {logOut} from '../../store/actions/authActions';
import {
  getAboutUsPage,
  getPrivacyPage,
  getShipingDliveryPage,
  getTermsPage,
} from '../../store/actions/initActions';
import {RootState} from '../../store/store';
import {Colors, PixelPerfect, phoneHeight} from '../../styles/stylesConstants';

const MoreScreen = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [alertVisiable, setAlertVisiable] = useState(false);
  useFocusEffect(
    useCallback(() => {
      return () => setAlertVisiable(false);
    }, []),
  );
  const logOutHandler = () => {
    dispatch(
      logOut(success => {
        success && navigation.navigate('LoginScreen');
      }),
    );
  };

  const {isSignedIn, contact, settingsData} = useSelector(
    (state: RootState) => state.authReducer,
  );

  const appStorURL =
    Platform.OS == 'ios' ? contact?.ios_url : contact.android_url;

  return (
    <SafeView>
      <ScrollView
        contentContainerStyle={{
          paddingBottom: phoneHeight / 4,
        }}>
        <LogoHeader />
        <View style={styles.centerView}>
          <ProfileSection
            title={t('AboutUs')}
            onPress={() => {
              dispatch(getAboutUsPage());
              navigation.navigate('AboutUs');
            }}
          />
          <ProfileSection
            title={t('Shipping & Delivery')}
            onPress={() => {
              dispatch(getShipingDliveryPage());
              navigation.navigate('ShippingAndDliver');
            }}
          />
          {/* <ProfileSection
            title={t('Returns Policy')}
            onPress={() => {
              dispatch(getReturnPolicyPage());
              navigation.navigate('ReturnsPolicy');
            }}
          /> */}
          <ProfileSection
            title={t('TermsConditions')}
            onPress={() => {
              dispatch(getTermsPage());
              navigation.navigate('TermsConditions');
            }}
          />
          <ProfileSection
            title={t('PrivacyPolicy')}
            onPress={() => {
              dispatch(getPrivacyPage());
              navigation.navigate('Privacy');
            }}
          />

          <ProfileSection
            title={t('ContactUs')}
            onPress={() => navigation.navigate('ContactUs')}
          />
          <ProfileSection
            title={t('Settings')}
            onPress={() => navigation.navigate('SettingsScreen')}
          />
          <ProfileSection
            title={t('Share App')}
            onPress={() => onShareFN(`${contact?.sharing} \n ${appStorURL}`)}
          />
          <ProfileSection
            title={t('RateApp')}
            onPress={() => Linking.openURL(appStorURL)}
          />

          {isSignedIn && (
            <>
              <ColoredButton
                title={t('Sign out')}
                style={[styles.button, {marginTop: PixelPerfect(24)}]}
                onPress={logOutHandler}
                isLinear={false}
                styleTitle={{color: Colors.medGray}}
              />
              <ColoredButton
                title={t('delAccount')}
                style={styles.button}
                isLinear={false}
                styleTitle={{color: Colors.medGray}}
                onPress={() => setAlertVisiable(true)}
              />
            </>
          )}
          {alertVisiable && (
            <CustomAlert
              onClosePress={() => setAlertVisiable(false)}
              styleCont={{backgroundColor: 'rgba(255, 0, 0, 0.2)'}}>
              <DeleteAccountContent
                onCancelPress={() => setAlertVisiable(false)}
              />
            </CustomAlert>
          )}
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
          bottom: PixelPerfect(120),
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

export default MoreScreen;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 13,
  },
  button: {
    backgroundColor: '#DADADA',
    marginBottom: PixelPerfect(10),
  },
  logoCon: {
    paddingHorizontal: 16,
    paddingTop: 8,
    alignItems: 'center',
  },
  logo: {
    height: PixelPerfect(80),
    width: PixelPerfect(77),
  },
});
