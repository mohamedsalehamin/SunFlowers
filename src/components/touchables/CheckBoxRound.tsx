import React, {FC} from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';

import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface ICheckBoxRound {
  checked: boolean;
  onPress: () => void;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  styleIconCon?: StyleProp<ViewStyle>;
  title: string;
  diffrentTitle?: boolean | string;
  endText?: any;
}

const CheckBoxRound: FC<ICheckBoxRound> = ({
  checked,
  onPress,
  disabled,
  style,
  title,
  diffrentTitle,
  styleIconCon,
  endText,
}) => {
  return (
    <Pressable
      disabled={disabled}
      style={[styles.con, style]}
      onPress={onPress}>
      <View style={[{flex: 1, alignItems: 'flex-start'}, styleIconCon]}>
        {checked ? (
          <View
            style={{
              width: PixelPerfect(18),
              height: PixelPerfect(18),
              backgroundColor: '#fff',
              borderRadius: PixelPerfect(18) / 2,
              justifyContent: 'center',
              alignItems: 'center',
              borderWidth: 1,
              borderColor: Colors.mainColor,
            }}>
            <View
              style={{
                backgroundColor: Colors.mainColor,
                height: PixelPerfect(10),
                width: PixelPerfect(10),
                borderRadius: PixelPerfect(10) / 2,
              }}
            />
          </View>
        ) : (
          <View
            style={{
              width: PixelPerfect(18),
              height: PixelPerfect(18),
              borderRadius: PixelPerfect(18) / 2,
              backgroundColor: '#fff',
              borderWidth: 1,
              borderColor: '#888',
            }}></View>
        )}
      </View>

      <View style={{flex: 10, flexDirection: 'row'}}>
        <Text style={styles.titleText}>{title} </Text>
        {diffrentTitle ? (
          <Text style={styles.diffrentTitle}>{diffrentTitle}</Text>
        ) : null}
        {endText && <Text style={styles.endText}>{endText}</Text>}
      </View>
    </Pressable>
  );
};

export default CheckBoxRound;

const styles = StyleSheet.create({
  con: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Regular,
    color: Colors.black,
  },
  diffrentTitle: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
  },
  endText: {
    color: Colors.medGray,
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(20),
    flex: 1,
    textAlign: 'right',
  },
});
