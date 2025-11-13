import {useNavigation, useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import LogoHeader from '../../../components/headers/LogoHeader';
import MainInput from '../../../components/inputs/MainInput';
import SectionTitle from '../../../components/other/SectionTitle';
import CheckBox from '../../../components/touchables/CheckBox';
import ColoredButton from '../../../components/touchables/ColoredButton';
import RoundSelector from '../../../components/touchables/RoundSelector';
import PopUp from '../../../components/views/PopUp';
import SafeView from '../../../components/views/SafeView';
import SuggestedProducts from '../../../components/views/SuggestedProducts';
import {getZones} from '../../../store/actions/accountActions';
import {
  getPaymentsMethods,
  getShipingMethods,
  initGuestCheckout,
  PaymentSetted,
  setAskSender,
  setGuestPaymentAddress,
  setGuestShippingAddress,
  ShippingSetted,
  validateGuest,
  validateGuestShipping,
  validateShippingMethod,
} from '../../../store/actions/CheckoutActions';
import {RootState} from '../../../store/store';
import {SharedStyles} from '../../../styles/sharedStyles';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  phoneHeight,
  PixelPerfect,
} from '../../../styles/stylesConstants';
import {CartAndMethods} from './CartAndMethods';
import Loader from '../../../components/other/Loader';

