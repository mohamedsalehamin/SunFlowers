import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import {mainUrl} from '../../api/config';
import {XIcon} from '../../assets/svg/icons';
import ColoredButton from '../../components/touchables/ColoredButton';
import ProfileSection from '../../components/touchables/ProfileSection';
import Footer from '../../components/views/Footer';
import PopUp from '../../components/views/PopUp';
import SafeView from '../../components/views/SafeView';
import {onShareFN} from '../../constants/helpers';
import DeleteAccountContent from '../../content/DeleteAccount';
import LogOutContent from '../../content/LogOut';
import {getMyOrders, getMyReturns} from '../../store/actions/accountActions';
import {
  getAboutUsPage,
  getPrivacyPage,
  getShipingDliveryPage,
  getTermsPage,
} from '../../store/actions/initActions';
import {RootState} from '../../store/store';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

const MyProfile = () => {
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const [alertVisiable, setAlertVisiable] = useState(false);
  const [logoutAlertVisiable, setLogoutAlertVisiable] = useState(false);

  const {isSignedIn, contact, userData, settingsData} = useSelector(
    (state: RootState) => state.authReducer,
  );

  const appStorURL =
    Platform.OS == 'ios' ? contact?.ios_url : contact.android_url;

  useEffect(() => {
    dispatch(getMyReturns());
    dispatch(getMyOrders());
  }, []);

  useFocusEffect(
    useCallback(() => {
      return () => {
        setAlertVisiable(false);
        setLogoutAlertVisiable(false);
      };
    }, []),
  );

  return (
    <SafeView
      style={{backgroundColor: isSignedIn ? Colors.mainBack : '#FBFBFB'}}>
      <StatusBar backgroundColor={Colors.mainColor} />
      <View
        style={{
          backgroundColor: Colors.mainColor,
          paddingHorizontal: PixelPerfect(16),
          paddingVertical: PixelPerfect(10),
          borderBottomRightRadius: PixelPerfect(15),
          borderBottomLeftRadius: PixelPerfect(15),
        }}>
        {isSignedIn ? (
          <View
            style={{
              flexDirection: 'row',
              gap: PixelPerfect(10),
              alignItems: 'center',
            }}>
            <Image
              source={{uri: mainUrl + userData?.image}}
              style={{height: 40, width: 40, borderRadius: 20}}
            />
            <Text
              style={{
                fontFamily: Fonts.Medium,
                fontSize: PixelPerfect(18),
                color: '#fff',
              }}>{`${t('Welcome')} ${userData?.firstname}  ${
              userData?.lastname
            }`}</Text>
          </View>
        ) : (
          <Text style={styles.successText}>{t('Welcome')}</Text>
        )}
      </View>
      <ScrollView
        contentContainerStyle={{
          backgroundColor: '#FBFBFB',
        }}>
        <View style={styles.titleCon}>
          <Text style={styles.title}>{t('myAccount')}</Text>
        </View>
        {isSignedIn ? (
          <>
            <View
              style={[styles.centerView, {backgroundColor: Colors.mainBack}]}>
              <ProfileSection
                title={t('EditAccount')}
                onPress={() => navigation.navigate('EditInfoScreen')}
              />
              <ProfileSection
                title={t('changePassword')}
                onPress={() => navigation.navigate('EditPassword')}
              />
              <ProfileSection
                title={t('bookAddresses')}
                onPress={() => navigation.navigate('AddressBook')}
              />
              {/* <ProfileSection
                title={t('productsCompare')}
                onPress={() => navigation.navigate('CompareProducts')}
              /> */}
              <ProfileSection
                title={t('WishList')}
                onPress={() => navigation.navigate('FavoriteScreen')}
              />
              <ProfileSection
                title={t('Newsletter')}
                onPress={() => navigation.navigate('MailingList')}
                noBorder
              />
            </View>
            {/* My Orders */}
            <View style={styles.titleCon}>
              <Text style={styles.title}>{t('myOrders')}</Text>
            </View>

            <View
              style={[styles.centerView, {backgroundColor: Colors.mainBack}]}>
              <ProfileSection
                title={t('Orders History')}
                onPress={() => {
                  dispatch(getMyOrders());
                  navigation.navigate('MyOrders');
                }}
              />
              <ProfileSection
                title={t('RewardsPoints')}
                onPress={() => {
                  // dispatch(getRewards())
                  navigation.navigate('MyRewards');
                }}
                noBorder
              />
              {/* <ProfileSection
                title={t('Transactions')}
                onPress={() => {
                  // dispatch(getRewards())
                  navigation.navigate('MyTransaction');
                }}
              />
              <ProfileSection
                title={t('Returns')}
                onPress={() => {
                  dispatch(getMyReturns());
                  navigation.navigate('ReturnsScreen');
                }}
              />
              <ProfileSection
                title={t('Voucher')}
                onPress={() => {
                  navigation.navigate('Voucher');
                }}
              /> */}
              {/*
              <ProfileSection
                title={
                  typeof userData?.affiliate === 'object' &&
                  Object.entries(userData?.affiliate).length > 0
                    ? t('Edit your affiliate information')
                    : t('Register for an affiliate account')
                }
                onPress={() => {
                  navigation.navigate('AffiliateForm', {
                    affiliate: userData?.affiliate,
                  });
                }}
              />
              {typeof userData?.affiliate === 'object' &&
                Object.entries(userData?.affiliate).length > 0 && (
                  <ProfileSection
                    title={t('Custom Affiliate Tracking Code')}
                    noBorder
                    onPress={() => {
                      navigation.navigate('AffiliateTrackingCode');
                    }}
                  />
                )} */}
            </View>
          </>
        ) : (
          <View style={[styles.centerView, {backgroundColor: Colors.mainBack}]}>
            <ProfileSection
              title={t('login')}
              onPress={() => navigation.navigate('LoginScreen')}
            />
            <ProfileSection
              title={t('register')}
              onPress={() => navigation.navigate('RegisterScreen')}
              noBorder
            />
          </View>
        )}

        <View style={styles.titleCon}>
          <Text style={styles.title}>{t('Help')}</Text>
        </View>

        <View style={[styles.centerView, {backgroundColor: Colors.mainBack}]}>
          <ProfileSection
            title={t('AboutUs')}
            onPress={() => {
              dispatch(getAboutUsPage());
              navigation.navigate('AboutUs');
            }}
          />
          <ProfileSection
            title={t('TermsConditions')}
            onPress={() => {
              dispatch(getTermsPage());
              navigation.navigate('TermsConditions');
            }}
          />
          <ProfileSection
            title={t('Shipping & Delivery')}
            onPress={() => {
              dispatch(getShipingDliveryPage());
              navigation.navigate('ShippingAndDliver');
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
            noBorder
          />
        </View>
        {isSignedIn && (
          <>
            <View style={[styles.centerView]}>
              <ColoredButton
                title={t('Sign out')}
                style={styles.button}
                isLinear={false}
                styleTitle={{color: Colors.medGray}}
                onPress={() => setLogoutAlertVisiable(true)}
              />
            </View>

            <View style={[styles.centerView]}>
              <ColoredButton
                title={t('delAccount')}
                style={styles.button}
                isLinear={false}
                styleTitle={{color: Colors.medGray}}
                onPress={() => setAlertVisiable(true)}
              />
            </View>
          </>
        )}

        <Footer />
      </ScrollView>
      <PopUp
        style={{flex: 0.55}}
        visible={logoutAlertVisiable}
        onRequestClose={() => setLogoutAlertVisiable(false)}>
        <View style={styles.titleCon}>
          <Pressable
            style={{padding: 10}}
            onPress={() => setLogoutAlertVisiable(false)}>
            <XIcon />
          </Pressable>
        </View>

        <View style={{paddingHorizontal: 24}}>
          <LogOutContent onCancelPress={() => setLogoutAlertVisiable(false)} />
        </View>
      </PopUp>
      <PopUp
        style={{flex: 0.7}}
        visible={alertVisiable}
        onRequestClose={() => setAlertVisiable(false)}>
        <View style={styles.titleCon}>
          <Pressable
            style={{padding: 10}}
            onPress={() => setAlertVisiable(false)}>
            <XIcon />
          </Pressable>
        </View>

        <View style={{paddingHorizontal: 24}}>
          <DeleteAccountContent onCancelPress={() => setAlertVisiable(false)} />
        </View>
      </PopUp>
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

export default MyProfile;

const styles = StyleSheet.create({
  con: {},
  centerView: {
    alignItems: 'center',
    paddingHorizontal: PixelPerfect(16),
  },
  button: {
    marginTop: PixelPerfect(12),
    backgroundColor: '#DADADA',
  },
  titleCon: {
    paddingHorizontal: 16,
    width: '100%',
    paddingTop: 20,
    paddingBottom: 13,
    alignItems: 'flex-start',
    backgroundColor: '#FBFBFB',
  },
  title: {
    fontSize: PixelPerfect(16),
    color: '#B8B8B8',
    fontFamily: Fonts.SemiBold,
  },
  successText: {
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    color: '#fff',
    marginTop: 30,
    textAlign: 'left',
  },
  youCanText: {
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginTop: 5,
    textAlign: 'center',
    marginBottom: 30,
  },
  loginCont: {
    alignItems: 'center',
    paddingTop: PixelPerfect(400),
    paddingHorizontal: 16,
    flex: 1,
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
