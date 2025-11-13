import React, {FC} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StyleProp,
  ViewStyle,
  Text,
  Image,
} from 'react-native';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {useTranslation} from 'react-i18next';

interface IFooter {
  style?: StyleProp<ViewStyle>;
  children?: any;
}

const Footer: FC<IFooter> = () => {
  const {t} = useTranslation();
  const dt = new Date();
  return (
    <View style={styles.centerView}>
      <View
        style={{
          flexDirection: 'row',
          gap: PixelPerfect(10),
          alignItems: 'center',
        }}>
        <Image
          source={require('../../assets/icons/maroof.png')}
          style={{height: PixelPerfect(22), width: PixelPerfect(52)}}
        />
        <Image
          source={require('../../assets/icons/vat.png')}
          style={{height: PixelPerfect(16), width: PixelPerfect(41)}}
        />
      </View>
      <Text style={styles.rightsText}>
        {t('rights')} {dt.getFullYear()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    marginVertical: 30,
  },
  rightsText: {
    color: '#979797',
    marginTop: PixelPerfect(10),
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(14),
  },
});

export default Footer;
