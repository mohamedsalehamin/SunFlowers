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

interface IRadio {
  active?: boolean;
  disabled?: boolean;
  disabledText?: string;
  label: string;
  onPress?: () => void;
  contentContainerStyle?: StyleProp<ViewStyle>;
}
const Radio: FC<IRadio> = ({
  active,
  disabled,
  disabledText,
  label,
  imageLabel,
  endImage,
  onPress,
  contentContainerStyle,
  endText,
  endTextSar,
}) => {
  return (
    <Pressable
      style={[
        styles.container,
        contentContainerStyle,
        endImage && {justifyContent: 'space-around'},
        disabled && {opacity: 0.5},
      ]}
      onPress={onPress}
      disabled={disabled}>
      <View
        style={{
          flexDirection: 'row',
          gap: PixelPerfect(10),
          flex: 1,
        }}>
        {active ? (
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

        {imageLabel ? imageLabel : <Text style={[styles.label]}>{label}</Text>}
      </View>
      {endImage && endImage}
      {endText && <Text style={styles.label}>{endText}</Text>}
      {endTextSar}
      {disabledText && (
        <Text style={[styles.label, {color: 'red'}]}>{disabledText}</Text>
      )}
    </Pressable>
  );
};

export default Radio;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: PixelPerfect(16),
    flexDirection: 'row',
    gap: PixelPerfect(5),
  },
  label: {
    color: Colors.mainColor,
    marginRight: PixelPerfect(10),
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
  },
  checkContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: PixelPerfect(18),
    height: PixelPerfect(18),
    borderRadius: PixelPerfect(18) / 2,
    marginRight: 10,
    backgroundColor: '#F1F1F1',
  },
  active: {
    backgroundColor: Colors.secondColor,
    height: PixelPerfect(10),
    width: PixelPerfect(10),
    borderRadius: PixelPerfect(10) / 2,
  },
});
