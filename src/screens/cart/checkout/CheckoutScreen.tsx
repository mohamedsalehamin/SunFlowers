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
import CheckBoxRound from '../../../components/touchables/CheckBoxRound';
import ColoredButton from '../../../components/touchables/ColoredButton';
import Radio from '../../../components/touchables/Radio';
import RoundSelector from '../../../components/touchables/RoundSelector';
import PopUp from '../../../components/views/PopUp';
import SafeView from '../../../components/views/SafeView';
import SuggestedProducts from '../../../components/views/SuggestedProducts';
import {regex} from '../../../constants/helpers';
import {getZones} from '../../../store/actions/accountActions';
import {
  getAddressessList,
  getPaymentsMethods,
  getShipingMethods,
  initCheckout,
  initCheckoutAnotherAddress,
  PaymentSetted,
  setAskSender,
  setGuestPaymentAddress,
  setGuestShippingAddress,
  setPaymentAddressId,
  setShippingAddressId,
  ShippingSetted,
  validatePaymentAddress,
  validateShippingAddress,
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

const CheckoutScreen = ({}) => {
  let inStockArray: [] = [];
  const {params}: any = useRoute();

  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const scrollRef = useRef();
  const {zones} = useSelector((state: RootState) => state.accountReducer);
  const {checkoutData, addressData, payment_method, shipping_method} =
    useSelector((state: RootState) => state.checkoutReducer);
  const {settingsData, selectedZone} = useSelector(
    (state: RootState) => state.authReducer,
  );
  const {paymentSetted, shippingSetted} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );

  const selectedAddress =
    addressData?.addresses == undefined || addressData?.addresses?.length == 0
      ? // Signed In - Not Have Addressess
        t('noAddressess')
      : //
        //
        // Signed In - Have Addressess
        addressData?.addresses[0]?.address?.split(regex).join(' - ');
  const selectedAddressID =
    addressData?.addresses?.length > 0
      ? addressData?.addresses[0]?.address_id
      : 0;
  const [state, setState] = useState({
    loader: true,
    paymentAddressType: 'old',
    shippingAddressType: 'old',
    ListPaymentAddressOpen: false,
    ListShippingAddressOpen: false,
    ListPaymentAddressZoneOpen: false,
    ListShippingAddressZoneOpen: false,
    approve: false,
    selectedPaymentAddressState: selectedAddress,
    selectedPaymentAddressStateID: selectedAddressID,
    selectedShippingAddressState: selectedAddress,
    selectedShippingAddressStateID: selectedAddressID,

    payment_firstname: '',
    payment_country: 184,
    payment_zone: selectedZone ?? 4241,
    payment_zoneName: '',
    payment_address_1: '',

    shipping_firstname: '',
    shipping_phone: '',
    shipping_country: 184,
    shipping_zone: selectedZone ?? 4241,
    shipping_zoneName: '',
    shipping_address_1: '',
    askSender: false,
    finalLoader: false,
    errors: {},
  });

  useEffect(() => {
    setState(old => ({
      ...old,
      selectedPaymentAddressState: selectedAddress,
      selectedShippingAddressState: selectedAddress,
    }));
  }, [selectedAddress]);
  useEffect(() => {
    setState(old => ({
      ...old,

      selectedPaymentAddressStateID: selectedAddressID,
      selectedShippingAddressStateID: selectedAddressID,
    }));
  }, [selectedAddressID]);

  const changeApprove = () =>
    setState(old => ({...old, approve: !state.approve}));

  useEffect(() => {
    const selectedZone1 = zones.find(
      (item: any) => item.zone_id == state.payment_zone,
    );
    setState(old => ({
      ...old,
      payment_zoneName: selectedZone1?.name ?? zones[0].name,
      payment_zone: selectedZone1?.zone_id ?? zones[0].zone_id,
    }));
    const selectedZone2 = zones.find(
      (item: any) => item.zone_id == state.shipping_zone,
    );
    setState(old => ({
      ...old,
      shipping_zoneName: selectedZone2?.name ?? zones[0].name,
      shipping_zone: selectedZone2?.zone_id ?? zones[0].zone_id,
    }));
  }, []);

  const handleCkeckoutPress = () => {
    if (state.approve && paymentSetted && shippingSetted) {
      setState(old => ({...old, finalLoader: true}));

      var paymentData = {};
      if (state.paymentAddressType == 'old') {
        paymentData = {
          payment_address: 'existing',
          address_id: state.selectedPaymentAddressStateID,
        };
      } else {
        paymentData = {
          payment_address: 'new',
          firstname: state.payment_firstname,
          country_id: state.payment_country,
          zone_id: state.payment_zone,
          address_1: state.payment_address_1,
          company: '',
        };
      }
      dispatch(
        validatePaymentAddress(
          paymentData,
          () => {
            var shippingData = {};
            if (state.shippingAddressType == 'old') {
              shippingData = {
                shipping_address: 'existing',
                address_id: state.selectedPaymentAddressStateID,
              };
            } else {
              shippingData = {
                shipping_address: 'new',
                firstname: state.shipping_firstname,
                country_id: state.shipping_country,
                zone_id: state.shipping_zone,
                address_1: state.shipping_address_1,
                company: state.shipping_phone,
              };
            }
            dispatch(
              validateShippingAddress(
                shippingData,
                () => {
                  var _data = {
                    shipping_method: state.shipping_method,
                  };
                  if (state.delivery_time != '') {
                    _data.deliverydate = state.delivery_date;
                    _data.delivery_date = state.delivery_date;
                    _data.delivery_time = state.delivery_time;
                    _data.deliverytime = state.delivery_time;
                  }
                  dispatch(
                    validateShippingMethod(
                      _data,
                      () => {
                        setState(old => ({...old, finalLoader: false}));
                        navigation.navigate('CheckoutConfirmScreen');
                      },
                      error => {
                        console.log('validateShippingMethod erroerrorr', error);

                        if (error.warning) {
                          setState(old => ({
                            ...old,
                            errors: {warning: error.warning},
                            finalLoader: false,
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
                  console.log('validateShippingAddress errorerror', error);

                  var errors = {};
                  if (error.firstname) {
                    errors.shipping_firstname = error.firstname;
                  }
                  if (error.company) {
                    errors.shipping_phone = error.company;
                  }
                  setState(old => ({
                    ...old,
                    errors: errors,
                    finalLoader: false,
                  }));
                  scrollRef.current?.scrollTo({
                    y: 0,
                    animated: true,
                  });
                },
              ),
            );
          },
          error => {
            console.log('validatePaymentAddress erroerrorr', error);
            var errors = {};
            if (error.firstname) {
              errors.payment_firstname = error.firstname;
            }
            if (error.company) {
              errors.payment_phone = error.company;
            }
            setState(old => ({...old, errors: errors, finalLoader: false}));

            scrollRef.current?.scrollTo({
              y: 0,
              animated: true,
            });
          },
        ),
      );
      // navigation.navigate('CheckoutConfirmScreen');
    } else if (inStockArray.includes(false)) {
      showMessage({
        type: 'danger',
        message: t('plzReduceQty'),
      });
    }
  };

  useEffect(() => {
    dispatch(getAddressessList());
  }, []);
  useEffect(() => {
    if (addressData?.addresses) {
      Promise.resolve(
        dispatch(
          initCheckoutAnotherAddress(addressData?.addresses[0]?.address_id),
        ),
      )
        .finally(() => {
          setState(old => ({...old, loader: false}));
        })
        .catch(() => {
          console.log('address error');
        });
    }
  }, [addressData]);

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
              <View>
                {addressData?.addresses?.length == 0 ? (
                  <View style={styles.address}>
                    <Text style={styles.addressText}>
                      {t("You don't have addressess")}
                    </Text>
                  </View>
                ) : (
                  <>
                    <Radio
                      active={state.paymentAddressType == 'old'}
                      label={t('I want to use an existing address')}
                      onPress={() => {
                        const selectedAddress =
                          addressData?.addresses == undefined ||
                          addressData?.addresses?.length == 0
                            ? // Signed In - Not Have Addressess
                              t('noAddressess')
                            : //
                              //
                              // Signed In - Have Addressess
                              addressData?.addresses[0]?.address
                                ?.split(regex)
                                .join(' - ');
                        setState(old => ({
                          ...old,
                          paymentAddressType: 'old',
                          selectedPaymentAddressState: selectedAddress,
                          selectedPaymentAddressStateID:
                            addressData?.addresses != undefined &&
                            addressData?.addresses?.length > 0
                              ? addressData?.addresses[0]?.address_id
                              : 0,
                        }));
                        dispatch(
                          setPaymentAddressId(
                            addressData?.addresses[0]?.address_id,
                          ),
                        );
                      }}
                    />
                    {state.paymentAddressType == 'old' && (
                      <View style={styles.address}>
                        <Text
                          style={styles.addressText}
                          numberOfLines={1}
                          onPress={() => {
                            dispatch(getAddressessList());
                            setState(old => ({
                              ...old,
                              ListPaymentAddressOpen: true,
                            }));
                          }}>
                          {state.selectedPaymentAddressState == '' ||
                          state.selectedPaymentAddressState == undefined
                            ? selectedAddress
                            : state.selectedPaymentAddressState}
                        </Text>
                      </View>
                    )}
                  </>
                )}
                <Radio
                  active={state.paymentAddressType == 'new'}
                  label={t('I want to use a new address')}
                  onPress={() => {
                    setState(old => ({...old, paymentAddressType: 'new'}));

                    dispatch(
                      setGuestPaymentAddress(
                        {
                          country_id: state.payment_country,
                          zone_id: state.payment_zone,
                        },
                        () => {
                          dispatch(getPaymentsMethods());
                        },
                      ),
                    );
                    // setState(old => ({
                    //   ...old,
                    //   payment_zone: item.zone_id,
                    //   payment_zoneName: item.name,
                    //   ListPaymentAddressZoneOpen: false,
                    // }));
                  }}
                />
                {state.paymentAddressType == 'new' && (
                  <>
                    <Text style={styles.secondTitle}>
                      {t('Name')} <Text style={{color: 'red'}}>*</Text>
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
                      {t('city')} <Text style={{color: 'red'}}>*</Text>
                    </Text>
                    <RoundSelector
                      title={state.payment_zoneName}
                      onPress={() =>
                        setState(old => ({
                          ...old,
                          ListPaymentAddressZoneOpen: true,
                        }))
                      }
                      styleTitle={{
                        fontFamily: Fonts.Regular,
                      }}
                      style={styles.sharedSelectors}
                      iconColor={'#B7B7B7'}
                    />
                    <Text style={styles.secondTitle}>
                      {t('detailedAddress')}
                    </Text>
                    <MainInput
                      value={state.payment_address_1}
                      style={[styles.sharedInput]}
                      onChangeText={(text: string) =>
                        setState(old => ({...old, payment_address_1: text}))
                      }
                      underlineColorAndroid="transparent"
                    />
                  </>
                )}
              </View>
            </View>
            <View style={styles.centerView}>
              <Text style={styles.title}>{t('Receiver Details')}</Text>
              <View>
                {addressData?.addresses?.length == 0 ? (
                  <View style={styles.address}>
                    <Text style={styles.addressText}>
                      {t("You don't have addressess")}
                    </Text>
                  </View>
                ) : (
                  <>
                    <Radio
                      active={state.shippingAddressType == 'old'}
                      label={t('I want to use an existing address')}
                      onPress={() => {
                        setState(old => ({...old, shippingAddressType: 'old'}));
                        const selectedAddress =
                          addressData?.addresses == undefined ||
                          addressData?.addresses?.length == 0
                            ? // Signed In - Not Have Addressess
                              t('noAddressess')
                            : //
                              //
                              // Signed In - Have Addressess
                              addressData?.addresses[0]?.address
                                ?.split(regex)
                                .join(' - ');
                        setState(old => ({
                          ...old,
                          shippingAddressType: 'old',
                          selectedShippingAddressState: selectedAddress,
                          selectedShippingAddressStateID:
                            addressData?.addresses != undefined &&
                            addressData?.addresses?.length > 0
                              ? addressData?.addresses[0]?.address_id
                              : 0,
                        }));
                        dispatch(
                          setShippingAddressId(
                            addressData?.addresses[0]?.address_id,
                          ),
                        );
                      }}
                    />
                    {state.shippingAddressType == 'old' && (
                      <View style={styles.address}>
                        <Text
                          style={styles.addressText}
                          numberOfLines={1}
                          onPress={() => {
                            dispatch(getAddressessList());
                            setState(old => ({
                              ...old,
                              ListShippingAddressOpen: true,
                            }));
                          }}>
                          {state.selectedShippingAddressState == '' ||
                          state.selectedShippingAddressState == undefined
                            ? selectedAddress
                            : state.selectedShippingAddressState}
                        </Text>
                      </View>
                    )}
                  </>
                )}
                <Radio
                  active={state.shippingAddressType == 'new'}
                  label={t('I want to use a new address')}
                  onPress={() => {
                    setState(old => ({...old, shippingAddressType: 'new'}));
                    dispatch(
                      setGuestShippingAddress(
                        {
                          country_id: state.payment_country,
                          zone_id: state.payment_zone,
                        },
                        () => {
                          dispatch(getShipingMethods());
                        },
                      ),
                    );
                  }}
                />
                {state.shippingAddressType == 'new' && (
                  <>
                    <CheckBox
                      checked={state.askSender}
                      title={t('Ask the recipient for the address')}
                      onPress={() => {
                        setState(old => ({
                          ...old,
                          askSender: !state.askSender,
                        }));
                        dispatch(
                          setAskSender(state.askSender == true ? 'yes' : ''),
                        );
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
                      {t('Name')} <Text style={{color: 'red'}}>*</Text>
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
                    {!state.askSender && (
                      <>
                        <Text style={styles.secondTitle}>
                          {t('city')} <Text style={{color: 'red'}}>*</Text>
                        </Text>
                        <RoundSelector
                          title={state.shipping_zoneName}
                          onPress={() =>
                            setState(old => ({
                              ...old,
                              ListShippingAddressZoneOpen: true,
                            }))
                          }
                          styleTitle={{
                            fontFamily: Fonts.Regular,
                          }}
                          style={styles.sharedSelectors}
                          iconColor={'#B7B7B7'}
                        />
                        <Text style={styles.secondTitle}>
                          {t('detailedAddress')}
                        </Text>
                        <MainInput
                          value={state.shipping_address_1}
                          style={[styles.sharedInput]}
                          onChangeText={(text: string) =>
                            setState(old => ({
                              ...old,
                              shipping_address_1: text,
                            }))
                          }
                          underlineColorAndroid="transparent"
                        />
                      </>
                    )}
                  </>
                )}
              </View>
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
      <View style={styles.bottomView}>
        <ColoredButton
          title={t('checkout')}
          loading={state.finalLoader}
          disable={
            !(state.approve && paymentSetted && shippingSetted) &&
            !state.finalLoader
          }
          onPress={() =>
            state.approve && paymentSetted && shippingSetted
              ? handleCkeckoutPress()
              : null
          }
        />
      </View>
      <PopUp
        visible={state.ListPaymentAddressOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListPaymentAddressOpen: false}))
        }>
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: 16,
          }}
          data={addressData?.addresses}
          renderItem={({item}) => (
            <CheckBoxRound
              title={item.address.split(regex).join(' ')}
              checked={state.selectedPaymentAddressStateID == item.address_id}
              onPress={() => {
                dispatch(setPaymentAddressId(item.address_id));
                setState(old => ({
                  ...old,
                  selectedAddress: item.address.split(regex).join(' '),
                  selectedPaymentAddressState: item.address
                    .split(regex)
                    .join(' '),
                  selectedPaymentAddressStateID: item.address_id,
                  ListPaymentAddressOpen: false,
                }));
              }}
            />
          )}
        />
      </PopUp>
      <PopUp
        visible={state.ListShippingAddressOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListShippingAddressOpen: false}))
        }>
        <FlatList
          contentContainerStyle={{
            paddingHorizontal: 16,
          }}
          data={addressData?.addresses}
          renderItem={({item}) => (
            <CheckBoxRound
              title={item.address.split(regex).join(' ')}
              checked={state.selectedShippingAddressStateID == item.address_id}
              onPress={() => {
                dispatch(setShippingAddressId(item.address_id));
                setState(old => ({
                  ...old,
                  selectedAddress: item.address.split(regex).join(' '),
                  selectedShippingAddressState: item.address
                    .split(regex)
                    .join(' '),
                  selectedShippingAddressStateID: item.address_id,
                  ListShippingAddressOpen: false,
                }));
              }}
            />
          )}
        />
      </PopUp>
      <PopUp
        visible={state.ListPaymentAddressZoneOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListPaymentAddressZoneOpen: false}))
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
                    ListPaymentAddressZoneOpen: false,
                  }));
                }}
              />
            )}
          />
        </View>
      </PopUp>
      <PopUp
        visible={state.ListShippingAddressZoneOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListShippingAddressZoneOpen: false}))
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
                  setState(old => ({
                    ...old,
                    shipping_zone: item.zone_id,
                    shipping_zoneName: item.name,
                    ListShippingAddressZoneOpen: false,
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
    </>
  );
};

export default CheckoutScreen;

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
    borderRadius: 30,
    paddingHorizontal: 20,
    backgroundColor: '#F2F2F2',
    marginBottom: PixelPerfect(10),

    justifyContent: 'center',

    flex: 1,
  },
  addressText: {
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(15),
    color: Colors.medGray,
    textAlign: 'left',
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
  bottomView: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'ios' ? PixelPerfect(20) : PixelPerfect(10),
    paddingHorizontal: 16,
    flexDirection: 'row',
    backgroundColor: Colors.mainBack,
    ...SharedStyles.shadow,
    // paddingBottom: Platform.OS === 'ios' ? PixelPerfect(50) : 10,
  },
});
