import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useState} from 'react';
import {Platform, ScrollView, StyleSheet, Text, View} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import WebView from 'react-native-webview';
import {useDispatch, useSelector} from 'react-redux';
import CartItem from '../../../components/cart/CartItem';
import LogoHeader from '../../../components/headers/LogoHeader';
import Loader from '../../../components/other/Loader';
import SectionTitle from '../../../components/other/SectionTitle';
import ColoredButton from '../../../components/touchables/ColoredButton';
import PopUp from '../../../components/views/PopUp';
import SafeView from '../../../components/views/SafeView';
import SuggestedProducts from '../../../components/views/SuggestedProducts';
import {submitCheckout} from '../../../store/actions/CheckoutActions';
import {RootState} from '../../../store/store';
import {SharedStyles} from '../../../styles/sharedStyles';
import {
  Colors,
  Fonts,
  phoneHeight,
  PixelPerfect,
} from '../../../styles/stylesConstants';
import RenderTotals from '../RenderTotals';

const CheckoutScreen_old = ({}) => {
  let inStockArray: [] = [];

  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const {checkoutData, cartData} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );

  const [state, setState] = useState({
    webView: false,
    completeUrl: '',
    webviewLoader: false,
    loader: false,
  });

  let callBackWithUrl = (url: string) => {
    setState(old => ({...old, webView: true, completeUrl: url}));
  };

  const {paymentSetted, shippingSetted} = useSelector(
    (state: RootState) => state.checkoutReducer,
  );

  const handleCkeckoutPress = () => {
    if (paymentSetted && shippingSetted) {
      setState(old => ({...old, loader: true}));
      // if (true) {
      dispatch(
        submitCheckout(
          callBackWithUrl,
          success => {
            if (success) {
              setState(old => ({...old, loader: false}));
              navigation.navigate('OrderSuccess');
            }
          },

          () => {
            console.log('AGAIN');
            setState(old => ({...old, loader: false}));
            navigation.goBack();
            // if (isSignedIn) {
            //   navigation.goBack();
            // } else {
            //   dispatch(
            //     validateGuest(
            //       params,
            //       success => {
            //         console.log('Validated');

            //         dispatch(initGuestCheckout());
            //         dispatch(getShipingMethods());
            //         dispatch(getPaymentsMethods());

            //         dispatch(SetShippingtMethod(shipping_method));
            //         dispatch(SetPaymentMethod(payment_method));
            //         console.log('Validated done');

            //         dispatch(
            //           submitCheckout(
            //             'any comment',
            //             callBackWithUrl,
            //             success => {
            //               if (success) {
            //                 setState(old => ({...old, loader: false}));
            //                 navigation.navigate('OrderSuccess');
            //               }
            //             },
            //             () => console.log('AGAIN'),
            //           ),
            //         );
            //       },
            //       error => {
            //         setState(old => ({...old, loader: false}));
            //         console.log('Errror = ', error);
            //       },
            //     ),
            //   );
            // }
          },
        ),
      );
    } else if (inStockArray.includes(false)) {
      showMessage({
        type: 'danger',
        message: t('plzReduceQty'),
      });
    }
  };

  const _onNavigationStateChange = webViewState => {
    const faildLink =
      'https://www.tumerfashion.com/shop/index.php?route=checkout/checkout';

    if (webViewState.url.indexOf('checkout/success') > -1) {
      setState(old => ({...old, webView: false}));
      navigation.navigate('OrderSuccess');
    }

    if (webViewState.url == faildLink) {
      navigation.navigate('FaildScreen');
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
  console.log('loader', state.loader);

  return (
    <>
      <SafeView>
        <LogoHeader noShare style={{paddingHorizontal: 16}} />
        <ScrollView contentContainerStyle={{paddingBottom: phoneHeight / 10}}>
          {checkoutData?.content_top?.modules?.map((e: any) => praseModule(e))}
          <View style={styles.centerView}>
            <Text style={styles.title}>{t('checkout')}</Text>

            {cartData.hasOwnProperty('products') && (
              <>
                <ScrollView
                  contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingBottom: 10,
                  }}>
                  {cartData?.products?.map((item: any, index: number) => {
                    inStockArray?.push(item.stock);

                    return (
                      <CartItem
                        showHeartButton={false}
                        wishlist={item.wishlist}
                        showQty
                        inStock={item?.stock}
                        canQtyChange={false}
                        quantity={item.quantity}
                        key={index}
                        style={{
                          marginTop: 20,
                        }}
                        imageURL={item.thumb}
                        label={item.name}
                        price={item.price}
                      />
                    );
                  })}
                </ScrollView>
              </>
            )}

            <RenderTotals />
          </View>
        </ScrollView>
      </SafeView>

      <PopUp
        visible={state.webView}
        onRequestClose={() =>
          setState(old => ({...old, webView: false, loader: false}))
        }>
        {state.webviewLoader && (
          <Loader style={{flex: 1, marginTop: phoneHeight / 4}} />
        )}

        <WebView
          source={{uri: state.completeUrl}}
          onNavigationStateChange={state => _onNavigationStateChange(state)}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          enableApplePay={true}
          webviewDebuggingEnabled={true}
          onLoadEnd={() => {
            console.log('WebView onLoadEnd');
            setState(s => ({...s, webviewLoader: false}));
          }}
          onLoad={() => setState(s => ({...s, webviewLoader: true}))}
          onLoadStart={() => setState(s => ({...s, webviewLoader: true}))}
        />
      </PopUp>

      <View style={styles.buttonCon}>
        <View style={{flex: 1}}>
          <ColoredButton
            title={t('back')}
            style={{backgroundColor: '#E45959'}}
            styleTitle={{color: '#fff'}}
            onPress={() => navigation.goBack()}
          />
        </View>
        <View style={{flex: 1}}>
          <ColoredButton
            title={t('checkout')}
            onPress={handleCkeckoutPress}
            loading={state.loader}
            disable={state.loader}
          />
        </View>

        {/* <ColoredButton title={t('checkout')} onPress={handleCkeckoutPress} /> */}
      </View>
    </>
  );
};

export default CheckoutScreen_old;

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
    flexDirection: 'row',
    gap: PixelPerfect(10),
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
