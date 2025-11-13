import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  Keyboard,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {SvgXml} from 'react-native-svg';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import CartItem from '../../components/cart/CartItem';
import LogoCenterWithSearchBar from '../../components/headers/LogoCenterWithSearchBar';
import DiscountInput from '../../components/inputs/DiscountInput';
import MainInput from '../../components/inputs/MainInput';
import Loader from '../../components/other/Loader';
import SectionTitle from '../../components/other/SectionTitle';
import Accordian from '../../components/touchables/Accordian';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import SuggestedProducts from '../../components/views/SuggestedProducts';
import {extractSVG} from '../../constants/helpers';
import {
  ChangeCartQuanitity,
  addCoupon,
  addRewardPoints,
  addVoucher,
  deleteFromCart,
  getCart,
} from '../../store/actions/CheckoutActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
} from '../../styles/stylesConstants';
import RenderTotals from './RenderTotals';
const CartScreen = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [voucher, setVoucher] = useState('');
  const [coupon, setCoupon] = useState('');
  const [reward, setReward] = useState('');
  const [comment, setComment] = useState('');
  const {cartData, loader} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const {isSignedIn} = useSelector((state: RootState) => state.authReducer);

  useEffect(() => {
    dispatch(getCart());
  }, []);

  const [refreshing, setRefreshing] = useState(false);

  const wait = (timeout: number) => {
    return new Promise(resolve => setTimeout(resolve, timeout));
  };

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    dispatch(getCart());
    wait(2000).then(() => setRefreshing(false));
  }, []);

  function onQuanitiyChangePress(id: number, quantity: any, op: string) {
    let newQuantity = 0;
    if (op === '+') {
      newQuantity = parseInt(quantity) + 1;
    } else {
      newQuantity = parseInt(quantity) - 1;
    }
    if (newQuantity === 0) {
      showMessage({
        message: t('lessProdsNum'),
        type: 'danger',
      });
      return;
    }
    dispatch(ChangeCartQuanitity(id, newQuantity));
    dispatch(getCart());
  }

  let inStockArray = [];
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
  console.log('cartData', cartData);

  const RenderFreeShipping = () => {
    // if (!cartData?.remained_value) {
    //   return;
    // }
    const remained_value = extractSVG(cartData?.remained_value);
    return (
      <View
        style={{
          paddingHorizontal: PixelPerfect(16),
          marginVertical: PixelPerfect(20),
          backgroundColor: '#f2f2f2',
          marginHorizontal: PixelPerfect(16),
          paddingTop: PixelPerfect(10),
          borderRadius: PixelPerfect(10),
          paddingBottom: PixelPerfect(20),
        }}>
        {cartData?.has_free_shipping ? (
          <Text
            style={{
              color: Colors.mainColor,
              fontFamily: Fonts.SemiBold,
              fontSize: PixelPerfect(14),
              marginBottom: PixelPerfect(5),
              textAlign: 'center',
            }}>
            {t('You are eligible for free shipping')}
          </Text>
        ) : (
          <View style={{flexDirection: 'row'}}>
            <Text
              style={{
                color: Colors.mainColor,
                fontFamily: Fonts.SemiBold,
                fontSize: PixelPerfect(13),
                marginBottom: PixelPerfect(5),
                textAlign: 'left',
              }}>
              {t('Want Free Shipping? Add')}{' '}
            </Text>
            <View
              style={{
                flexDirection: 'row',
                gap: PixelPerfect(5),
                marginEnd: PixelPerfect(5),
              }}>
              <Text
                style={{
                  color: Colors.mainColor,
                  fontFamily: Fonts.SemiBold,
                  fontSize: PixelPerfect(13),
                  marginBottom: PixelPerfect(5),
                  textAlign: 'left',
                }}>
                {remained_value.text}
              </Text>
              {remained_value.svg && (
                <SvgXml xml={remained_value.svg} width={20} height={20} />
              )}
            </View>
            <Text
              style={{
                color: Colors.mainColor,
                fontFamily: Fonts.SemiBold,
                fontSize: PixelPerfect(13),
                marginBottom: PixelPerfect(5),
                textAlign: 'left',
              }}>
              {t('more2')}
            </Text>
          </View>
        )}
        {/* <Text
          style={{
            color: Colors.mainColor,
            fontFamily: Fonts.SemiBold,
            fontSize: PixelPerfect(14),
            marginBottom: PixelPerfect(5),
            textAlign: 'left',
          }}>
          {cartData?.has_free_shipping
            ? t('You are eligible for free shipping')
            : t('Want Free Shipping? Add {{remained_value}} more', {
                remained_value: (
                  <View
                    style={{
                      flexDirection: 'row',
                      gap: PixelPerfect(5),
                    }}>
                    <Text style={styles.subTitle}>{remained_value.text}</Text>
                    {remained_value.svg && (
                      <SvgXml xml={remained_value.svg} width={20} height={20} />
                    )}
                  </View>
                ),
              })}
        </Text> */}

        <View
          style={{
            height: PixelPerfect(8),
            borderRadius: PixelPerfect(10),
            overflow: 'hidden',
            backgroundColor: '#f2f2f2',
          }}>
          <View
            style={{
              backgroundColor:
                cartData?.remained_percentage < 100
                  ? cartData?.remained_percentage < 50
                    ? '#aa001c'
                    : '#eeb900'
                  : '#8dc63f',
              height: PixelPerfect(8),
              width: cartData?.remained_percentage + '%',
            }}
          />
        </View>
      </View>
    );
  };
  return (
    <SafeView>
      <LogoCenterWithSearchBar noSearchBar />
      {!cartData ? (
        <Loader />
      ) : (
        <ScrollView
          contentContainerStyle={{paddingBottom: PixelPerfect(150)}}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.mainColor]}
            />
          }
          keyboardShouldPersistTaps="handled">
          {cartData.hasOwnProperty('products') &&
          cartData.products?.length > 0 ? (
            <>
              <RenderFreeShipping />
              <ScrollView
                contentContainerStyle={{
                  paddingHorizontal: 16,
                  paddingBottom: 10,
                }}
                keyboardShouldPersistTaps="handled">
                {cartData?.products?.map((item: any, index: number) => {
                  inStockArray.push(item.stock);

                  return (
                    <CartItem
                      wishlist={item.wishlist}
                      hasDeleteButton
                      selectedItem={item}
                      inStock={item?.stock}
                      quantity={item.quantity}
                      showHeartButton={false}
                      onIncreasePress={() => {
                        onQuanitiyChangePress(item.cart_id, item.quantity, '+');
                      }}
                      onReducePress={() =>
                        onQuanitiyChangePress(item.cart_id, item.quantity, '-')
                      }
                      key={index}
                      style={{
                        marginTop: 20,
                      }}
                      imageURL={item.thumb}
                      title={item.name}
                      price={item.price}
                      onDeletePress={() => {
                        dispatch(deleteFromCart(item.cart_id));
                      }}
                    />
                  );
                })}
              </ScrollView>

              {cartData?.content_bottom?.modules?.map((e: any) =>
                praseModule(e),
              )}
              <View
                style={{
                  paddingHorizontal: PixelPerfect(16),
                  marginVertical: PixelPerfect(20),
                }}>
                <Text
                  style={{
                    fontFamily: Fonts.Bold,
                    fontSize: PixelPerfect(16),
                    textAlign: 'left',
                  }}>
                  {t('Options available in shopping cart')}
                </Text>
                <Text
                  style={{
                    fontFamily: Fonts.Light,
                    fontSize: PixelPerfect(14),
                    textAlign: 'left',
                  }}>
                  {t(
                    'Please select if you have a discount coupon code, discount coupon code or reward points.',
                  )}
                </Text>
              </View>
              {cartData?.modules.hasOwnProperty('voucher') && (
                <Accordian title={cartData?.modules?.voucher?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.voucher?.entry_voucher}
                  </Text>
                  <DiscountInput
                    value={voucher}
                    onChangeText={(text: string) => setVoucher(text)}
                    onPress={() => {
                      Keyboard.dismiss();
                      dispatch(addVoucher(voucher));
                    }}
                  />
                </Accordian>
              )}
              {cartData?.modules.hasOwnProperty('coupon') && (
                <Accordian title={cartData?.modules?.coupon?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.coupon?.entry_coupon}
                  </Text>
                  <DiscountInput
                    value={coupon}
                    onChangeText={(text: string) => setCoupon(text)}
                    onPress={() => {
                      dispatch(addCoupon(coupon));
                    }}
                  />
                </Accordian>
              )}

              {cartData?.modules.hasOwnProperty('reward') && (
                <Accordian title={cartData?.modules?.reward?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.reward?.entry_reward}
                  </Text>
                  <DiscountInput
                    value={reward}
                    onChangeText={(text: string) => setReward(text)}
                    onPress={() => {
                      dispatch(addRewardPoints(reward));
                    }}
                  />
                </Accordian>
              )}
              <View style={{marginHorizontal: PixelPerfect(16)}}>
                <Text style={styles.sharedTitle}>
                  {t('Dedication text (optional)')}
                </Text>
                <MainInput
                  value={comment}
                  placeholder={t('Maximum 40 characters')}
                  style={[styles.sharedInput, styles.largeInput]}
                  onChangeText={(text: string) => {
                    const limitedText = text.slice(0, 40);
                    setComment(limitedText);
                  }}
                  multiline={true}
                  underlineColorAndroid="transparent"
                />
              </View>
              <View style={{paddingHorizontal: 16, marginTop: 21}}>
                <RenderTotals />
              </View>
            </>
          ) : cartData.hasOwnProperty('vouchers') &&
            cartData.vouchers?.length > 0 ? (
            <>
              {cartData?.content_bottom?.modules?.map((e: any) =>
                praseModule(e),
              )}
              <View
                style={{
                  paddingHorizontal: PixelPerfect(16),
                  marginVertical: PixelPerfect(20),
                }}>
                <Text
                  style={{fontFamily: Fonts.Bold, fontSize: PixelPerfect(16)}}>
                  {t('Options available in shopping cart')}
                </Text>
                <Text
                  style={{
                    fontFamily: Fonts.Light,
                    fontSize: PixelPerfect(14),
                  }}>
                  {t(
                    'Please select if you have a discount coupon code, discount coupon code or reward points.',
                  )}
                </Text>
              </View>
              {cartData?.modules.hasOwnProperty('voucher') && (
                <Accordian title={cartData?.modules?.voucher?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.voucher?.entry_voucher}
                  </Text>
                  <DiscountInput
                    value={voucher}
                    onChangeText={(text: string) => setVoucher(text)}
                    onPress={() => {
                      Keyboard.dismiss();
                      dispatch(addVoucher(voucher));
                    }}
                  />
                </Accordian>
              )}
              {cartData?.modules.hasOwnProperty('coupon') && (
                <Accordian title={cartData?.modules?.coupon?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.coupon?.entry_coupon}
                  </Text>
                  <DiscountInput
                    value={coupon}
                    onChangeText={(text: string) => setCoupon(text)}
                    onPress={() => {
                      dispatch(addCoupon(coupon));
                    }}
                  />
                </Accordian>
              )}

              {cartData?.modules.hasOwnProperty('reward') && (
                <Accordian title={cartData?.modules?.reward?.heading_title}>
                  <Text
                    style={{
                      color: Colors.mainColor,
                      fontSize: 14,
                      fontFamily: Fonts.Medium,
                      marginStart: PixelPerfect(26),
                    }}>
                    {cartData?.modules?.reward?.entry_reward}
                  </Text>
                  <DiscountInput
                    value={reward}
                    onChangeText={(text: string) => setReward(text)}
                    onPress={() => {
                      dispatch(addRewardPoints(reward));
                    }}
                  />
                </Accordian>
              )}
              <View style={{marginHorizontal: PixelPerfect(16)}}>
                <Text style={styles.sharedTitle}>
                  {t('Dedication text (optional)')}
                </Text>
                <MainInput
                  value={comment}
                  placeholder={t('Maximum 40 characters')}
                  style={[styles.sharedInput, styles.largeInput]}
                  onChangeText={(text: string) => {
                    const limitedText = text.slice(0, 40);
                    setComment(limitedText);
                  }}
                  multiline={true}
                  underlineColorAndroid="transparent"
                />
              </View>
              <View style={{paddingHorizontal: 16, marginTop: 21}}>
                <RenderTotals />
              </View>
            </>
          ) : (
            <View style={styles.emptyTextCon}>
              <Text style={[styles.price, {fontSize: PixelPerfect(16)}]}>
                {t('cartIsEmpty')}
              </Text>
            </View>
          )}
        </ScrollView>
      )}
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
          bottom: PixelPerfect(70),
          left: PixelPerfect(20),
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1,
        }}>
        <Whatsapp
          fill="#fff"
          height={PixelPerfect(25)}
          width={PixelPerfect(25)}
        />
      </Pressable>
      {((cartData.hasOwnProperty('vouchers') &&
        cartData.vouchers?.length > 0) ||
        (cartData.hasOwnProperty('products') &&
          cartData.products?.length > 0)) && (
        <View style={styles.bottomView}>
          <ColoredButton
            style={styles.button}
            title={t('CHECKOUT')}
            onPress={() => {
              if (!inStockArray.includes(false)) {
                if (isSignedIn) {
                  navigation.navigate('CheckoutScreen');
                } else {
                  navigation.navigate('LoginScreen');
                }
              } else {
                showMessage({
                  type: 'danger',
                  message: t('plzReduceQty'),
                });
              }
            }}
          />
        </View>
      )}
    </SafeView>
  );
};

export default CartScreen;

const styles = StyleSheet.create({
  priceCon: {
    paddingHorizontal: 16,
  },
  title: {
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.Medium,
    color: Colors.black,
    flex: 1,
    ...SharedStyles.textAlign,
  },
  price: {
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.Medium,
    color: Colors.black,
  },
  sharedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  button: {
    // marginVertical: PixelPerfect(28),
    height: PixelPerfect(40),
  },
  emptyTextCon: {
    flex: 1,
    height: phoneHeight / 1.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadText: {
    color: Colors.mainColor,
  },
  sectionTitle: {
    marginTop: PixelPerfect(20),
    paddingHorizontal: PixelPerfect(16),
  },
  sharedTitle: {
    color: Colors.black,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    textAlign: 'left',
    marginTop: PixelPerfect(20),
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
    backgroundColor: '#F2F2F2',
    borderWidth: 0,
  },
  bottomView: {
    width: '100%',
    position: 'absolute',
    bottom: 0,
    paddingVertical: 10,
    paddingHorizontal: 16,
    flexDirection: 'row',
    backgroundColor: Colors.mainBack,
    ...SharedStyles.shadow,
    // paddingBottom: Platform.OS === 'ios' ? PixelPerfect(50) : 10,
  },
});
