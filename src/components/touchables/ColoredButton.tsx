import React, {FC} from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface IButton {
  title: string;
  style?: StyleProp<ViewStyle>;
  linearStyle?: StyleProp<ViewStyle>;
  styleTitle?: StyleProp<TextStyle>;
  onPress?: () => void;
  isLinear?: boolean;
  loading?: boolean;
  disable?: boolean;
  hasIcon?: boolean | JSX.Element | JSX.Element[];
  styleTitleCon?: StyleProp<TextStyle>;
}

const ColoredButton: FC<IButton> = ({
  style,
  styleTitle,
  title,
  isLinear = true,
  onPress,
  linearStyle,
  hasIcon,
  styleTitleCon,
  disable,
  loading,
}) => {
  return (
    <Pressable
      onPress={disable ? () => {} : onPress}
      style={[
        styles.con,
        style,
        disable && {
          backgroundColor: Colors.medGray,
        },
      ]}>
      <View style={[styles.titleCon, styleTitleCon]}>
        {hasIcon && <View style={{marginRight: 6.5}}>{hasIcon}</View>}
        {loading ? (
          <ActivityIndicator
            color={Colors.secondColor}
            size={PixelPerfect(40)}
          />
        ) : (
          <Text
            style={[
              styles.title,
              styleTitle,
              disable && {
                color: '#fff',
              },
            ]}>
            {title}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default ColoredButton;

const styles = StyleSheet.create({
  con: {
    height: PixelPerfect(50),
    backgroundColor: Colors.mainColor,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  title: {
    color: Colors.secondColor,
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(16),
  },
  titleCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