const GuestCheckoutScreen = ({}) => {
  let inStockArray: [] = [];
  const {params}: any = useRoute();
  const scrollRef = useRef();
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const navigation: any = useNavigation();
  const dispatch = useDispatch();

  const {checkoutData, addressData, payment_method, shipping_method} =
    useSelector((state: RootState) => state.checkoutReducer);
  const {zones} = useSelector((state: RootState) => state.accountReducer);
  const {selectedZone} = useSelector((state: RootState) => state.authReducer);

  const [state, setState] = useState({
    loader: true,
    payment_firstname: __DEV__ ? 'test' : '',
    payment_phone: __DEV__ ? '123456789' : '',
    payment_email: __DEV__ ? 'email@email.com' : '',
    payment_country: 184,
    payment_zone: selectedZone ?? 4241,
    payment_zoneName: '',
    payment_address_1: '',

    shipping_firstname: __DEV__ ? 'test 22' : '',
    shipping_phone: __DEV__ ? '98754321' : '',
    shipping_country: 184,
    shipping_zone: selectedZone ?? 4241,
    shipping_zoneName: '',
    shipping_address_1: '',

    ListPaymentAddressOpen: false,
    ListShippingAddressOpen: false,
    approve: false,
    askSender: false,
    errors: {},
    comment: '',
    note: '',
    sender: false,
    delivery_date: '',
    delivery_time: '',
    shipping_method: '',
  });
  console.log('selectedZone', selectedZone);
  console.log('selectedZone shipping_zone', state.shipping_zone);

  const changeApprove = () =>
    setState(old => ({...old, approve: !state.approve}));

  useEffect(() => {
    console.log('Yesssss');
    Promise.all([
      dispatch(getZones(184)),
      dispatch(initGuestCheckout()),
    ]).finally(() => {
      const selectedZone = zones.find(
        (item: any) => item.zone_id == state.payment_zone,
      );
      setState(old => ({
        ...old,
        payment_zoneName: selectedZone?.name ?? zones[0]?.name,
        payment_zone: selectedZone?.zone_id ?? zones[0]?.zone_id,
      }));
      const selectedZone2 = zones.find(
        (item: any) => item.zone_id == state.shipping_zone,
      );
      setState(old => ({
        ...old,
        shipping_zoneName: selectedZone2?.name ?? zones[0]?.name,
        shipping_zone: selectedZone2?.zone_id ?? zones[0]?.zone_id,
      }));
      dispatch(
        setGuestShippingAddress(
          {
            country_id: state.shipping_country,
            zone_id: selectedZone2?.zone_id ?? zones[0]?.zone_id,
          },
          () => {
            dispatch(
              getShipingMethods(() => {
                dispatch(
                  setGuestPaymentAddress(
                    {
                      country_id: state.payment_country,
                      zone_id: selectedZone?.zone_id ?? zones[0]?.zone_id,
                    },
                    () => {
                      dispatch(getPaymentsMethods());
                      setState(old => ({...old, loader: false}));
                    },
                  ),
                );
              }),
            );
          },
        ),
      );
    });
  }, []);

  const {paymentSetted, shippingSetted} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );

  const handleCkeckoutPress = () => {
    if (state.approve && paymentSetted && shippingSetted) {
      dispatch(
        validateGuest(
          {
            firstname: state.payment_firstname,
            telephone: state.payment_phone,
            company: state.payment_phone,
            email: state.payment_email,
            country_id: state.payment_country,
            zone_id: state.payment_zone,
            address_1: state.payment_address_1,
          },
          () => {
            console.log('validateGuest');

            dispatch(
              validateGuestShipping(
                {
                  firstname: state.shipping_firstname,
                  company: state.shipping_phone,
                  country_id: state.shipping_country,
                  zone_id: state.shipping_zone,
                  address_1: state.shipping_address_1,
                },
                () => {
                  console.log('validateGuestShipping');

                  var _data = {
                    shipping_method: state.shipping_method,
                  };
                  if (state.delivery_time != '') {
                    _data.deliverydate = state.delivery_date;
                    _data.delivery_date = state.delivery_date;
                    _data.delivery_time = state.delivery_time;
                    _data.deliverytime = state.delivery_time;
                  }
                  console.log('datadata', _data);

                  dispatch(
                    validateShippingMethod(
                      _data,
                      () => {
                        console.log('validateShippingMethod');

                        navigation.navigate('CheckoutConfirmScreen');
                      },
                      error => {
                        console.log('validateShippingMethod error');

                        if (error.warning) {
                          setState(old => ({
                            ...old,
                            errors: {warning: error.warning},
                          }));
                        }
                        scrollRef.current?.scrollTo({
                          y: 0,
                          animated: true,
                        });
                      },
                    ),
                  );
                },
                error => {
                  console.log('validateGuestShipping error');

                  var errors = {};
                  if (error.firstname) {
                    errors.shipping_firstname = error.firstname;
                  }
                  if (error.company) {
                    errors.shipping_phone = error.company;
                  }
                  setState(old => ({...old, errors: errors}));
                  scrollRef.current?.scrollTo({
                    y: 0,
                    animated: true,
                  });
                },
              ),
            );
          },
          error => {
            console.log('validateGuest error');

            var errors = {};
            if (error.firstname) {
              errors.payment_firstname = error.firstname;
            }
            if (error.telephone) {
              errors.payment_phone = error.telephone;
            }
            if (error.email) {
              errors.payment_email = error.email;
            }
            setState(old => ({...old, errors: errors}));
            scrollRef.current?.scrollTo({
              y: 0,
              animated: true,
            });
          },
        ),
      );
      // ;
    } else if (inStockArray.includes(false)) {
      showMessage({
        type: 'danger',
        message: t('plzReduceQty'),
      });
    }
  };

  const praseModule = (module: any) => {
    if (module.code == 'multi_modules' && module.data !== null) {
      return (
        <>
          <SectionTitle
            title={t('Suggested Products')}
            sub_title=""
            style={[styles.sectionTitle]}
          />
          <SuggestedProducts modules={module.data.modules} />
        </>
      );
    }
  };
  const [paymentSearch, setPaymentSearch] = useState('');
  const [filteredPaymentZones, setFilteredPaymentZones] = useState(zones);

  const searchPaymentZonesFunction = (text: string) => {
    if (text) {
      const newFilteredZones = zones.filter(function (item: {name: string}) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredPaymentZones(newFilteredZones);
      setPaymentSearch(text);
    } else {
      setFilteredPaymentZones(zones);
      setPaymentSearch(text);
    }
  };
  const [shippingSearch, setShippingSearch] = useState('');
  const [filteredShippingZones, setFilteredShippingZones] = useState(zones);

  const searchShippingZonesFunction = (text: string) => {
    if (text) {
      const newFilteredZones = zones.filter(function (item: {name: string}) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredShippingZones(newFilteredZones);
      setShippingSearch(text);
    } else {
      setFilteredShippingZones(zones);
      setShippingSearch(text);
    }
  };
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch(PaymentSetted(false));
      dispatch(ShippingSetted(false));
    });
    return unsubscribe;
  }, [navigation]);
  return (
    <>
      <SafeView>
        <LogoHeader Arrow noShare style={{paddingHorizontal: 16}} />
        {state.loader ? (
          <View style={{height: phoneHeight / 2}}>
            <Loader />
          </View>
        ) : (
          <ScrollView
            ref={scrollRef}
            contentContainerStyle={{paddingBottom: phoneHeight / 6}}>
            {checkoutData?.content_top?.modules?.map((e: any) =>
              praseModule(e),
            )}
            <View style={styles.centerView}>
              {state.errors.warning && (
                <View
                  style={{
                    backgroundColor: ColorWithOpacity(Colors.red, 0.7),
                    padding: PixelPerfect(5),
                    borderRadius: PixelPerfect(5),
                    marginVertical: PixelPerfect(10),
                  }}>
                  <Text
                    style={{
                      color: '#fff',
                      fontFamily: Fonts.SemiBold,
                      textAlign: 'center',
                    }}>
                    {state.errors.warning}
                  </Text>
                </View>
              )}

              <Text style={styles.title}>{t('checkout')}</Text>
              <Text style={styles.secondTitle}>
                {t('Do you have an account ?')}
                <Text
                  style={{textDecorationLine: 'underline'}}
                  onPress={() => navigation?.navigate('LoginScreen')}>
                  {t('Log in now')}
                </Text>
              </Text>
              <View>
                <Text style={styles.secondTitle}>
                  {t('theName')} <Text style={{color: 'red'}}>*</Text>
                </Text>
                <MainInput
                  value={state.payment_firstname}
                  style={[styles.sharedInput]}
                  onChangeText={(text: string) => {
                    setState(old => ({...old, payment_firstname: text}));
                    delete state.errors.payment_firstname;
                  }}
                  underlineColorAndroid="transparent"
                  errorText={state.errors.payment_firstname}
                />
                <Text style={styles.secondTitle}>
                  {t('phone')} <Text style={{color: 'red'}}>*</Text>
                </Text>
                <MainInput
                  value={state.payment_phone}
                  style={[styles.sharedInput]}
                  onChangeText={(text: string) => {
                    setState(old => ({...old, payment_phone: text}));
                    delete state.errors.payment_phone;
                  }}
                  underlineColorAndroid="transparent"
                  errorText={state.errors.payment_phone}
                />
                <Text style={styles.secondTitle}>
                  {t('email')} <Text style={{color: 'red'}}>*</Text>
                </Text>
                <MainInput
                  value={state.payment_email}
                  style={[styles.sharedInput]}
                  onChangeText={(text: string) => {
                    setState(old => ({...old, payment_email: text}));
                    delete state.errors.payment_email;
                  }}
                  underlineColorAndroid="transparent"
                  errorText={state.errors.payment_email}
                />
                <Text style={styles.secondTitle}>
                  {t('city')} <Text style={{color: 'red'}}>*</Text>
                </Text>
                <RoundSelector
                  title={state.payment_zoneName}
                  onPress={() =>
                    setState(old => ({...old, ListPaymentAddressOpen: true}))
                  }
                  styleTitle={{
                    color:
                      state.payment_zone == 0
                        ? ColorWithOpacity('#0D0E10', 0.5)
                        : 'black',
                    fontFamily: Fonts.Regular,
                  }}
                  style={styles.sharedSelectors}
                  iconColor={'#B7B7B7'}
                />
                <Text style={styles.secondTitle}>{t('detailedAddress')}</Text>
                <MainInput
                  value={state.payment_address_1}
                  style={[styles.sharedInput]}
                  onChangeText={(text: string) =>
                    setState(old => ({...old, payment_address_1: text}))
                  }
                  underlineColorAndroid="transparent"
                />
              </View>
              <Text style={styles.title}>{t('Receiver Details')}</Text>
              <CheckBox
                checked={state.askSender}
                title={t('Ask the recipient for the address')}
                onPress={() => {
                  setState(old => ({...old, askSender: !state.askSender}));
                  dispatch(setAskSender(state.askSender == true ? 'yes' : ''));
                }}
                style={{marginBottom: 20}}
              />
              <Text
                style={{
                  fontFamily: Fonts.Regular,
                  fontSize: PixelPerfect(11),
                  color: '#888888',
                }}>
                {t(
                  'We will contact the recipient for the address. Delivery time may be affected if we are unable to contact them.',
                )}
              </Text>
              <Text style={styles.secondTitle}>
                {t("Recipient's Name")} <Text style={{color: 'red'}}>*</Text>
              </Text>
              <MainInput
                value={state.shipping_firstname}
                style={[styles.sharedInput]}
                onChangeText={(text: string) => {
                  setState(old => ({...old, shipping_firstname: text}));
                  delete state.errors.shipping_firstname;
                }}
                underlineColorAndroid="transparent"
                errorText={state.errors.shipping_firstname}
              />
              <Text style={styles.secondTitle}>
                {t('phone')} <Text style={{color: 'red'}}>*</Text>
              </Text>
              <MainInput
                value={state.shipping_phone}
                style={[styles.sharedInput]}
                onChangeText={(text: string) => {
                  setState(old => ({...old, shipping_phone: text}));
                  delete state.errors.shipping_phone;
                }}
                underlineColorAndroid="transparent"
                errorText={state.errors.shipping_phone}
              />
              <Text style={styles.secondTitle}>
                {t('city')} <Text style={{color: 'red'}}>*</Text>
              </Text>
              <RoundSelector
                title={state.shipping_zoneName}
                onPress={() =>
                  setState(old => ({...old, ListShippingAddressOpen: true}))
                }
                styleTitle={{
                  color:
                    state.shipping_zone == 0
                      ? ColorWithOpacity('#0D0E10', 0.5)
                      : 'black',
                  fontFamily: Fonts.Regular,
                }}
                style={styles.sharedSelectors}
                iconColor={'#B7B7B7'}
              />
              {!state.askSender && (
                <>
                  <Text style={styles.secondTitle}>{t('detailedAddress')}</Text>
                  <MainInput
                    value={state.shipping_address_1}
                    style={[styles.sharedInput]}
                    onChangeText={(text: string) =>
                      setState(old => ({...old, shipping_address_1: text}))
                    }
                    underlineColorAndroid="transparent"
                  />
                </>
              )}
            </View>

            <CartAndMethods
              onComment={(text: any) => {
                setState(old => ({...old, comment: text}));
              }}
              onNote={(text: any) => setState(old => ({...old, note: text}))}
              onSender={(status: any) =>
                setState(old => ({...old, note: status}))
              }
              onShippingMethod={(method: any) =>
                setState(old => ({...old, shipping_method: method}))
              }
              onSelectDelivery={(date: any, time: any) => {
                setState(old => ({
                  ...old,
                  delivery_date: date,
                  delivery_time: time,
                }));
              }}
              inStockArray={inStockArray}
            />

            <CheckBox
              style={{marginTop: 20, paddingHorizontal: 16}}
              checked={state.approve}
              onPress={changeApprove}
              title={t('iRead')}
              diffrentTitle={t('terms')}
              onDiffrentTitlePress={() =>
                navigation.navigate('TermsConditions')
              }
            />
          </ScrollView>
        )}
      </SafeView>
      <PopUp
        visible={state.ListPaymentAddressOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListPaymentAddressOpen: false}))
        }>
        <View>
          <MainInput
            style={{width: '94%', alignSelf: 'center', marginBottom: 10}}
            placeholder={t('Search')}
            value={paymentSearch}
            onChangeText={text => searchPaymentZonesFunction(text)}
          />

          <FlatList
            contentContainerStyle={{paddingHorizontal: 16}}
            data={filteredPaymentZones}
            keyExtractor={item => item.zone_id}
            renderItem={({item}) => (
              <CheckBox
                checked={item.zone_id == state.payment_zone}
                title={item.name}
                onPress={() => {
                  dispatch(
                    setGuestPaymentAddress(
                      {
                        country_id: state.payment_country,
                        zone_id: item.zone_id,
                      },
                      () => {
                        dispatch(getPaymentsMethods());
                      },
                    ),
                  );
                  setState(old => ({
                    ...old,
                    payment_zone: item.zone_id,
                    payment_zoneName: item.name,
                    ListPaymentAddressOpen: false,
                  }));
                }}
              />
            )}
          />
        </View>
      </PopUp>
      <PopUp
        visible={state.ListShippingAddressOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListShippingAddressOpen: false}))
        }>
        <View>
          <MainInput
            style={{width: '94%', alignSelf: 'center', marginBottom: 10}}
            placeholder={t('Search')}
            value={shippingSearch}
            onChangeText={text => searchShippingZonesFunction(text)}
          />

          <FlatList
            contentContainerStyle={{paddingHorizontal: 16}}
            data={filteredShippingZones}
            keyExtractor={item => item.zone_id}
            renderItem={({item}) => (
              <CheckBox
                checked={item.zone_id == state.shipping_zone}
                title={item.name}
                onPress={() => {
                  dispatch(
                    setGuestShippingAddress(
                      {
                        country_id: state.shipping_country,
                        zone_id: item.zone_id,
                      },
                      () => {
                        dispatch(getShipingMethods());
                      },
                    ),
                  );
                  console.log('item.zone_id', {
                    country_id: state.shipping_country,
                    zone_id: item.zone_id,
                  });

                  setState(old => ({
                    ...old,
                    shipping_zone: item.zone_id,
                    shipping_zoneName: item.name,
                    ListShippingAddressOpen: false,
                  }));
                }}
              />
            )}
          />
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
          bottom: PixelPerfect(90),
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
      <View style={styles.buttonCon}>
        {state.approve && paymentSetted && shippingSetted && (
          <ColoredButton title={t('checkout')} onPress={handleCkeckoutPress} />
        )}
      </View>
    </>
  );
};

