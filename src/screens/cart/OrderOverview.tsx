import {useNavigation, useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import React from 'react';
import {
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import OrderItem from '../../components/cart/OrderItem';
import OrderStatus from '../../components/cart/OrderStatus';
import MainHeader from '../../components/headers/MainHeader';
import Loader from '../../components/other/Loader';
import Seprator from '../../components/other/Seprator';
import TitleText from '../../components/texts/TitleText';
import SafeView from '../../components/views/SafeView';
import {htmlEntities} from '../../constants/helpers';
import {reOrderProduct} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import RenderTotals from './RenderTotals';

const OrderOverview = () => {
  const {params}: any = useRoute();
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const {loader, singleOrder} = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const paymentAddress = singleOrder
    ? singleOrder?.payment_address?.split('<br />').join('\n')
    : '';

  const shipingAddress = singleOrder
    ? singleOrder?.shipping_address?.split('<br />').join('\n')
    : '';

  return (
    <>
      <SafeView>
        {(!singleOrder && loader) ||
        singleOrder.products == undefined ||
        singleOrder == {} ? (
          <Loader />
        ) : (
          <ScrollView>
            <MainHeader
              title={`${t('orderDetailsNum')}${singleOrder?.order_id}`}
            />
            <View style={styles.centred}>
              <OrderStatus
                order_status_id={singleOrder?.order_status_id}
                style={{marginVertical: 30}}
              />

              <View
                style={{
                  flexDirection: 'row',
                }}>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('orderNumber')}
                    subTitle={singleOrder?.order_id}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('orderDate')}
                    subTitle={singleOrder?.date_added}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
              </View>

              <View style={styles.sharedRowMargin}>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('ShippingMethod')}
                    subTitle={singleOrder?.shipping_method}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('PaymentMethod')}
                    subTitle={singleOrder?.payment_method}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
              </View>

              <View style={styles.sharedRowMargin}>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('payAddress')}
                    subTitle={paymentAddress}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
                <View style={{flex: 1}}>
                  <TitleText
                    title={t('shippingAddress')}
                    subTitle={shipingAddress}
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
              </View>
              <View style={styles.sharedRowMargin}>
                {singleOrder?.deliverystatus == '1' && (
                  <View style={{flex: 1}}>
                    <TitleText
                      title={singleOrder?.text_deliverydatetime}
                      subTitle={singleOrder?.deliverydate}
                      style={{flex: 0}}
                      styleSubTitle={styles.subTitles}
                    />
                  </View>
                )}

                <View style={{flex: 1}}>
                  <TitleText
                    title={t('Show sender identity')}
                    subTitle={
                      singleOrder?.sender?.length > 0 ? t('yes') : t('no')
                    }
                    style={{flex: 0}}
                    styleSubTitle={styles.subTitles}
                  />
                </View>
              </View>
              {singleOrder?.comment != '' && (
                <View style={styles.sharedRowMargin}>
                  <View style={{flex: 1}}>
                    <TitleText
                      title={t('Dedication text')}
                      subTitle={singleOrder?.comment}
                      style={{flex: 0}}
                      styleSubTitle={styles.subTitles}
                    />
                  </View>
                </View>
              )}

              <Seprator style={{marginTop: 30, marginBottom: 10}} />

              <ScrollView>
                {singleOrder?.products?.map((item: any, index: number) => (
                  <View>
                    <OrderItem
                      key={index}
                      style={{marginTop: 10}}
                      imageURL={item.pro_image}
                      price={item.price}
                      title={item.name}
                      hasQty
                      quantity={item.quantity}
                      canReturn
                      onRetrunPress={() =>
                        navigation.navigate('ReturnProduct', {
                          orderID: singleOrder.order_id,
                          orderProductId: item.order_product_id,
                        })
                      }
                      onAddToCartPress={() =>
                        dispatch(
                          reOrderProduct(
                            singleOrder?.order_id,
                            item?.order_product_id,
                            () => {
                              navigation.navigate('CartScreen');
                            },
                          ),
                        )
                      }
                    />
                  </View>
                ))}
              </ScrollView>
            </View>

            <View style={styles.priceCon}>
              <RenderTotals isOrderTotal={singleOrder?.totals} />

              {/* <View style={styles.sharedRow}>
                <Text style={styles.priceTitle}>{t('total')}</Text>
                <Text style={styles.price}>{singleOrder?.totals[0]?.text}</Text>
              </View>
              <View style={styles.sharedRow}>
                <Text style={styles.priceTitle}>{t('shippingCost')}</Text>
                <Text style={styles.price}>{singleOrder?.totals[1]?.text}</Text>
              </View>
              <View style={styles.sharedRow}>
                <Text style={styles.priceTitle}>{t('VAT(15%)')}</Text>
                <Text style={styles.price}>{singleOrder?.totals[2]?.text}</Text>
              </View>
              <Seprator style={{marginVertical: 15}} />
              <View style={styles.sharedRow}>
                <Text style={[styles.priceTitle, {fontFamily: Fonts.SemiBold}]}>
                  {t('finalTotal')}
                </Text>
                <Text style={styles.price}>{singleOrder?.totals[3]?.text}</Text>
              </View> */}
            </View>

            {singleOrder?.histories?.length > 0 && (
              <View style={{}}>
                <View
                  style={{
                    backgroundColor: '#FBFBFB',
                    paddingVertical: PixelPerfect(30),
                    paddingHorizontal: PixelPerfect(16),
                  }}>
                  <Text
                    style={{
                      fontFamily: Fonts.SemiBold,
                      color: '#B8B8B8',
                      fontSize: PixelPerfect(14),
                      marginBottom: PixelPerfect(10),
                    }}>
                    {t('Order History')}
                  </Text>
                </View>
                <View style={{backgroundColor: '#FBFBFB'}}>
                  {singleOrder?.histories.map((item: any, index: number) => (
                    <View
                      style={{
                        backgroundColor: Colors.mainBack,
                        paddingHorizontal: 16,
                        paddingTop: 15,
                        paddingBottom: 20,
                        marginBottom: PixelPerfect(20),
                      }}>
                      <View style={{flexDirection: 'row'}}>
                        <TitleText
                          title={t('Order Status')}
                          subTitle={htmlEntities(item.status)}
                        />
                        <TitleText
                          title={t('addedDate')}
                          subTitle={htmlEntities(item.date_added)}
                        />
                      </View>
                      <TitleText
                        style={{marginTop: 11}}
                        title={t('Comments')}
                        subTitle={htmlEntities(item.comment || '--')}
                      />
                    </View>
                  ))}
                </View>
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
      {/* <View style={styles.buttonCon}>
        <ColoredButton
          title={t('buyAgain')}
          style={{width: '45%'}}
          onPress={() => navigation.navigate('HomeScreen')}
        />
        <ColoredButton
          onPress={() => navigation.navigate('ReturnProduct')}
          title={t('returnOrder')}
          style={styles.returnButton}
          isLinear={false}
          styleTitle={{color: '#828282'}}
        />
      </View> */}
    </>
  );
};

export default OrderOverview;

const styles = StyleSheet.create({
  centred: {
    paddingHorizontal: 16,
  },
  subTitles: {
    paddingLeft: Platform.OS === 'android' ? 16 : 0,
    paddingRight: Platform.OS === 'ios' ? 16 : 0,
  },
  priceCon: {
    paddingHorizontal: 16,
    marginTop: 30,
  },
  sharedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 2,
  },
  priceTitle: {
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    flex: 1,
    ...SharedStyles.textAlign,
  },
  price: {
    fontSize: PixelPerfect(32),
    fontFamily: Fonts.Regular,
    color: '#B5811C',
  },
  buttonCon: {
    backgroundColor: Colors.mainBack,
    ...SharedStyles.centred,
    ...SharedStyles.shadow,
    paddingTop: 9,
    paddingBottom: Platform.OS === 'ios' ? 24 : 9,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
  },
  returnButton: {
    width: '45%',
    backgroundColor: Colors.lightGray,
  },
  sharedRowMargin: {
    flexDirection: 'row',
    marginTop: 10,
  },
});
