import {useNavigation} from '@react-navigation/native';
import React, {FC} from 'react';
import {
  I18nManager,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import {MainLogo, SearchIcon} from '../../assets/svg/icons';
import {
  ColorWithOpacity,
  Colors,
  Fonts,
  PixelPerfect,
  phoneWidth,
} from '../../styles/stylesConstants';

interface ISearchHeader {
  placeholder: string;
  endIcon?: boolean | JSX.Element;
  searchIconColor?: string;
  onMicPress?: () => void;
  onSearchPress?: () => void;
  value?: string;
  onChangeText?: (text: string) => void;
}

const SearchHeader: FC<ISearchHeader> = ({
  placeholder,
  endIcon,
  searchIconColor,
  onMicPress,
  onSearchPress,
  ...props
}) => {
  const navigation: any = useNavigation();

  return (
    <View style={styles.con}>
      {/* <View style={styles.startIconCon}>
  <Image
          source={require('../../assets/main/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View> */}
      <View
        style={[
          styles.inputCon,
          {
            marginRight: endIcon ? 10 : 0,
          },
        ]}>
        <MainLogo />

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={ColorWithOpacity('#0D0E10', 0.5)}
          style={styles.textInput}
          {...props}
        />
        <Pressable style={{padding: 2}} onPress={onSearchPress}>
          <SearchIcon color={searchIconColor} />
        </Pressable>
      </View>
      {endIcon && endIcon}
      {/* {endIcon && (
        <LinearGradient
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          colors={['#ae7513', '#d5b745']}
          style={[styles.endIconCon]}>
          <Pressable style={styles.endIconCon} onPress={onMicPress}>
            <MicIcon />
          </Pressable>
        </LinearGradient>
      )} */}
    </View>
  );
};

export default SearchHeader;

const styles = StyleSheet.create({
  con: {
    width: phoneWidth,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'center',
    marginTop: 10,
  },
  startIconCon: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  endIconCon: {
    // flex: 1,
    height: 36,
    width: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    // marginRight: 10,
  },
  inputCon: {
    height: PixelPerfect(90),
    flex: 7,
    marginVertical: 5,
    width: '100%',
    flexDirection: 'row',
    borderRadius: 30,
    overflow: 'hidden',
    // borderWidth: 0.3,
    borderColor: Colors.lightGray,
    paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10,
  },
  logo: {
    height: 38,
    width: 28,
  },
  textInput: {
    flex: 1,
    fontFamily: Fonts.Medium,
    fontSize: PixelPerfect(28),
    justifyContent: 'center',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
    padding: 0,
    color: Colors.black,
  },
});
