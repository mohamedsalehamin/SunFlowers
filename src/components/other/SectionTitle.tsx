import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React, {FC} from 'react';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';
import {t} from 'i18next';

interface ISectionTitle {
  style: StyleProp<ViewStyle>;
  title?: string;
  sub_title?: string;
  hasMoreBtn?: boolean;
  onPress?: () => void;
}

const SectionTitle: FC<ISectionTitle> = ({
  style,
  title,
  sub_title,
  hasMoreBtn,
  onPress,
}) => {
  return (
    <View style={[style, styles.con]}>
      <View style={{flex: 1, alignItems: 'flex-start'}}>
        <Text style={styles.titleText}>{title}</Text>
        {sub_title != '' && (
          <Text style={styles.titleSubText}>{sub_title}</Text>
        )}
      </View>
      {hasMoreBtn && (
        <Pressable style={styles.button} onPress={onPress}>
          <Text style={styles.moreText}>{t('displayMore')} </Text>
        </Pressable>
      )}
    </View>
  );
};

export default SectionTitle;

const styles = StyleSheet.create({
  con: {
    flexDirection: 'row',
    paddingBottom: PixelPerfect(15),
    justifyContent: 'center',
  },
  titleText: {
    color: Colors.mainColor,
    fontSize: PixelPerfect(16),
    fontFamily: Fonts.SemiBold,
    flex: 1,
    // width: '100%',
    textAlign: 'center',
  },
  titleSubText: {
    color: Colors.mainColor,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    flex: 1,
    // width: '100%',
    textAlign: 'center',
  },
  moreText: {
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
  },
  button: {
    // backgroundColor: ColorWithOpacity('#B5811C', 0.3),
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    // paddingHorizontal: 30,
  },
});
