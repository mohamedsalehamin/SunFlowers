import React, {FC} from 'react';
import {
  I18nManager,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import {useNavigation} from '@react-navigation/native';
import {
  LongArrowAltLeftSolid,
  LongArrowAltRightSolid,
} from 'reactnative-line-awsome';
import {
  Colors,
  Fonts,
  phoneWidth,
  PixelPerfect,
} from '../../styles/stylesConstants';

interface IMainHeader {
  title?: string;
  noArrow?: boolean;
  otherIcon?: boolean | JSX.Element;
  onOtherIconPress?: () => void;
  icons?: () => void;
  style?: StyleProp<ViewStyle>;
  styleTitle?: StyleProp<TextStyle>;
}

const {isRTL} = I18nManager;

const MainHeader: FC<IMainHeader> = ({
  title,
  noArrow,
  onOtherIconPress,
  otherIcon,
  style,
  styleTitle,
  icons,
  arrowColor,
}) => {
  const navigation: any = useNavigation();
  return (
    <View style={[styles.con, style]}>
      <Pressable style={styles.iconsCon} onPress={() => navigation.goBack()}>
        {noArrow ? null : isRTL ? (
          <LongArrowAltRightSolid
            height={PixelPerfect(20)}
            width={PixelPerfect(20)}
            fill={arrowColor ? arrowColor : '#fff'}
          />
        ) : (
          <LongArrowAltLeftSolid
            height={PixelPerfect(20)}
            width={PixelPerfect(20)}
            fill={arrowColor ? arrowColor : '#fff'}
          />
        )}
      </Pressable>

      <View style={styles.titleCon}>
        <Text style={[styles.title, styleTitle]}>{title}</Text>
      </View>

      <Pressable
        onPress={onOtherIconPress}
        style={[styles.iconsCon, {alignItems: 'flex-end'}]}>
        {otherIcon}
      </Pressable>
    </View>
  );
};

export default MainHeader;

const styles = StyleSheet.create({
  con: {
    height: 54,
    width: phoneWidth,
    flexDirection: 'row',
    paddingVertical: PixelPerfect(10),
    paddingHorizontal: PixelPerfect(16),
    backgroundColor: Colors.mainColor,
    borderBottomRightRadius: PixelPerfect(15),
    borderBottomLeftRadius: PixelPerfect(15),
  },
  titleCon: {
    flex: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconsCon: {
    // flex: 1,
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(15),
  },
});
