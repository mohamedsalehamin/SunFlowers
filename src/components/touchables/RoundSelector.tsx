import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React, {FC} from 'react';
import {ChevronDown} from '../../assets/svg/icons';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';

interface IRoundSelector {
  title: String;
  styleTitle?: StyleProp<TextStyle>;
  style?: StyleProp<ViewStyle>;
  iconColor?: string;
  errorText?: string;
  onPress?: () => void;
  hasArrow?: boolean;
}

const RoundSelector: FC<IRoundSelector> = ({
  title,
  styleTitle,
  style,
  iconColor,
  onPress,
  errorText = '',
  hasArrow = true,
}) => {
  return (
    <>
      <Pressable onPress={onPress} style={[styles.con, style]}>
        <Text style={[styles.title, styleTitle]}>{title}</Text>

        {hasArrow && <ChevronDown color={iconColor} />}
      </Pressable>
      {errorText != '' && <Text style={styles.errorText}>{errorText}</Text>}
    </>
  );
};

export default RoundSelector;

const styles = StyleSheet.create({
  con: {
    // paddingHorizontal: 27,
    // paddingVertical: 12,
    // backgroundColor: '#F3F3F3',
    // borderRadius: 30,
    // flexDirection: 'row',
    // alignItems: 'center',
    // borderWidth: 1,
    // borderColor: '#E5E5E5',

    height: PixelPerfect(50),
    width: '100%',
    flexDirection: 'row',
    borderRadius: 30,
    overflow: 'hidden',

    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    backgroundColor: '#F2F2F2',
  },
  title: {
    ...SharedStyles.textAlign,
    flex: 1,
    fontFamily: Fonts.Medium,
    color: ColorWithOpacity('#0D0E10', 0.5),
    textAlign: 'left',
  },
  errorText: {
    color: 'red',
    alignSelf: 'center',
    marginTop: -10,
    marginBottom: 10,
    fontFamily: Fonts.Regular,
  },
});
