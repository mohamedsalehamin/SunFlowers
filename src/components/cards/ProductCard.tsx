import {useNavigation, useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import React, {FC, useState} from 'react';
import {
  Image,
  ImageStyle,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {SvgXml} from 'react-native-svg';
import {useDispatch, useSelector} from 'react-redux';
import {Heart} from 'reactnative-line-awsome';
import {CartIcon} from '../../assets/svg/icons';
import {extractSVG} from '../../constants/helpers';
import {addToCart} from '../../store/actions/CheckoutActions';
import {
  addToFavorites,
  emptyOptions,
  getProductReviews,
  getSingleProduct,
  removeFromFavorites,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface IProductCard {
  imageURL: string;
  title: string;
  price: number;
  style: StyleProp<ViewStyle>;
  styleImage?: StyleProp<ImageStyle>;
  styleImageCont: StyleProp<ViewStyle>;
  styleTitle: StyleProp<TextStyle>;
  stylePrice: StyleProp<TextStyle>;
  onPress: () => void;
  otherFunction: any;
  theItem: {};
  navItem: object;
  selectedItem?: any;
  wishlist: boolean;
  special: boolean;
  addToCartText?: boolean;
}

const ProductCard: FC<IProductCard> = React.memo(
  ({
    imageURL,
    title,
    price,
    style,
    onPress,
    selectedItem,
    wishlist,
    otherFunction,
    styleImage,
    styleImageCont,
    styleTitle,
    stylePrice,
    stylePriceContainer,
    special,
    theItem,
    minimum,
    quantity,
    product_id,
    addToCartText = true,
    heartButtonStyle,
    quantity_pro,
  }) => {
    const dispatch = useDispatch();
    const {isSignedIn} = useSelector((state: RootState) => state.authReducer);
    const {name} = useRoute();
    const {push} = useNavigation();
    const [state, setstate] = useState({
      wishlist: wishlist,
    });
    const handleFavorite = () => {
      if (isSignedIn) {
        if (!state.wishlist) {
          dispatch(
            addToFavorites(
              selectedItem,
              name == 'HomeScreen' || name == 'SearchScreen' ? false : true,
            ),
          );
          setstate(old => ({...old, wishlist: true}));
        } else {
          dispatch(
            removeFromFavorites(
              selectedItem,
              name == 'HomeScreen' || name == 'SearchScreen' ? false : true,
            ),
          );
          setstate(old => ({...old, wishlist: false}));
        }
      } else {
        showMessage({type: 'danger', message: t('mustBeLoggedIn')});
      }
    };

    const RenderPrice = () => {
      const specialPrice = special ? extractSVG(special) : null;
      const normalPrice = extractSVG(price);
      return (
        <View
          style={[
            {
              alignItems: 'center',
              minHeight: PixelPerfect(49),
              justifyContent: 'center',
              width: '100%',
            },
            stylePriceContainer,
          ]}>
          {specialPrice ? (
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: PixelPerfect(5),
              }}>
              <Text
                style={{
                  fontSize: 20,
                  fontFamily: Fonts.Bold,
                  textAlign: 'center',
                }}>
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
            <Text
              style={{
                fontSize: 20,
                fontFamily: Fonts.Bold,
                color: special ? '#808080' : Colors.mainColor,
                textDecorationLine: special ? 'line-through' : 'none',
                textAlign: 'center',
              }}>
              {normalPrice.text}
            </Text>
            {normalPrice.svg && (
              <SvgXml
                xml={normalPrice.svg}
                fill={Colors.mainColor}
                width={16}
                height={16}
              />
            )}
          </View>
        </View>
      );
    };

    const onAddToCartPress = () => {
      // console.log('------- qty --------');
      // console.log(minimum);
      // console.log(quantity);
      // console.log('--------------------');

      // if (theItem?.minimum <= theItem?.quantity) {
      console.log(product_id, minimum);

      dispatch(
        addToCart(product_id, minimum ?? 1, [], status => {
          if (!status) {
            dispatch(getSingleProduct(theItem.product_id, true));
            dispatch(emptyOptions());
            dispatch(getProductReviews(theItem.product_id));
            push('ProductOverview', theItem);
          }
        }),
      );

      // } else {
      //   showMessage({
      //     type: 'danger',
      //     message: `${t('noEnoughQty')}: ${theItem?.quantity}`,
      //   });
      //   push('ProductOverview', theItem);
      // }
    };

    return (
      <View style={[styles.con, style]}>
        <Pressable onPress={onPress}>
          <View style={[styles.imageCon, styleImageCont]}>
            <Pressable
              onPress={() => {
                handleFavorite();
                otherFunction && isSignedIn && otherFunction();
              }}
              style={[
                styles.heartButton,
                {
                  backgroundColor: state.wishlist
                    ? Colors.red
                    : Colors.mainBack,
                },
                heartButtonStyle,
              ]}>
              <Heart
                height={PixelPerfect(15)}
                width={PixelPerfect(15)}
                fill={state.wishlist ? Colors.mainBack : '#888888'}
              />
            </Pressable>
            <Image
              source={{uri: decodeURI(imageURL)}}
              style={[styles.image, styleImage]}
            />
          </View>
          <View style={styles.detailsCon}>
            <Text style={[styles.titleText, styleTitle]} numberOfLines={2}>
              {title}
            </Text>
            <RenderPrice />
          </View>
        </Pressable>

        <Pressable
          onPress={() => {
            quantity_pro == 0 ? null : onAddToCartPress();
          }}
          style={[
            {
              backgroundColor: Colors.mainColor,
              height: PixelPerfect(33),
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: PixelPerfect(10),
              borderRadius: PixelPerfect(33),
              opacity: quantity_pro == 0 ? 0.8 : 1,
            },
          ]}>
          {quantity_pro == 0 ? null : <CartIcon color={Colors.secondColor} />}

          <Text
            style={{
              color: Colors.secondColor,
              fontFamily: Fonts.Bold,
              fontSize: PixelPerfect(12),
            }}>
            {quantity_pro == 0
              ? t('Out of Stock')
              : addToCartText
              ? t('addToCart')
              : t('Add')}
          </Text>
        </Pressable>
      </View>
    );
  },
);

export default ProductCard;

const styles = StyleSheet.create({
  con: {
    width: PixelPerfect(176),
    backgroundColor: Colors.mainBack,
  },

  imageCon: {
    overflow: 'hidden',
    height: PixelPerfect(175),
    ...SharedStyles.centred,
  },
  detailsCon: {
    paddingTop: 8,
    paddingBottom: 15,
    alignItems: 'flex-start',
    paddingHorizontal: PixelPerfect(10),
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: PixelPerfect(10),
  },
  titleText: {
    ...SharedStyles.textAlign,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
    minHeight: PixelPerfect(50),
    textAlign: 'center',
    width: '100%',
  },
  priceText: {
    marginTop: 5,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Bold,
    color: Colors.mainColor,
  },
  heartButton: {
    ...SharedStyles.centred,
    height: PixelPerfect(28),
    width: PixelPerfect(28),
    position: 'absolute',
    zIndex: 1,
    top: PixelPerfect(10),
    borderRadius: 14,
    right: PixelPerfect(10),
  },
});
