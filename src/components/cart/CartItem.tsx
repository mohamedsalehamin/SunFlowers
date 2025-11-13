import React, {FC, useState} from 'react';
import {
  Image,
  ImageStyle,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

import {useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import {showMessage} from 'react-native-flash-message';
import {SvgXml} from 'react-native-svg';
import {useDispatch, useSelector} from 'react-redux';
import {Heart, TrashAltSolid} from 'reactnative-line-awsome';
import {MinusIcon, PlusIcon} from '../../assets/svg/icons';
import {extractSVG} from '../../constants/helpers';
import {addToCart, getCart} from '../../store/actions/CheckoutActions';
import {
  addToFavorites,
  removeFromFavorites,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import ColoredButton from '../touchables/ColoredButton';

interface IProductCard {
  imageURL: string;
  title: string;
  price: number;
  style: StyleProp<ViewStyle>;
  styleImage?: StyleProp<ImageStyle>;
  styleImageCont: StyleProp<ViewStyle>;
  stylePlusIconCont: StyleProp<ViewStyle>;
  onPress: () => void;
  onDeletePress: () => void;
  otherFunction: any;
  navItem: object;
  wishlist: boolean;
  showQty: boolean;
  selectedItem?: any;
  canQtyChange?: boolean;
  showHeartButton?: boolean;
  hasDeleteButton?: boolean;
  inStock: Boolean;
  quantity: number;
  onIncreasePress: () => void;
  onReducePress: () => void;
}

const CartItem: FC<IProductCard> = React.memo(props => {
  const {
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
    canQtyChange = true,
    showHeartButton = true,
    hasDeleteButton = false,
    onDeletePress,
    stylePlusIconCont,
    quantity,
    onIncreasePress,
    onReducePress,
    inStock,
    showQty,
  } = props;

  const dispatch = useDispatch();
  const {isSignedIn} = useSelector((state: RootState) => state.authReducer);
  const {name} = useRoute();

  const handleFavorite = () => {
    if (isSignedIn) {
      if (!wishlist) {
        dispatch(
          addToFavorites(
            selectedItem.product_id,
            name == 'HomeScreen' ? false : true,
          ),
        );
      } else {
        dispatch(
          removeFromFavorites(
            selectedItem.product_id,
            name == 'HomeScreen' ? false : true,
          ),
        );
      }
      dispatch(getCart());
    } else {
      showMessage({type: 'danger', message: t('mustBeLoggedIn')});
    }
  };

  const [cart, setCart] = useState({
    quantity: 1,
  });

  const reduceCount = () => {
    if (cart.quantity > 1) {
      setCart(old => ({...old, quantity: cart.quantity - 1}));
    }
  };

  const onAddToCartPress = () => {
    if (cart.quantity <= +props.navItem.quantity_pro) {
      dispatch(addToCart(selectedItem, cart.quantity));
      dispatch(getCart());
    } else {
      showMessage({
        type: 'danger',
        message: `${t('noEnoughQty')}: ${props.navItem.quantity_pro}`,
      });
    }
  };

  const normalPrice = extractSVG(price);
  return (
    <Pressable style={[styles.con, style]} onPress={onPress}>
      {showHeartButton && (
        <Pressable
          onPress={() => {
            handleFavorite();
            otherFunction && isSignedIn && otherFunction();
          }}
          style={[
            styles.heartButton,
            {backgroundColor: wishlist ? Colors.red : Colors.mainBack},
          ]}>
          <Heart
            height={PixelPerfect(15)}
            width={PixelPerfect(15)}
            fill={wishlist ? Colors.mainBack : '#888888'}
          />
        </Pressable>
      )}

      <View style={[styles.imageCon, styleImageCont]}>
        <Image
          source={{uri: decodeURI(imageURL)}}
          style={[styles.image, styleImage]}
        />
      </View>
      <View style={styles.detailsCon}>
        <View style={{flexDirection: 'row'}}>
          <View style={{flex: 1}}>
            <Text style={styles.titleText}>{title}</Text>
            <View style={styles.priceCont}>
              {showQty && (
                <Text style={styles.textQtyNumber}> x {quantity}</Text>
              )}
            </View>
          </View>
          <View
            style={{
              flex: 1,
              alignItems: 'flex-end',
              // justifyContent: 'center',
            }}>
            {hasDeleteButton && (
              <Pressable onPress={onDeletePress} style={[styles.deleteButton]}>
                <TrashAltSolid
                  width={PixelPerfect(18)}
                  height={PixelPerfect(18)}
                  fill={Colors.medGray}
                />

                {/* <TrashIcon width={18} height={18} /> */}
                {/* <Text style={styles.deleteButtonTitle}>{t('Delete')}</Text> */}
              </Pressable>
            )}
          </View>
        </View>

        <View style={{flexDirection: 'row'}}>
          {canQtyChange && (
            <View style={{flex: 1, justifyContent: 'center'}}>
              <View style={styles.numberCon}>
                <Pressable
                  onPress={onIncreasePress}
                  style={[styles.iconCon, stylePlusIconCont]}>
                  <PlusIcon size={PixelPerfect(10)} />
                </Pressable>
                <View style={{flex: 1, alignItems: 'center'}}>
                  <Text style={styles.number}>{quantity}</Text>
                </View>
                <Pressable onPress={onReducePress} style={styles.iconCon}>
                  <MinusIcon width={PixelPerfect(10)} />
                </Pressable>
              </View>

              {!hasDeleteButton && (
                <ColoredButton
                  title={t('addToCart')}
                  style={styles.button}
                  onPress={onAddToCartPress}
                  styleTitle={{fontSize: PixelPerfect(24)}}
                />
              )}
            </View>
          )}
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              gap: PixelPerfect(5),
            }}>
            <Text style={styles.priceText}>{normalPrice.text}</Text>
            {normalPrice.svg && (
              <SvgXml
                xml={normalPrice.svg}
                fill={Colors.mainColor}
                width={PixelPerfect(16)}
                height={PixelPerfect(16)}
              />
            )}
          </View>
        </View>

        {!inStock && (
          <Text style={styles.textPleaseReduce}>{t('plzReduceQty')}</Text>
        )}
      </View>
    </Pressable>
  );
});

export default CartItem;

const styles = StyleSheet.create({
  con: {
    // ...SharedStyles.shadow,
    width: '100%',
    borderRadius: 10,
    backgroundColor: Colors.mainBack,
    flexDirection: 'row',
    overflow: 'hidden',
    minHeight: PixelPerfect(87),
    borderBottomWidth: 1,
    borderBottomColor: '#F1F1F1',
    paddingBottom: PixelPerfect(10),
  },
  imageCon: {
    overflow: 'hidden',
    width: PixelPerfect(83),
    height: PixelPerfect(83),
    // flex: 1,
    borderRadius: PixelPerfect(5),
  },
  detailsCon: {
    flex: 1,
    // paddingTop: PixelPerfect(15),
    // paddingBottom: 15,
    // alignItems: 'flex-start',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  image: {
    flex: 1,
    height: '100%',
    width: '100%',
  },
  titleText: {
    ...SharedStyles.textAlign,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
  },
  priceText: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Bold,
    color: Colors.mainColor,
  },
  heartButton: {
    ...SharedStyles.centred,
    ...SharedStyles.shadow,
    height: 28,
    width: 28,
    position: 'absolute',
    zIndex: 1,
    left: 5,
    top: 5,
    borderRadius: 14,
  },

  bottomView: {
    width: '100%',
    flexDirection: 'row',
    marginTop: PixelPerfect(15),
    justifyContent: 'space-between',
  },
  numberCon: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    // paddingHorizontal: 5,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E6E8EA',
    marginEnd: PixelPerfect(15),
    width: 120,
  },
  iconCon: {
    ...SharedStyles.centred,
    backgroundColor: Colors.lightGray,
    padding: 5,
    height: PixelPerfect(20),
    width: PixelPerfect(20),
    borderRadius: 30,
  },
  number: {
    marginHorizontal: 5,
    alignSelf: 'center',
    color: Colors.darkGray,
  },
  button: {
    flex: 1.5,
    marginLeft: 10,
    height: PixelPerfect(60),
  },
  deleteButton: {
    // height: PixelPerfect(22),
    // width: PixelPerfect(22),
    // backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    // marginLeft: 8,
    // position: 'absolute',
    // top: 5,
    // right: 5,
    // left: 'auto',
    zIndex: 8888,
    flexDirection: 'row',
    gap: PixelPerfect(5),
  },
  deleteButtonTitle: {
    color: Colors.medGray,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Medium,
  },
  textPleaseReduce: {
    marginVertical: 5,
    color: 'red',
    fontFamily: Fonts.Regular,
    textAlign: 'center',
    fontSize: PixelPerfect(14),
  },
  textQtyNumber: {
    color: Colors.medGray,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    textAlign: 'right',
    marginHorizontal: 5,
  },
  priceCont: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 5,
  },
});
