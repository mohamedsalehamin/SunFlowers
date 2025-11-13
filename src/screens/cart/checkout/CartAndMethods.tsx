import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useDispatch, useSelector} from 'react-redux';
import MainInput from '../../../components/inputs/MainInput';
import CheckBox from '../../../components/touchables/CheckBox';
import DatePickerButton from '../../../components/touchables/DatePickerButton';
import Radio from '../../../components/touchables/Radio';
import {
  getDeleveryTimes,
  SetPaymentMethod,
  SetShippingtMethod,
} from '../../../store/actions/CheckoutActions';
import {RootState} from '../../../store/store';
import {Colors, Fonts, PixelPerfect} from '../../../styles/stylesConstants';
import RenderTotals from '../RenderTotals';
import {SvgXml} from 'react-native-svg';
import {extractSVG, NewSARCurrency} from '../../../constants/helpers';

export const CartAndMethods = ({
  inStockArray,
  onComment,
  onNote,
  onSelectDelivery,
  onSender,
  onShippingMethod,
}) => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();

  const {
    shippingMethods,
    shippingMethodsLoader,
    paymentData,
    paymentDataLoader,
    cartData,
    loader,
    checkoutData,
  } = useSelector((state: RootState) => state.checkoutReducer);

  const [comment, setComment] = useState('');
  const [note, setNote] = useState('');
  const [code, setCode] = useState({
    shipingCode: '',
    paymentCode: '',
  });
  const [state, setState] = useState({
    dateAlert: false,
    selectedDate: '',
    selectedTime: '',
    times: [],
    sender: false,
  });
  useEffect(() => {
    var dateTimeStap = new Date();
    let formatedDate = moment(dateTimeStap).format('YYYY-MM-DD');
    setState(s => ({
      ...s,
      selectedDate: formatedDate,
      times: [],
    }));
    dispatch(
      getDeleveryTimes(formatedDate, data => {
        setState(s => ({...s, times: data}));
      }),
    );
  }, []);
  useEffect(() => {
    console.log(
      'shippingMethods.shipping_methods',
      shippingMethods.shipping_methods,
    );
    if (shippingMethods.shipping_methods) {
      const methods = shippingMethods.shipping_methods;
      const methodKeys = Object.keys(methods);

      // Try to find a method with code 'free.free'
      const freeMethodKey = methodKeys.find(key =>
        Object.keys(methods[key].quote).some(
          quoteKey => methods[key].quote[quoteKey]?.code === 'free.free',
        ),
      );

      // Use free method if found, otherwise use the first method
      const selectedMethodKey = freeMethodKey || methodKeys[0];

      if (selectedMethodKey) {
        const selectedMethod = methods[selectedMethodKey];
        const firstQuoteKey = Object.keys(selectedMethod.quote)[0];
        const firstQuote = selectedMethod.quote[firstQuoteKey];

        if (firstQuote) {
          const selectedCode = firstQuote.code;

          setCode(old => ({
            ...old,
            shipingCode: selectedCode,
          }));

          onShippingMethod(selectedCode);

          const data = {
            shipping_method: selectedCode,
            comment: comment,
            note: note,
            sender: state.sender == true ? 'yes' : '',
            ...(state.selectedTime && {
              deliverytime: state.selectedTime,
              deliverydate: state.selectedDate,
            }),
          };

          dispatch(SetShippingtMethod(data));
        }
      }
    }
  }, [shippingMethods]);

  useEffect(() => {
    if (paymentData.payment_methods) {
      const methods = paymentData.payment_methods;
      const firstMethodKey = Object.keys(methods)[0];
      if (firstMethodKey) {
        const firstMethod = methods[firstMethodKey];
        if (firstMethod?.code) {
          setCode(old => ({
            ...old,
            paymentCode: firstMethod.code,
          }));
          dispatch(SetPaymentMethod(firstMethod.code, comment));
        }
      }
    }
  }, [paymentData]);

  const selectedDate = date => {
    var dateTimeStap = new Date(date);
    let formatedDate = moment(dateTimeStap).format('YYYY-MM-DD');
    setState(s => ({
      ...s,
      selectedDate: formatedDate,
      times: [],
    }));
    dispatch(
      getDeleveryTimes(formatedDate, data => {
        setState(s => ({...s, times: data}));
      }),
    );
  };
  console.log('checkoutReducerCartAndMethods', checkoutData);
  const ShipingMethods = () => {
    let methods: any = {};
    if (shippingMethods.shipping_methods) {
      methods = shippingMethods.shipping_methods;
    }
    const SAR = (m, key2) => {
      if (!methods[m]?.quote?.[key2]?.cost) {
        return null;
      }

      return (
        <View
          style={{
            flexDirection: 'row',
            flex: 1,
            alignItems: 'center',
            alignSelf: 'flex-end',
          }}>
          <Text
            style={{
              color: Colors.medGray,
              fontFamily: Fonts.Regular,
              fontSize: PixelPerfect(15),
              flex: 1,
              textAlign: 'right',
            }}>
            {methods[m]?.quote?.[key2]?.cost}
          </Text>
          <SvgXml
            xml={NewSARCurrency()}
            fill={Colors.medGray}
            width={16}
            height={16}
          />
        </View>
      );
    };
    return Object.keys(methods).map(m => {
      for (const [key2, value2] of Object.entries(methods[m].quote)) {
        let title, endText, endTextSar;

        if (key2.includes('xshippingpro')) {
          title = value2?.title;
          const normalPrice = extractSVG(value2?.text);
          const priceFunc = normalPrice => {
            return (
              <View
                style={{
                  flexDirection: 'row',
                  flex: 1,
                  alignItems: 'center',
                  alignSelf: 'flex-end',
                  gap: PixelPerfect(5),
                }}>
                <Text
                  style={{
                    color: Colors.mainColor,
                    fontFamily: Fonts.Bold,
                    fontSize: PixelPerfect(15),
                    flex: 1,
                    textAlign: 'right',
                  }}>
                  {normalPrice?.text}
                </Text>
                {normalPrice.svg && (
                  <SvgXml
                    xml={NewSARCurrency()}
                    fill={Colors.mainColor}
                    width={16}
                    height={16}
                  />
                )}
              </View>
            );
          };
          endTextSar = priceFunc(normalPrice);
        } else {
          title = methods[m].title;
          endTextSar = SAR(m, key2);
        }

        return (
          <View
            style={{
              borderWidth: 2,
              borderColor: '#E6E8EA',
              height: PixelPerfect(50),
              justifyContent: 'center',
              paddingHorizontal: PixelPerfect(16),
              marginBottom: PixelPerfect(10),
              borderRadius: PixelPerfect(10),
            }}>
            <Radio
              contentContainerStyle={{marginBottom: 0}}
              label={title}
              active={
                code.shipingCode == methods[m]?.quote?.[key2]?.code
                  ? true
                  : false
              }
              onPress={() => {
                setCode(old => ({
                  ...old,
                  shipingCode: methods[m]?.quote?.[key2]?.code,
                }));
                onShippingMethod(methods[m]?.quote?.[key2]?.code);
                var data = {
                  shipping_method: methods[m]?.quote?.[key2]?.code,
                  comment: comment,
                  note: note,
                  sender: state.sender == true ? 'yes' : '',
                };
                if (state.selectedTime) {
                  data = {
                    ...data,
                    deliverytime: state.selectedTime,
                    deliverydate: state.selectedDate,
                  };
                }
                dispatch(SetShippingtMethod(data));
              }}
              // endText={endText}
              endTextSar={endTextSar}
            />
          </View>
        );
      }
    });
  };

  const PaymentMethods = () => {
    let methods: any = {};
    if (paymentData.payment_methods) {
      methods = paymentData.payment_methods;
    }
    return Object.keys(methods).map(m => {
      let objectValue = methods[m];
      if (objectValue.hasOwnProperty('sub_methods')) {
        return Object.keys(methods[m].sub_methods).map(s => {
          let objectValue2 = methods[m].sub_methods[s];
          console.log('sub_methodssub_methods', objectValue2.code);

          if (Platform.OS == 'android' && objectValue2.code == 'ap') {
            return false;
          }
          return (
            <View
              style={{
                borderWidth: 2,
                borderColor: '#E6E8EA',
                height: PixelPerfect(50),
                justifyContent: 'center',
                paddingHorizontal: PixelPerfect(16),
                marginBottom: PixelPerfect(10),
                borderRadius: PixelPerfect(10),
              }}>
              <Radio
                contentContainerStyle={{marginBottom: 0}}
                label={methods[m].title.replace(/<[^>]*>?/gm, '')}
                active={code.paymentCode == methods[m].code ? true : false}
                onPress={() => {
                  setCode(old => ({...old, paymentCode: methods[m].code}));
                  dispatch(SetPaymentMethod(methods[m].code, comment));
                }}
              />
            </View>
          );
        });
      } else if (methods[m].code == 'myfatoorah_direct') {
        return (
          <View
            style={{
              borderWidth: 2,
              borderColor: '#E6E8EA',
              height: PixelPerfect(50),
              justifyContent: 'center',
              paddingHorizontal: PixelPerfect(16),
              marginBottom: PixelPerfect(10),
              borderRadius: PixelPerfect(10),
            }}>
            <Radio
              contentContainerStyle={{marginBottom: 0}}
              label={methods[m].title.replace(/<[^>]*>?/gm, '')}
              active={code.paymentCode == methods[m].code ? true : false}
              onPress={() => {
                setCode(old => ({...old, paymentCode: methods[m].code}));
                dispatch(SetPaymentMethod(methods[m].code, comment));
              }}
            />
          </View>
        );
      } else {
        if (methods[m].code == 'tap') {
          return (
            <View
              style={{
                borderWidth: 2,
                borderColor: '#E6E8EA',
                height: PixelPerfect(50),
                justifyContent: 'center',

                paddingHorizontal: PixelPerfect(16),
                marginBottom: PixelPerfect(10),
                borderRadius: PixelPerfect(10),
              }}>
              <Radio
                contentContainerStyle={{marginBottom: 0}}
                imageLabel={
                  <Image
                    source={require('../../../assets/icons/tap.png')}
                    style={{
                      width: PixelPerfect(190),
                      height: PixelPerfect(25),
                      resizeMode: 'contain',
                    }}
                  />
                }
                active={code.paymentCode == methods[m].code ? true : false}
                onPress={() => {
                  setCode(old => ({...old, paymentCode: methods[m].code}));
                  dispatch(SetPaymentMethod(methods[m].code, comment));
                }}
              />
            </View>
          );
        }
        if (methods[m].code == 'cod') {
          return (
            <View
              style={{
                borderWidth: 2,
                borderColor: '#E6E8EA',
                height: PixelPerfect(50),
                justifyContent: 'center',

                paddingHorizontal: PixelPerfect(16),
                marginBottom: PixelPerfect(10),
                borderRadius: PixelPerfect(10),
              }}>
              <Radio
                contentContainerStyle={{marginBottom: 0}}
                label={methods[m].title.replace(/<[^>]*>?/gm, '')}
                endImage={
                  <Image
                    source={require('../../../assets/icons/COD.png')}
                    style={{
                      width: PixelPerfect(70),
                      height: PixelPerfect(25),
                      resizeMode: 'contain',
                    }}
                  />
                }
                active={code.paymentCode == methods[m].code ? true : false}
                onPress={() => {
                  setCode(old => ({...old, paymentCode: methods[m].code}));
                  dispatch(SetPaymentMethod(methods[m].code, comment));
                }}
              />
            </View>
          );
        }
        return (
          <View
            style={{
              borderWidth: 2,
              borderColor: '#E6E8EA',
              height: PixelPerfect(50),
              justifyContent: 'center',

              paddingHorizontal: PixelPerfect(16),
              marginBottom: PixelPerfect(10),
              borderRadius: PixelPerfect(10),
            }}>
            <Radio
              contentContainerStyle={{marginBottom: 0}}
              label={methods[m].title.replace(/<[^>]*>?/gm, '')}
              active={code.paymentCode == methods[m].code ? true : false}
              onPress={() => {
                setCode(old => ({...old, paymentCode: methods[m].code}));
                dispatch(SetPaymentMethod(methods[m].code, comment));
              }}
            />
          </View>
        );
      }
    });
  };

  return (
    <>
      <View>
        <View style={{marginHorizontal: PixelPerfect(16)}}>
          <Text style={styles.secondTitle}>
            {t('Dedication text (optional)')}
          </Text>
          <MainInput
            value={comment}
            style={[styles.sharedInput, styles.largeInput]}
            placeholder={t('Maximum 40 characters')}
            onChangeText={(text: string) => {
              const limitedText = text.slice(0, 40);
              setComment(limitedText);
            }}
            onBlur={() => {
              onComment(comment);
              if (code.shipingCode != '') {
                var data = {
                  shipping_method: code.shipingCode,
                  comment: comment,
                  note: note,
                  deliverytime: state.selectedTime,
                  deliverydate: state.selectedDate,
                  sender: state.sender == true ? 'yes' : '',
                };
                dispatch(SetShippingtMethod(data));
              }
            }}
            multiline={true}
            underlineColorAndroid="transparent"
          />
          <Text style={[styles.secondTitle, {marginTop: PixelPerfect(10)}]}>
            {t('Notes to Florist (optional)')}
          </Text>
          <MainInput
            value={note}
            style={[styles.sharedInput, styles.largeInput]}
            onChangeText={(text: string) => setNote(text)}
            onBlur={() => {
              onNote(note);
              if (code.shipingCode != '') {
                var data = {
                  shipping_method: code.shipingCode,
                  comment: comment,
                  note: note,
                  deliverytime: state.selectedTime,
                  deliverydate: state.selectedDate,
                  sender: state.sender == true ? 'yes' : '',
                };
                dispatch(SetShippingtMethod(data));
              }
            }}
            multiline={true}
            underlineColorAndroid="transparent"
          />
          <CheckBox
            checked={state.sender}
            title={t('Show sender identity')}
            onPress={() => {
              onSender(!state.sender);
              setState(s => ({...s, sender: !state.sender}));
              if (code.shipingCode != '') {
                var data = {
                  shipping_method: code.shipingCode,
                  comment: comment,
                  note: note,
                  deliverytime: state.selectedTime,
                  deliverydate: state.selectedDate,
                  sender: state.sender == true ? 'yes' : '',
                };
                dispatch(SetShippingtMethod(data));
              }
            }}
            style={{marginVertical: PixelPerfect(20)}}
          />
          <View>
            <Text style={styles.sharedTitle}>{t('Delivery time')}</Text>
            <Text style={styles.secondTitle}>
              {t('Delivery date')} <Text style={{color: 'red'}}>*</Text>
            </Text>
            <DatePickerButton
              dateText={state.selectedDate}
              onPress={() => setState(s => ({...s, dateAlert: true}))}
            />

            {state.times && state.times.length > 0 && (
              <>
                <Text style={styles.secondTitle}>
                  {t('deliverytime')} <Text style={{color: 'red'}}>*</Text>
                </Text>
                {state.times.map((item, index) => {
                  return (
                    <View
                      style={{
                        borderWidth: 2,
                        borderColor: '#E6E8EA',
                        height: PixelPerfect(50),
                        justifyContent: 'center',
                        paddingHorizontal: PixelPerfect(16),
                        marginBottom: PixelPerfect(10),
                        borderRadius: PixelPerfect(10),
                      }}>
                      <Radio
                        contentContainerStyle={{
                          marginBottom: 0,
                        }}
                        label={item?.time}
                        disabled={item?.disabled == 'disabled' ? true : false}
                        disabledText={
                          item?.disabled == 'disabled' ? t('Not available') : ''
                        }
                        active={state.selectedTime == item?.time ? true : false}
                        onPress={() => {
                          setState(s => ({...s, selectedTime: item?.time}));
                          onSelectDelivery(state.selectedDate, item?.time);
                          if (code.shipingCode != '') {
                            var data = {
                              shipping_method: code.shipingCode,
                              comment: comment,
                              note: note,
                              deliverytime: item?.time,
                              deliverydate: state.selectedDate,
                              sender: state.sender == true ? 'yes' : '',
                            };
                            console.log('datadatadatadata', data);

                            dispatch(SetShippingtMethod(data));
                          }
                        }}
                      />
                    </View>
                  );
                })}
              </>
            )}
            <DateTimePickerModal
              isVisible={state.dateAlert}
              mode={'date'}
              minimumDate={new Date()}
              maximumDate={moment(checkoutData?.enddate).toDate() || new Date()}
              onCancel={() => setState(s => ({...s, dateAlert: false}))}
              onConfirm={date => {
                setState(s => ({...s, dateAlert: false}));
                var dateTimeStap = new Date(date);
                let formatedDate = moment(dateTimeStap).format('YYYY-MM-DD');
                setState(s => ({
                  ...s,
                  selectedDate: formatedDate,
                  selectedTime: '',
                }));
                selectedDate(date);
              }}
            />
          </View>
        </View>

        {shippingMethodsLoader ? (
          <View style={{height: PixelPerfect(50)}}>
            <ActivityIndicator color={Colors.mainColor} size={30} />
          </View>
        ) : (
          <>
            {shippingMethods?.shipping_methods?.length == 0 ||
            shippingMethods?.shipping_methods == undefined ? (
              <Text style={styles.noMethodsText}>
                {t('noShipingToThisAddress')}
              </Text>
            ) : (
              <>
                <View style={styles.titleCon}>
                  <Text style={[styles.sharedTitle, {marginBottom: 0}]}>
                    {t('ShippingMethod')}
                  </Text>
                </View>

                <View style={styles.checkBoxCon}>
                  <ShipingMethods />
                </View>
              </>
            )}
          </>
        )}
        {shippingMethodsLoader ? (
          <View style={{height: PixelPerfect(50)}}>
            <ActivityIndicator color={Colors.mainColor} size={30} />
          </View>
        ) : (
          <>
            {paymentData.payment_methods?.length == 0 ||
            paymentData.payment_methods == undefined ? (
              <Text style={styles.noMethodsText}>
                {t('noPaymentToThisAddress')}
              </Text>
            ) : (
              <>
                <View style={styles.titleCon}>
                  <Text style={[styles.sharedTitle, {marginBottom: 0}]}>
                    {t('PaymentMethod')}
                  </Text>
                </View>

                <View style={styles.checkBoxCon}>
                  <PaymentMethods />
                </View>
              </>
            )}
          </>
        )}
      </View>

      <View style={styles.priceCon}>
        <RenderTotals />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    marginBottom: 12,
    marginTop: 15,
    color: Colors.black,
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.SemiBold,
    textAlign: 'left',
  },

  titleCon: {
    paddingHorizontal: PixelPerfect(16),
    paddingTop: PixelPerfect(17),
    paddingBottom: PixelPerfect(10),
  },
  sharedTitle: {
    marginBottom: PixelPerfect(12),
    color: Colors.black,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    textAlign: 'left',
  },
  secondTitle: {
    color: Colors.black,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    textAlign: 'left',
    marginBottom: PixelPerfect(10),
    paddingHorizontal: PixelPerfect(16),
  },
  checkBoxCon: {
    paddingHorizontal: PixelPerfect(16),
  },
  priceCon: {
    paddingHorizontal: PixelPerfect(16),
  },
  price: {
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.Medium,
    color: Colors.mainColor,
  },

  emptyTextCon: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: PixelPerfect(20),
  },

  noMethodsText: {
    fontSize: PixelPerfect(16),
    color: Colors.medGray,
    fontFamily: Fonts.Regular,
    marginVertical: 13,
    marginHorizontal: 16,
    textAlign: 'center',
  },
  sharedInput: {
    marginVertical: PixelPerfect(5),
    height: PixelPerfect(50),
  },
  largeInput: {
    height: PixelPerfect(100),
    borderRadius: PixelPerfect(20),
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    paddingTop: PixelPerfect(10),
  },
});
