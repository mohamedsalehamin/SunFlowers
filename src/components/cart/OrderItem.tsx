import {t} from 'i18next';
import React, {FC} from 'react';
import {
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import {CartPlusSolid, UndoAltSolid} from 'reactnative-line-awsome';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {extractSVG} from '../../constants/helpers';
import {SvgXml} from 'react-native-svg';

interface IOrderItem {
  imageURL: any;
  title: String;
  price: String;
  style?: StyleProp<ViewStyle>;
  hasQty?: boolean;
  quantity?: String;
  canReturn?: boolean;
  onRetrunPress?: () => void;
  onAddToCartPress?: () => void;
}

const OrderItem: FC<IOrderItem> = ({
  imageURL,
  title,
  price,
  style,
  hasQty,
  quantity,
  canReturn = false,
  onRetrunPress,
  onAddToCartPress,
}) => {
  const normalPrice = extractSVG(price);
  return (
    <View style={[styles.con, style]}>
      <View style={styles.imageCon}>
        <Image
          source={{uri: imageURL}}
          style={{
            width: PixelPerfect(55),
            height: PixelPerfect(55),
            borderRadius: PixelPerfect(5),
          }}
        />
      </View>

      <View style={styles.detailsCon}>
        <View style={styles.topCon}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: PixelPerfect(10),
            }}>
            <Text numberOfLines={1} style={styles.title}>
              {title}
            </Text>
            {canReturn && (
              <View
                style={{
                  gap: PixelPerfect(10),
                }}>
                {/* <Pressable
                  onPress={onRetrunPress}
                  style={[styles.returnButton, {backgroundColor: Colors.red}]}>
                  <UndoAltSolid
                    fill={'#fff'}
                    height={PixelPerfect(22)}
                    width={PixelPerfect(22)}
                  />
                </Pressable> */}
                <Pressable
                  onPress={onAddToCartPress}
                  style={styles.returnButton}>
                  <CartPlusSolid
                    fill={'#FFF29D'}
                    height={PixelPerfect(22)}
                    width={PixelPerfect(22)}
                  />
                </Pressable>
              </View>
            )}
          </View>
          <View style={{}}>
            {hasQty && (
              <Text style={styles.quantityText}>
                {t('quantity')}
                {quantity}
              </Text>
            )}
            <View
              style={{
                alignItems: 'center',
                flexDirection: 'row',
                gap: PixelPerfect(5),
              }}>
              <Text style={styles.price}>{normalPrice.text}</Text>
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
        </View>
      </View>
    </View>
  );
};

export default OrderItem;

const styles = StyleSheet.create({
  con: {
    flexDirection: 'row',
    width: '100%',
    borderBottomWidth: 0.3,
    borderColor: '#E6E8EA',
  },
  imageCon: {
    marginBottom: 8,
  },
  detailsCon: {
    flex: 3.5,
    paddingHorizontal: 14,
  },
  topCon: {
    flex: 2,
  },
  bottomCon: {
    flex: 1,
    flexDirection: 'row',
  },
  title: {
    fontSize: PixelPerfect(13),
    color: Colors.black,
    fontFamily: Fonts.Regular,
    flex: 1,
    ...SharedStyles.textAlign,
  },
  price: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Bold,
    color: Colors.mainColor,
    ...SharedStyles.textAlign,
  },
  numberCon: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 5,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#E6E8EA',
    width: PixelPerfect(182),
    paddingVertical: 5,
  },
  iconCon: {
    ...SharedStyles.centred,
    // flex: 1,
    backgroundColor: Colors.lightGray,
    padding: 5,
    height: PixelPerfect(40),
    width: PixelPerfect(40),
    borderRadius: 30,
  },
  number: {
    alignSelf: 'center',
  },
  deleteCon: {
    flex: 1,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  quantityText: {
    fontSize: PixelPerfect(13),
    fontFamily: Fonts.Regular,
    color: Colors.black,
  },
  returnButton: {
    height: PixelPerfect(36),
    width: PixelPerfect(36),
    alignSelf: 'center',
    backgroundColor: Colors.mainColor,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: PixelPerfect(36) / 2,
  },
});
