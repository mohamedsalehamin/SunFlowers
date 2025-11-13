import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import moment from 'moment';
import React, {useEffect, useState} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import {useDispatch, useSelector} from 'react-redux';
import CheckBoxRound from '../../../components/touchables/CheckBoxRound';
import DatePickerButton from '../../../components/touchables/DatePickerButton';
import {getDeleveryTimes} from '../../../store/actions/CheckoutActions';
import {RootState} from '../../../store/store';
import {Colors, Fonts, PixelPerfect} from '../../../styles/stylesConstants';
import Radio from '../../../components/touchables/Radio';
export const DeliveryTime = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();

  const {
    shippingMethods,
    shippingMethodsLoader,
    paymentData,
    paymentDataLoader,
    cartData,
    loader,
    checkoutData
  } = useSelector((state: RootState) => state.checkoutReducer);


  const [state, setState] = useState({
    dateAlert: false,
    selectedDate: '',
    selectedTime: '',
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
    console.log('checkoutReducer', checkoutData);
  }, []);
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
  return (
    <>
      <View>
        <Text style={styles.sharedTitle}>{t('Delivery time')}</Text>
        <Text style={styles.secondTitle}>{t('Delivery date')}</Text>
        <DatePickerButton
          dateText={state.selectedDate}
          onPress={() => setState(s => ({...s, dateAlert: true}))}
        />

        {state.times && state.times.length > 0 && (
          <>
            <Text style={styles.secondTitle}>{t('deliverytime')}</Text>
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
                    active={state.selectedTime == item?.time ? true : false}
                    onPress={() => {
                      setState(s => ({...s, selectedTime: item?.time}));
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
    marginBottom: PixelPerfect(10),
    marginTop: PixelPerfect(30),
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
    marginVertical: PixelPerfect(18),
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
