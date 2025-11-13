import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {extractSVG} from '../../constants/helpers';
import {SvgXml} from 'react-native-svg';

const RenderTotals = ({isOrderTotal = false}: any) => {
  const {cartData} = useSelector((state: RootState) => state.checkoutReducer);

  let totals = isOrderTotal ? isOrderTotal : cartData.totals;
  if (totals?.length > 0) {
    let children = [];
    for (let i = 0; i < totals.length; i++) {
      const t = totals[i];
      const price = extractSVG(t?.text);
      if (i === totals.length - 1) {
        //The last one
        children.push(
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              borderTopColor: '#F1F1F1',
              borderTopWidth: 1,
              paddingVertical: PixelPerfect(8),
            }}>
            <Text style={[styles.title, {fontFamily: Fonts.Bold}]}>
              {t?.title}
            </Text>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: PixelPerfect(5),
              }}>
              <Text style={[styles.price, {fontFamily: Fonts.Bold}]}>
                {price.text}
              </Text>
              {price.svg && <SvgXml xml={price.svg} width={20} height={20} />}
            </View>
          </View>,
        );
      } else {
        children.push(
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: PixelPerfect(8),
            }}>
            <Text style={styles.title}>{t?.title}</Text>
            <View
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'row',
                gap: PixelPerfect(5),
              }}>
              <Text style={[styles.price, {fontFamily: Fonts.Bold}]}>
                {price.text}
              </Text>
              {price.svg && <SvgXml xml={price.svg} width={20} height={20} />}
            </View>
          </View>,
        );
      }
    }
    return <View style={{flex: 1}}>{children}</View>;
  }

  return null;
};

export default RenderTotals;

const styles = StyleSheet.create({
  title: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Medium,
    color: Colors.mainColor,
    flex: 1,
    ...SharedStyles.textAlign,
  },
  price: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Medium,
    color: Colors.mainColor,
  },
});
