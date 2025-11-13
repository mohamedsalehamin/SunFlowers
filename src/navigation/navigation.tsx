import {useNavigation} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import {t} from 'i18next';
import React, {useEffect} from 'react';
import {
  Linking,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import ForgetPass from '../screens/auth/ForgetPass';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import RegisterSuccess from '../screens/auth/RegisterSuccess';
import ResetPass from '../screens/auth/ResetPass';
import CartScreen from '../screens/cart/CartScreen';
import GuestCheckoutScreen from '../screens/cart/checkout/GuestCheckoutScreen';
import CategoriesScreen from '../screens/categories/CategoriesScreen';
import CatgeoryOverview from '../screens/categories/CatgeoryOverview';
import HomeScreen from '../screens/home/HomeScreen';
import AboutUs from '../screens/more/AboutUs';
import MoreScreen from '../screens/more/MoreScreen';
import ProductOverview from '../screens/product/ProductOverview';
import MyProfile from '../screens/profile/MyProfile';
import SearchScreen from '../screens/search/SearchScreen';

import {CartIcon, HomeIcon, ProfileIcon, ShopIcon} from '../assets/svg/icons';
import {NavigationProps} from '../constants/interfaces';
import EmailSent from '../screens/auth/EmailSent';
import SelectedZoneScreen from '../screens/auth/SelectedZoneScreen';
import CheckoutConfirmScreen from '../screens/cart/checkout/CheckoutConfirmScreen';
import CheckoutScreen from '../screens/cart/checkout/CheckoutScreen';
import MyOrders from '../screens/cart/MyOrders';
import OrderOverview from '../screens/cart/OrderOverview';
import OrderSuccess from '../screens/cart/OrderSuccess';
import ReturnOverview from '../screens/cart/ReturnOverview';
import ReturnsScreen from '../screens/cart/ReturnsScreen';
import ShowMore from '../screens/home/ShowMore';
import ContactUs from '../screens/more/ContactUs';
import Privacy from '../screens/more/Privacy';
import ReturnsPolicy from '../screens/more/ReturnsPolicy';
import SettingsScreen from '../screens/more/SettingsScreen';
import ShippingAndDliver from '../screens/more/ShippingAndDliver';
import TermsConditions from '../screens/more/TermsConditions';
import BrandOverview from '../screens/product/BrandOverview';
import BrandsOverview from '../screens/product/BrandsOverview';
import CompareProducts from '../screens/product/CompareProducts';
import AddAddress from '../screens/profile/AddAddress';
import AddressBook from '../screens/profile/AddressBook';
import AffiliateForm from '../screens/profile/AffiliateForm';
import AffiliateTrackingCode from '../screens/profile/AffiliateTrackingCode';
import EditInfoScreen from '../screens/profile/EditInfoScreen';
import EditPassword from '../screens/profile/EditPassword';
import FavoriteScreen from '../screens/profile/FavoriteScreen';
import MailingList from '../screens/profile/MailingList';
import MyRewards from '../screens/profile/MyRewards';
import MyTransaction from '../screens/profile/MyTransaction';
import ReturnProduct from '../screens/profile/ReturnProduct';
import Voucher from '../screens/profile/Voucher';
import VoiceSearch from '../screens/search/VoiceSearch';
import ShopScreen from '../screens/ShopScreen';
import {RootState} from '../store/store';
import {SharedStyles} from '../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../styles/stylesConstants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

// const Stack = createStackNavigator();
const Stack = createNativeStackNavigator();

function MainTabs({active}) {
  const navigation = useNavigation();
  const {cart_items_count} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );

  return (
    <View style={styles.allTabsCon}>
      <Pressable
        style={styles.tabCon}
        onPress={() => {
          navigation.navigate('HomeScreen');
        }}>
        <View style={styles.tabSpace}>
          <HomeIcon
            width={PixelPerfect(20)}
            height={PixelPerfect(20)}
            color={active == 'HomeScreen' ? Colors.mainColor : Colors.medGray}
          />
        </View>
        <Text
          style={[
            styles.tabName,
            {
              color: active == 'HomeScreen' ? Colors.mainColor : Colors.medGray,
            },
          ]}>
          {t('Home')}
        </Text>
      </Pressable>
      <Pressable
        style={styles.tabCon}
        onPress={() => navigation.navigate('CategoriesScreen')}>
        <View style={styles.tabSpace}>
          <ShopIcon
            width={PixelPerfect(20)}
            height={PixelPerfect(20)}
            color={
              active == 'CategoriesScreen' ? Colors.mainColor : Colors.medGray
            }
          />
        </View>
        <Text
          style={[
            styles.tabName,
            {
              color:
                active == 'CategoriesScreen'
                  ? Colors.mainColor
                  : Colors.medGray,
            },
          ]}>
          {t('categories')}
        </Text>
      </Pressable>
      <Pressable
        style={styles.tabCon}
        onPress={() => {
          navigation.navigate('CartScreen');
        }}>
        <View style={styles.tabSpace}>
          <View
            style={{
              position: 'absolute',
              top: -PixelPerfect(8),
              alignSelf: 'flex-start',
              marginStart: -PixelPerfect(10),
              backgroundColor: Colors.mainColor,
              left: 0,
              height: PixelPerfect(22),
              width: PixelPerfect(22),
              justifyContent: 'center',
              alignItems: 'center',
              borderRadius: 50,
              zIndex: 1,
            }}>
            <Text
              style={{
                color: '#fff',

                textAlign: 'center',
              }}>
              {cart_items_count ?? '0'}
            </Text>
          </View>

          <CartIcon
            width={PixelPerfect(20)}
            height={PixelPerfect(20)}
            color={active == 'CartScreen' ? Colors.mainColor : Colors.medGray}
          />
        </View>
        <Text
          style={[
            styles.tabName,
            {
              color: active == 'CartScreen' ? Colors.mainColor : Colors.medGray,
            },
          ]}>
          {t('cart')}
        </Text>
      </Pressable>

      <Pressable
        style={styles.tabCon}
        onPress={() => {
          navigation.navigate('MyProfile');
        }}>
        <View style={styles.tabSpace}>
          <ProfileIcon
            width={PixelPerfect(20)}
            height={PixelPerfect(20)}
            color={active == 'MyProfile' ? Colors.mainColor : Colors.medGray}
          />
        </View>
        <Text
          style={[
            styles.tabName,
            {
              color: active == 'MyProfile' ? Colors.mainColor : Colors.medGray,
            },
          ]}>
          {t('myAccount')}
        </Text>
      </Pressable>
    </View>
  );
}