export default GuestCheckoutScreen;

const styles = StyleSheet.create({
  title: {
    marginBottom: PixelPerfect(12),
    marginTop: PixelPerfect(15),
    color: Colors.black,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    textAlign: 'left',
  },
  centerView: {
    paddingHorizontal: PixelPerfect(16),
  },
  sharedSelectors: {
    // backgroundColor: Colors.mainBack,
    marginBottom: 10,
    // height: PixelPerfect(50),
  },
  sharedInputs: {
    marginBottom: 10,
  },
  buttonCon: {
    backgroundColor: Colors.mainBack,
    ...SharedStyles.centred,
    ...SharedStyles.shadow,
    paddingTop: 9,
    paddingBottom: Platform.OS === 'ios' ? 24 : 9,
    paddingHorizontal: 16,
  },
  mapCon: {
    height: PixelPerfect(260),
    width: '100%',
    borderRadius: 25,
    marginBottom: 14,
    overflow: 'hidden',
  },
  address: {
    height: PixelPerfect(50),
    // width: '100%',
    // flexDirection: 'row',
    borderRadius: 30,
    // overflow: 'hidden',
    paddingHorizontal: 20,
    // justifyContent: 'center',
    // alignItems: 'center',
    // display: 'flex',
    backgroundColor: '#F2F2F2',
    marginBottom: PixelPerfect(10),

    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(15),
    color: Colors.medGray,
    textAlign: 'left',
    flex: 1,
    textAlignVertical: 'center',
  },
  addressButton: {
    backgroundColor: Colors.mainColor,
    borderRadius: PixelPerfect(30),
    justifyContent: 'center',
    alignItems: 'center',
    height: PixelPerfect(27),
    marginTop: PixelPerfect(14),
    width: PixelPerfect(100),
    marginBottom: PixelPerfect(20),
  },
  addressButtonTitle: {
    color: Colors.mainBack,
    fontSize: PixelPerfect(11),
    fontFamily: Fonts.Bold,
  },
  selectCountryText: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  secondTitle: {
    color: Colors.black,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    textAlign: 'left',
    marginBottom: PixelPerfect(10),
    paddingHorizontal: PixelPerfect(16),
  },
  sharedInput: {
    marginBottom: PixelPerfect(15),
    height: PixelPerfect(50),
  },
  sectionTitle: {
    marginTop: PixelPerfect(20),
    paddingHorizontal: PixelPerfect(16),
  },
});
