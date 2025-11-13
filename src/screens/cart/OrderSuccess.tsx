import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React from 'react';
import {Linking, Pressable, StyleSheet, Text, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import {TickMarkIcon} from '../../assets/svg/icons';
import LogoCenterWithSearchBar from '../../components/headers/LogoCenterWithSearchBar';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {
  PaymentSetted,
  ShippingSetted,
} from '../../store/actions/CheckoutActions';
import {RootState} from '../../store/store';
import {ActionType} from '../../store/types/types';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
const OrderSuccess = ({}) => {
  const navigation: any = useNavigation();
  const {order_id} = useSelector((state: RootState) => state.checkoutReducer);
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const dispatch = useDispatch();

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      dispatch({
        type: ActionType.EMPTY_CART,
        paylaod: null,
      });
      dispatch({
        type: ActionType.ADD_TO_CART,
        payload: 0,
      });
      dispatch(PaymentSetted(false));
      dispatch(ShippingSetted(false));
    });
    return unsubscribe;
  }, [navigation]);
  return (
    <SafeView>
      <LogoCenterWithSearchBar noSearchBar />
      <View style={styles.centerView}>
        <View style={styles.cyrcle}>
          <TickMarkIcon />
        </View>
        <Text style={styles.successText}>{t('thanks')}</Text>
        <Text style={styles.youCanText}>
          {t('orderRecived')} <Text style={{color: '#0AD941'}}>{order_id}</Text>
        </Text>
        <Text style={[styles.youCanText, {marginBottom: PixelPerfect(30)}]}>
          {t('If you have any questions, please contact')}{' '}
          <Text
            onPress={() => navigation.navigate('ContactUs')}
            style={{color: '#0AD941'}}>
            {t('the site team.')}
          </Text>{' '}
          <Text>{t('Thank you for shopping with us!')}</Text>
        </Text>

        <ColoredButton
          title={t('ContinueShopping')}
          onPress={() => {
            dispatch(PaymentSetted(false));
            dispatch(ShippingSetted(false));
            navigation.navigate('HomeScreen');
          }}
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

export default OrderSuccess;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  cyrcle: {
    height: PixelPerfect(111),
    width: PixelPerfect(111),
    backgroundColor: '#FFF29D',
    borderRadius: PixelPerfect(100),
    marginTop: PixelPerfect(50),
    justifyContent: 'center',
    alignItems: 'center',
  },
  successText: {
    fontSize: PixelPerfect(18),
    fontFamily: Fonts.Bold,
    color: Colors.black,
    marginTop: PixelPerfect(30),
  },
  youCanText: {
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginTop: 5,
    textAlign: 'center',
    // marginBottom: 30,
  },
});
