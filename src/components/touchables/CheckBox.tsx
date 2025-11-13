import React, {FC} from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import {CheckSolid} from 'reactnative-line-awsome';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface ICheckBox {
  checked: boolean;
  onPress: () => void;
  onDiffrentTitlePress?: () => void;
  style?: StyleProp<ViewStyle>;
  styleDiffrentTitle?: StyleProp<TextStyle>;
  title: string;
  diffrentTitle?: any;
}

const CheckBox: FC<ICheckBox> = ({
  checked,
  onPress,
  style,
  title,
  diffrentTitle,
  onDiffrentTitlePress,
  styleDiffrentTitle,
}) => {
  return (
    <Pressable style={[styles.con, style]} onPress={onPress}>
      <View style={{flex: 1, alignItems: 'flex-start'}}>
        {checked ? (
          <View
            style={{
              height: PixelPerfect(16),
              width: PixelPerfect(16),
              borderWidth: 1,
              borderColor: Colors.mainColor,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <CheckSolid
              width={PixelPerfect(14)}
              height={PixelPerfect(14)}
              fill={Colors.mainColor}
            />
          </View>
        ) : (
          <View
            style={{
              height: PixelPerfect(16),
              width: PixelPerfect(16),
              backgroundColor: '#F2F2F2',
            }}
          />
        )}
      </View>

      <View style={{flex: 10, flexDirection: 'row'}}>
        <Text style={styles.titleText}>{title}</Text>
        {diffrentTitle && (
          <Text
            onPress={onDiffrentTitlePress}
            style={[styles.diffrentTitle, styleDiffrentTitle]}>
            {diffrentTitle}
          </Text>
        )}
      </View>
    </Pressable>
  );
};

export default CheckBox;

const styles = StyleSheet.create({
  con: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
  },
  diffrentTitle: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
  },
});
