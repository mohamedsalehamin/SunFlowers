import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  Alert,
  FlatList,
  I18nManager,
  KeyboardAvoidingView,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Share from 'react-native-share';

import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';
import {CartIcon, MinusIcon, PlusIcon, ShareIcon} from '../../assets/svg/icons';
import ProductCard from '../../components/cards/ProductCard';
import Loader from '../../components/other/Loader';
import Seprator from '../../components/other/Seprator';
import Slider from '../../components/other/Slider';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {
  RemoveHTMLFromString,
  extractSVG,
  useKeyboardVisible,
} from '../../constants/helpers';
import {addToCart, getCart} from '../../store/actions/CheckoutActions';

import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {SvgXml} from 'react-native-svg';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import HtmlContent from '../../components/views/HTMLcontent';
import {
  addToFavorites,
  emptyOptions,
  getProductReviews,
  getSingleProduct,
  removeFromFavorites,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
  phoneWidth,
} from '../../styles/stylesConstants';
import {ProductCustomize} from './option/ProductCustomize';

const ProductOverview = () => {
  // check if keyboard is open
  const isKeyboardOpen = useKeyboardVisible();
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const {singleProduct, loader, reviews, selecedOptions} = useSelector(
    (state: RootState) => state.productsReducer,
  );
  const {isSignedIn} = useSelector((state: RootState) => state.authReducer);

  const [cart, setCart] = useState({
    prodID: singleProduct?.product_id,
    quantity: 1,
    loader: true,
  });
  // useEffect(() => {
  //   // if (!loader) {
  //   console.log('loader');

  //   setCart(old => ({...old, loader: false}));
  //   // }
  // }, [singleProduct]);
  const reduceCount = () => {
    if (cart.quantity > 1) {
      setCart(old => ({...old, quantity: cart.quantity - 1}));
    }
  };

  const productURL = RemoveHTMLFromString(singleProduct?.share);
  const RenderPrice = () => {
    const specialPrice = singleProduct?.special
      ? extractSVG(singleProduct?.special)
      : null;
    const normalPrice = extractSVG(singleProduct?.price);
    return (
      <View style={[{alignItems: 'center', minHeight: PixelPerfect(49)}]}>
        {specialPrice ? (
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              gap: PixelPerfect(5),
            }}>
            <Text style={{fontSize: 20, fontFamily: Fonts.Bold}}>
              {specialPrice.text}
            </Text>
            {specialPrice.svg && (
              <SvgXml
                xml={specialPrice.svg}
                fill={Colors.mainColor}
                width={16}
                height={16}
              />
            )}
          </View>
        ) : null}

        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            gap: PixelPerfect(5),
          }}>
          <Text style={styles.price}>{normalPrice.text}</Text>
          {normalPrice.svg && (
            <SvgXml xml={normalPrice.svg} width={16} height={16} />
          )}
        </View>
      </View>
    );
  };

  const RenderTax = () => {
    if (singleProduct?.tax) {
      return (
        <Text style={styles.taxText}>
          {t('priceWithoutTax')} {singleProduct?.tax}
        </Text>
      );
    } else {
      return null;
    }
  };

  const [commentsNum, setCommentsNum] = useState(2);

  const [state, setState] = useState({selectedTab: 'description'});

  const handleFavorite = () => {
    if (isSignedIn) {
      if (!singleProduct?.wishlist) {
        dispatch(addToFavorites(singleProduct?.product_id));
        dispatch(getSingleProduct(singleProduct?.product_id, false));
      } else {
        dispatch(removeFromFavorites(singleProduct?.product_id));
        dispatch(getSingleProduct(singleProduct?.product_id, false));
      }
    } else {
      showMessage({type: 'danger', message: t('mustBeLoggedIn')});
    }
  };

  const bannerDataVerfy =
    singleProduct?.images != undefined && singleProduct?.popup != undefined
      ? [{popup: singleProduct?.popup}, ...singleProduct?.images]
      : [
          {
            popup:
              'https://www.sunflowersksa.com/shop/image/catalog/tumer-logo.png',
          },
        ];

  const arrString: any = [];
  // let selectedOptionsArr: any = [];
  // let newArrOfWholeObj: any = [];

  // const onAddToCartPress = () => {
  //   let selectedOptionsArr = [];
  //   let newArrOfWholeObj = [];
  //   let arrString = [];

  //   for (let i = 0; i < selecedOptions.length; i++) {
  //     const element = selecedOptions[i];

  //     selectedOptionsArr.push(element.product_option_id);

  //     const newAllObj = singleProduct.options.find(
  //       (obj: any) => obj.product_option_id === element.product_option_id,
  //     );
  //     console.log('newAllObj', newAllObj);

  //     if (newAllObj) {
  //       //   newArrOfWholeObj.push(newAllObj);
  //       // //   // The error is likely happening here
  //       // //   let wantedVal = newAllObj?.option_value?.find(
  //       // //     (obj: any) => obj.option_value_id === element.option_value_id,
  //       // //   );
  //       //   // if (wantedVal) {
  //       //     if (newAllObj.type === 'checkbox') {
  //       //       arrString.push(`&option[${newAllObj.option_id}][]=${wantedVal}`);
  //       //     } else {
  //       //       arrString.push(`&option[${newAllObj.option_id}]=${wantedVal}`);
  //       //     }
  //       //   // }
  //     }
  //   }

  //   if (cart.quantity <= singleProduct?.quantity) {
  //     dispatch(
  //       addToCart(singleProduct?.product_id, cart.quantity, selecedOptions),
  //     );
  //     dispatch(getCart());
  //   } else {
  //     showMessage({
  //       type: 'danger',
  //       message: `${t('noEnoughQty')}: ${singleProduct?.quantity}`,
  //     });
  //   }
  // };
  const onAddToCartPress = () => {
    if (cart.quantity <= singleProduct?.quantity) {
      dispatch(
        addToCart(singleProduct?.product_id, cart.quantity, selecedOptions),
      );
      dispatch(getCart());
    } else {
      showMessage({
        type: 'danger',
        message: `${t('noEnoughQty')}: ${singleProduct?.quantity}`,
      });
    }
  };
  const onShare = async () => {
    try {
      const result = await Share.share({
        message: singleProduct?.share_text + '\n' + productURL,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      Alert.alert(error.message);
      console.log(error);
    }
  };
  console.log('isKeyboardOpen', isKeyboardOpen);
  const insets = useSafeAreaInsets();

  return (
    <>
      <StatusBar backgroundColor={'#fff'} barStyle="dark-content" />

      <SafeView style={{flex: 1}}>
        <MainHeader
          styleTitle={{color: '#939393'}}
          arrowColor={'#C1C1C1'}
          style={{backgroundColor: '#fff'}}
          otherIcon={() => (
            <Pressable
              style={[styles.iconsCon, {alignItems: 'flex-end'}]}
              onPress={() => {
                onShare();
              }}>
              <ShareIcon />
            </Pressable>
          )}
        />
        <KeyboardAvoidingView
          style={{
            flex: 1,
            justifyContent: 'center',
            paddingBottom: isKeyboardOpen
              ? 0
              : Platform.OS === 'ios'
              ? PixelPerfect(50)
              : 10,
          }}
          behavior={Platform.OS === 'ios' ? 'height' : 'height'}>
          <View style={styles.paddingView}>
            {loader ? (
              <Loader
                style={{
                  marginTop: phoneHeight / 3,
                }}
              />
            ) : (
              <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{
                  flexGrow: 1,
                  paddingBottom: phoneHeight / 9,
                }}>
                <View>
                  <Slider
                    // addToCompare={() =>
                    //   dispatch(addToCompare(singleProduct?.product_id))
                    // }
                    wishList={singleProduct?.wishlist}
                    hasIconButtons
                    isRTL={I18nManager.isRTL ? true : false}
                    isURI
                    bannerData={bannerDataVerfy}
                    styleContainer={{paddingHorizontal: 15}}
                    dotStyle={styles.sliderDotsStyle}
                    imageStyle={styles.sliderImageStyle}
                    imageResizeMode="contain"
                    bannerContainerStyle={styles.sliderCon}
                    flatListStyle={{width: phoneWidth}}
                    activeDotColor={'#E87E1C'}
                    inActiveDotColor={Colors.lightGray}
                    selectedItem={singleProduct}
                  />

                  <View style={styles.detailsCon}>
                    <Text style={[styles.title, {fontSize: PixelPerfect(16)}]}>
                      {singleProduct?.name}{' '}
                    </Text>
                    <RenderPrice />
                    {/* <Text style={{color: '#000', fontFamily: Fonts.Regular}}>
                    {singleProduct?.text_reward} {singleProduct?.reward}
                  </Text>
                  <Text style={{color: '#000', fontFamily: Fonts.Regular}}>
                    {singleProduct?.text_points}: {singleProduct?.points}
                  </Text> */}
                    {/* <RenderTax /> */}
                  </View>
                  <Seprator
                    style={[
                      styles.seprator,
                      {
                        marginTop: PixelPerfect(10),
                        marginBottom: PixelPerfect(10),
                      },
                    ]}
                  />
                  {singleProduct?.sku && (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        paddingVertical: 2,
                      }}>
                      <Text
                        style={{
                          fontSize: PixelPerfect(14),
                          fontFamily: Fonts.Regular,
                          minWidth: PixelPerfect(100),
                          color: Colors.mainColor,
                        }}>
                        {t('Product ID')}
                      </Text>
                      <Text
                        style={{
                          fontSize: PixelPerfect(14),
                          fontFamily: Fonts.Regular,
                          color: Colors.mainColor,
                        }}>
                        {singleProduct?.sku}
                      </Text>
                    </View>
                  )}
                  {singleProduct?.manufacturer &&
                    singleProduct?.manufacturer != '' && (
                      <>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            paddingVertical: 2,
                          }}>
                          <Text
                            style={{
                              fontSize: PixelPerfect(14),
                              fontFamily: Fonts.Regular,
                              minWidth: PixelPerfect(100),
                              color: Colors.mainColor,
                            }}>
                            {singleProduct?.text_brand}
                          </Text>
                          <Text
                            style={{
                              fontSize: PixelPerfect(14),
                              fontFamily: Fonts.Regular,
                              color: Colors.mainColor,
                            }}>
                            {singleProduct?.manufacturer}
                          </Text>
                        </View>
                        <Seprator
                          style={[
                            styles.seprator,
                            {marginTop: PixelPerfect(10)},
                          ]}
                        />
                      </>
                    )}

                  {singleProduct?.options?.length != 0 && (
                    <View>
                      <ProductCustomize />
                      <Seprator style={styles.seprator} />
                    </View>
                  )}

                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginBottom: PixelPerfect(10),
                    }}>
                    <Pressable
                      onPress={() => {
                        setState(old => ({...old, selectedTab: 'description'}));
                      }}
                      style={{
                        flex: 1,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}>
                      <Text
                        style={[
                          styles.title,
                          {
                            fontSize: PixelPerfect(16),
                            borderBottomColor: '#E2E2E2',
                            borderBottomWidth: 2,
                            width: '100%',
                            textAlign: 'center',
                            fontFamily: Fonts.Regular,
                            paddingVertical: PixelPerfect(18),
                          },
                          state.selectedTab == 'description' && {
                            borderBottomColor: Colors.mainColor,
                          },
                        ]}>
                        {t('description')}
                      </Text>
                    </Pressable>
                    {singleProduct?.tips && (
                      <Pressable
                        onPress={() => {
                          setState(old => ({...old, selectedTab: 'tips'}));
                        }}
                        style={{
                          flex: 1,

                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text
                          style={[
                            styles.title,
                            {
                              fontSize: PixelPerfect(16),
                              borderBottomColor: '#E2E2E2',
                              borderBottomWidth: 2,
                              width: '100%',
                              textAlign: 'center',
                              fontFamily: Fonts.Regular,
                              paddingVertical: PixelPerfect(18),
                            },
                            state.selectedTab == 'tips' && {
                              borderBottomColor: Colors.mainColor,
                            },
                          ]}>
                          {singleProduct?.tab_tips}
                        </Text>
                      </Pressable>
                    )}

                    {singleProduct?.attribute_groups &&
                      singleProduct?.attribute_groups.length > 0 && (
                        <Pressable
                          onPress={() => {
                            setState(old => ({
                              ...old,
                              selectedTab: 'specification',
                            }));
                          }}
                          style={{
                            flex: 1,
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <Text
                            style={[
                              styles.title,
                              {
                                fontSize: PixelPerfect(16),
                                borderBottomColor: '#E2E2E2',
                                borderBottomWidth: 2,
                                width: '100%',
                                textAlign: 'center',
                                fontFamily: Fonts.Regular,
                                paddingVertical: PixelPerfect(18),
                              },
                              state.selectedTab == 'specification' && {
                                borderBottomColor: Colors.mainColor,
                              },
                            ]}>
                            المواصفات
                          </Text>
                        </Pressable>
                      )}
                  </View>
                  {state.selectedTab == 'description' && (
                    <View>
                      <HtmlContent content={singleProduct?.description} />
                      {/* <Text style={styles.description}>
                      {singleProduct?.description?.split(regex).join(' ')}
                    </Text> */}
                    </View>
                  )}
                  {state.selectedTab == 'tips' && (
                    <View>
                      <HtmlContent content={singleProduct?.tips} />
                    </View>
                  )}

                  {/* <Seprator style={styles.seprator} />
                <Text
                  style={[
                    styles.title,
                    {fontSize: PixelPerfect(16), fontFamily: Fonts.Bold},
                  ]}>
                  {t('Reviews')}
                </Text>

                {reviews
                  .slice(0, commentsNum)
                  .map((item: any, index: number) => (
                    <UserComment
                      key={index}
                      userName={item.author}
                      comment={item.text}
                      userImage="https://pbs.twimg.com/profile_images/1349415837866876930/IjkCwd52_400x400.jpg"
                    />
                  ))}

                {reviews.length == 0 ? (
                  <Text
                    style={[
                      styles.seeMoreComments,
                      {
                        textDecorationLine: 'none',
                        color: Colors.darkGray,
                      },
                    ]}>
                    {t('noReviews')}
                  </Text>
                ) : reviews.length == 1 ? (
                  <View style={styles.sharedSpace} />
                ) : commentsNum >= reviews.length ? (
                  <View style={styles.sharedSpace} />
                ) : (
                  <Text
                    style={styles.seeMoreComments}
                    onPress={() => setCommentsNum(commentsNum + 2)}>
                    {t('moreComments')}
                  </Text>
                )}

                {isSignedIn && (
                  <>
                    <Text
                      style={[
                        styles.title,
                        {fontSize: PixelPerfect(16), fontFamily: Fonts.Bold},
                      ]}>
                      {t('AddReview')}
                    </Text>
                    <ProductRatings productID={singleProduct?.product_id} />
                  </>
                )} */}
                  {singleProduct?.products &&
                    singleProduct?.products.length > 0 && (
                      <>
                        <Seprator style={styles.seprator} />
                        <Text style={styles.otherProdsText}>
                          {t('Add Products')}
                        </Text>
                        <Text style={styles.otherProdsTextSub}>
                          {t('Add with the package as well')}
                        </Text>

                        <FlatList
                          showsHorizontalScrollIndicator={false}
                          contentContainerStyle={styles.flatListContent}
                          horizontal
                          data={singleProduct?.products}
                          keyExtractor={item => item.product_id}
                          ListEmptyComponent={
                            <Text style={styles.emptyText}>
                              {t('notFound')}
                            </Text>
                          }
                          renderItem={({item}) => (
                            <ProductCard
                              styleImage={{resizeMode: 'contain'}}
                              special={item.special}
                              selectedItem={item.product_id}
                              wishlist={item.wishlist}
                              navItem={item}
                              otherFunction={() =>
                                handleSwitch(item.product_id, item.wishlist)
                              }
                              onPress={() => {
                                dispatch(
                                  getSingleProduct(item.product_id, true),
                                );
                                dispatch(emptyOptions());
                                dispatch(getProductReviews(item.product_id));
                                navigation.navigate('ProductOverview', item);
                              }}
                              title={item.name}
                              imageURL={item.thumb}
                              price={item.price}
                              style={styles.sharedProdStyle}
                            />
                          )}
                        />
                      </>
                    )}
                </View>
              </ScrollView>
            )}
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
              position: isKeyboardOpen ? 'relative' : 'absolute',
              bottom: isKeyboardOpen
                ? Platform.OS === 'ios'
                  ? -PixelPerfect(120)
                  : -PixelPerfect(80)
                : Platform.OS === 'ios'
                ? PixelPerfect(120)
                : PixelPerfect(80),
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

          <View
            style={[
              styles.bottomView,
              {
                position: isKeyboardOpen ? 'relative' : 'absolute',
                paddingBottom: isKeyboardOpen
                  ? 0
                  : Platform.OS === 'ios'
                  ? PixelPerfect(10)
                  : 10,
              },
            ]}>
            <View style={styles.numberCon}>
              <Pressable
                onPress={() =>
                  setCart(old => ({...old, quantity: cart.quantity + 1}))
                }
                style={styles.iconCon}>
                <PlusIcon />
              </Pressable>
              <View style={{flex: 1, alignItems: 'center'}}>
                <Text style={styles.number}>{cart.quantity}</Text>
              </View>
              <Pressable onPress={reduceCount} style={styles.iconCon}>
                <MinusIcon height={PixelPerfect(8)} width={PixelPerfect(8)} />
              </Pressable>
            </View>
            <ColoredButton
              title={
                singleProduct?.quantity == 0
                  ? t('Out of Stock')
                  : t('add to cart')
              }
              style={[
                styles.button,
                {
                  opacity: singleProduct?.quantity == 0 ? 0.8 : 1,
                },
              ]}
              onPress={singleProduct?.quantity == 0 ? null : onAddToCartPress}
              hasIcon={
                singleProduct?.quantity == 0 ? null : (
                  <CartIcon color={Colors.secondColor} />
                )
              }
            />
          </View>
        </KeyboardAvoidingView>
      </SafeView>
    </>
  );
};

export default ProductOverview;

const styles = StyleSheet.create({
  bannerCon: {
    width: '100%',
    height: PixelPerfect(380),
    marginVertical: PixelPerfect(40),
    borderRadius: PixelPerfect(15),
  },
  banner: {
    width: '100%',
    borderRadius: PixelPerfect(15),
    height: '100%',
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
    paddingBottom: Platform.OS === 'ios' ? PixelPerfect(50) : 10,
  },
  numberCon: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 10,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E6E8EA',
    minWidth: PixelPerfect(70),
  },
  iconCon: {
    ...SharedStyles.centred,
    backgroundColor: Colors.lightGray,
    padding: 5,
    height: PixelPerfect(30),
    width: PixelPerfect(30),
    borderRadius: PixelPerfect(30),
  },
  number: {
    marginHorizontal: 5,
    alignSelf: 'center',
    color: Colors.medGray,
    fontSize: PixelPerfect(20),
  },
  button: {
    flex: 2,
    marginLeft: 10,
  },
  paddingView: {
    paddingHorizontal: PixelPerfect(16),
    paddingTop: PixelPerfect(20),
  },
  sliderCon: {
    width: '100%',
    borderRadius: 15,
  },
  sliderImageStyle: {
    width: '100%',
    borderRadius: 15,
  },
  sliderDotsStyle: {
    height: 3,
    borderRadius: 5,
    marginBottom: 5,
  },
  detailsCon: {
    alignItems: 'flex-start',
    marginTop: PixelPerfect(10),
  },
  title: {
    fontSize: PixelPerfect(18),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
    ...SharedStyles.textAlign,
  },
  price: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Bold,
    color: Colors.mainColor,
    marginVertical: PixelPerfect(15),
    marginBottom: PixelPerfect(10),
  },
  taxText: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Regular,
    color: Colors.medGray,
    marginTop: -8,
  },
  description: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    color: Colors.darkGray,

    ...SharedStyles.textAlign,
  },
  seprator: {
    marginTop: 22.5,
  },
  seeMoreComments: {
    alignSelf: 'center',
    color: Colors.mainColor,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Medium,
    marginTop: 13,
    marginBottom: 33,
    textDecorationLine: 'underline',
  },
  sharedInputs: {
    paddingHorizontal: 20,
    borderRadius: 15,
  },
  smallInput: {
    marginTop: 13,
    marginBottom: 7,
  },
  largeInput: {
    height: 100,
    marginBottom: 20,
    alignItems: 'flex-start',
  },
  otherProdsText: {
    color: Colors.black,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    textAlign: 'left',
  },
  otherProdsTextSub: {
    color: Colors.black,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    marginBottom: 5,
    textAlign: 'left',
  },
  flatListContent: {
    // paddingRight: I18nManager.isRTL ? 16 : 6,
    paddingVertical: 5,
    paddingHorizontal: 2,
    flexDirection: I18nManager.isRTL ? 'row' : 'row-reverse',
    paddingBottom: phoneHeight / 4,
  },
  roundCheck: {
    marginVertical: 5,
    marginHorizontal: 16,
  },
  emptyText: {
    fontSize: PixelPerfect(30),
    color: Colors.medGray,
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  sharedSpace: {
    marginTop: 13,
  },
  buttonsCon: {
    position: 'absolute',
    top: Platform.OS === 'android' ? PixelPerfect(20) : PixelPerfect(30),
    left: PixelPerfect(30),
    zIndex: 1,
  },
  heartButton: {
    ...SharedStyles.centred,
    ...SharedStyles.shadow,
    height: 28,
    width: 28,
    borderRadius: 14,
    marginTop: 5,
  },
  sharedProdStyle: {
    marginRight: PixelPerfect(10),
  },
});