export const navigationLinking: LinkingOptions = {
  prefixes: [
    'https://sunflowersksa.com',
    'https://*.sunflowersksa.com',
    'sunflowersksa://',
  ],
  async getInitialURL() {
    const url = await Linking.getInitialURL();
    if (url != null) {
      let mainUrl;
      if (url.includes('code')) {
        let fullUrl = url.toString().split('/');
        mainUrl = fullUrl[3] + '/register/' + url.split('=')[1];
        return 'sunflowersksa://' + mainUrl;
      }
    }
    return url;
  },
  config: {
    screens: {
      ResetPass: 'shop/index.php?route=account/reset/:cookie/:code',
    },
  },
};

export default function Navigation(props) {
  const {isSignedIn, selectedZone, zoneSet} = useSelector(
    state => state.authReducer,
  );

  const route = props.routeName;
  const navigation: NavigationProps = useNavigation();

  async function getInitialURL() {
    const url = await Linking.getInitialURL();
    if (url != null && url.includes('code')) {
      navigation.navigate('ResetPass', {url});
    }
  }

  useEffect(() => {
    getInitialURL();
  }, []);

  return (
    <>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName={
          !zoneSet
            ? 'SelectedZoneScreen'
            : isSignedIn
            ? 'HomeScreen'
            : 'LoginScreen'
        }>
        {/* {!zoneSet &&()} */}
        {/* {!isSignedIn && (
          <> */}
        <Stack.Screen name="LoginScreen" component={LoginScreen} />
        <Stack.Screen name="RegisterScreen" component={RegisterScreen} />
        <Stack.Screen name="ResetPass" component={ResetPass} />
        <Stack.Screen name="ForgetPass" component={ForgetPass} />
        <Stack.Screen name="RegisterSuccess" component={RegisterSuccess} />
        <Stack.Screen name="EmailSent" component={EmailSent} />
        {/* </> */}
        {/* )} */}

        <Stack.Screen name="HomeScreen" component={HomeScreen} />
        <Stack.Screen
          name="SelectedZoneScreen"
          component={SelectedZoneScreen}
        />
        <Stack.Screen name="CategoriesScreen" component={CategoriesScreen} />
        <Stack.Screen name="CartScreen" component={CartScreen} />
        <Stack.Screen name="MyProfile" component={MyProfile} />
        <Stack.Screen name="MoreScreen" component={MoreScreen} />
        <Stack.Screen name="ShowMore" component={ShowMore} />
        <Stack.Screen name="SearchScreen" component={SearchScreen} />
        <Stack.Screen name="ProductOverview" component={ProductOverview} />
        <Stack.Screen name="AboutUs" component={AboutUs} />

        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen name="SettingsScreen" component={SettingsScreen} />
        <Stack.Screen name="EditInfoScreen" component={EditInfoScreen} />
        <Stack.Screen name="EditPassword" component={EditPassword} />
        <Stack.Screen name="MailingList" component={MailingList} />
        <Stack.Screen name="FavoriteScreen" component={FavoriteScreen} />
        <Stack.Screen name="AddressBook" component={AddressBook} />
        <Stack.Screen name="OrderSuccess" component={OrderSuccess} />
        <Stack.Screen name="CheckoutScreen" component={CheckoutScreen} />
        <Stack.Screen
          name="CheckoutConfirmScreen"
          component={CheckoutConfirmScreen}
        />
        <Stack.Screen
          name="GuestCheckoutScreen"
          component={GuestCheckoutScreen}
        />
        <Stack.Screen name="MyOrders" component={MyOrders} />
        <Stack.Screen name="ReturnsScreen" component={ReturnsScreen} />
        <Stack.Screen name="OrderOverview" component={OrderOverview} />
        <Stack.Screen name="MyRewards" component={MyRewards} />
        <Stack.Screen name="MyTransaction" component={MyTransaction} />
        <Stack.Screen name="VoiceSearch" component={VoiceSearch} />
        <Stack.Screen name="ReturnOverview" component={ReturnOverview} />
        <Stack.Screen name="AddAddress" component={AddAddress} />
        <Stack.Screen name="CatgeoryOverview" component={CatgeoryOverview} />
        <Stack.Screen name="TermsConditions" component={TermsConditions} />
        <Stack.Screen name="CompareProducts" component={CompareProducts} />
        <Stack.Screen name="ReturnProduct" component={ReturnProduct} />
        <Stack.Screen name="ShippingAndDliver" component={ShippingAndDliver} />
        <Stack.Screen name="Privacy" component={Privacy} />
        <Stack.Screen name="ReturnsPolicy" component={ReturnsPolicy} />
        <Stack.Screen name="ShopScreen" component={ShopScreen} />
        <Stack.Screen name="BrandOverview" component={BrandOverview} />
        <Stack.Screen name="BrandsOverview" component={BrandsOverview} />
        <Stack.Screen name="Voucher" component={Voucher} />
        <Stack.Screen name="AffiliateForm" component={AffiliateForm} />
        <Stack.Screen
          name="AffiliateTrackingCode"
          component={AffiliateTrackingCode}
        />
      </Stack.Navigator>

      {route == 'HomeScreen' ||
      route == 'CartScreen' ||
      route == 'MoreScreen' ||
      route == 'MyProfile' ||
      route == 'CategoriesScreen' ||
      route == 'CatgeoryOverview' ||
      route == 'SearchScreen' ||
      route == 'VoiceSearch' ||
      route == 'MyOrders' ||
      route == 'ShopScreen' ||
      route == 'ProductOverview' ||
      route == 'OrderSuccess' ? (
        <MainTabs active={route} />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  allTabsCon: {
    // height: PixelPerfect(50),
    backgroundColor: '#fff',
    width: '100%',
    // position: 'absolute',
    // bottom: 0,
    flexDirection: 'row',
    paddingVertical: PixelPerfect(10),
    paddingBottom: Platform.OS === 'ios' ? PixelPerfect(20) : PixelPerfect(10),
  },
  tabCon: {
    flex: 1,
    ...SharedStyles.centred,
  },

  tabName: {
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(12),
    color: Colors.lightGray,
  },
  tabSpace: {
    ...SharedStyles.centred,
    height: PixelPerfect(30),
  },
});
