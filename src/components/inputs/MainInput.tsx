import {
  I18nManager,
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
  Text,
} from 'react-native';
import React, {FC} from 'react';
import {EyeIcon} from '../../assets/svg/icons';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';

interface IMainInput {
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: any;
  style?: StyleProp<ViewStyle>;
  styleInput?: StyleProp<TextStyle>;
  mainIcon?: boolean | JSX.Element;
  endIcon?: boolean | JSX.Element;
  value?: string;
  onChangeText?: (param: string) => void;
  onBlur?: () => void;
  onEyePress?: () => void;
  underlineColorAndroid?: string;
  showError?: boolean;
  errorText?: string;
  otherProps?: any;
}

const MainInput: FC<IMainInput> = ({
  value,
  style,
  mainIcon,
  endIcon,
  placeholder,
  styleInput,
  onChangeText,
  onBlur,
  secureTextEntry,
  onEyePress,
  errorText = '',
  ...otherProps
}) => {
  return (
    <>
      <View
        style={[
          styles.con,
          {
            borderColor: errorText == '' ? '#E5E5E5' : 'red',
          },
          style,
        ]}>
        {mainIcon && <View style={styles.iconsCon}>{mainIcon}</View>}
        <View style={{flex: 6, flexDirection: 'row'}}>
          <View style={styles.inputCon}>
            <TextInput
              placeholder={placeholder ?? ''}
              style={[styles.input, styleInput, {}]}
              placeholderTextColor={'#000'}
              onChangeText={onChangeText}
              onBlur={onBlur}
              secureTextEntry={secureTextEntry}
              autoComplete="off"
              value={value}
              {...otherProps}
            />
          </View>

          {/* Use this line if you want to use ediffrent end icons */}
          {/* {endIcon && <View style={styles.iconsCon}>{endIcon}</View>} */}
          {endIcon && (
            <Pressable style={styles.iconsCon} onPress={onEyePress}>
              <EyeIcon />
            </Pressable>
          )}
        </View>
      </View>
      {errorText != '' && <Text style={styles.errorText}>{errorText}</Text>}
    </>
  );
};

export default MainInput;

const styles = StyleSheet.create({
  con: {
    height: PixelPerfect(50),
    width: '100%',
    flexDirection: 'row',
    borderRadius: 30,
    overflow: 'hidden',
    // borderWidth: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    backgroundColor: '#F2F2F2',
  },
  iconsCon: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputCon: {
    flex: 5,
    alignItems: 'flex-start',
  },
  input: {
    fontFamily: Fonts.Regular,
    textAlign: I18nManager.isRTL ? 'right' : 'left',
    width: '100%',
    alignSelf: 'flex-start',
    paddingHorizontal: 5,
    fontSize: PixelPerfect(14),
    padding: 0,
    color: Colors.black,
  },
  errorText: {
    color: 'red',
    alignSelf: 'center',
    // marginTop: 10,
    marginBottom: 10,
    fontFamily: Fonts.Regular,
  },
});
