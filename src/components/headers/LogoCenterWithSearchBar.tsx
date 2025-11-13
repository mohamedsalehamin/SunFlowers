import React, {FC} from 'react';
import {
  I18nManager,
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  TextInput,
  View,
  ViewStyle,
} from 'react-native';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  ColorWithOpacity,
  Colors,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';

import {SearchSolid} from 'reactnative-line-awsome';
import {useTranslation} from 'react-i18next';

interface ILogoCenterWithSearchBarHeader {
  style?: StyleProp<ViewStyle>;

  value?: string;
  onChangeText?: (text: string) => void;
  onSearchPress?: () => void;
  endIcon?: boolean | JSX.Element;
  noSearchBar?: boolean;
}

const LogoCenterWithSearchBar: FC<ILogoCenterWithSearchBarHeader> = ({
  style,
  endIcon,
  onSearchPress,
  noSearchBar = false,
  ...props
}) => {
  const {t} = useTranslation();
  return (
    <View style={[styles.con, style]}>
      <View style={styles.logoCon}>
        <Image
          source={require('../../assets/main/logo2.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View
        style={{
          flexDirection: 'row',
          gap: PixelPerfect(5),
          alignItems: 'center',
        }}>
        <View
          style={[
            styles.inputCon,
            // {
            //   marginRight: endIcon ? PixelPerfect(10) : 0,
            // },
            // endIcon && {marginRight: 0},
          ]}>
          {!noSearchBar && (
            <View
              style={{
                borderColor: '#E6E8EA',
                borderWidth: 1,
                borderRadius: PixelPerfect(25),
                // flex: 1,
                alignItems: 'center',
                flexDirection: 'row',
                height: PixelPerfect(36),
                backgroundColor: '#fff',
                gap: PixelPerfect(10),
                paddingHorizontal: PixelPerfect(16),
              }}>
              {!endIcon && (
                <Pressable style={{padding: 2}} onPress={onSearchPress}>
                  <View
                    style={{
                      transform: [{rotate: '280deg'}],
                      marginStart: PixelPerfect(12),
                    }}>
                    <SearchSolid
                      height={PixelPerfect(13)}
                      width={PixelPerfect(13)}
                      fill="#B2B2B2"
                    />
                  </View>
                </Pressable>
              )}

              <TextInput
                placeholder={t('Search by product name, occasion or brand')}
                placeholderTextColor={ColorWithOpacity('#0D0E10', 0.5)}
                style={styles.textInput}
                onSubmitEditing={onSearchPress}
                {...props}
              />
            </View>
          )}
        </View>

        {endIcon && endIcon()}
      </View>
    </View>
  );
};

export default LogoCenterWithSearchBar;

const styles = StyleSheet.create({
  con: {
    // flexDirection: 'row',
    // paddingHorizontal: PixelPerfect(16),
    // backgroundColor: '#fff',
    // height: PixelPerfect(48),
    // alignItems: 'center',
    // gap: PixelPerfect(10),
    // height: 54,
    // width: phoneWidth,
    // flexDirection: 'row',
    // paddingVertical: PixelPerfect(10),
    paddingHorizontal: PixelPerfect(16),
    backgroundColor: Colors.mainColor,
    borderBottomRightRadius: PixelPerfect(15),
    borderBottomLeftRadius: PixelPerfect(15),
  },
  iconsCon: {
    // flex: 1.8,
    justifyContent: 'center',
  },
  logoCon: {
    // flex: 7,
    ...SharedStyles.centred,
    marginTop: PixelPerfect(10),
  },
  logo: {
    height: PixelPerfect(38),
    width: PixelPerfect(38),
  },

  inputCon: {
    // height: PixelPerfect(90),
    flex: 1,
    marginVertical: 10,
    // width: '100%',
    flexDirection: 'row',
    borderRadius: PixelPerfect(25),
    overflow: 'hidden',
    // borderWidth: 1,
    // borderColor: '#E6E8EA',
    // paddingHorizontal: 15,
    alignItems: 'center',
    justifyContent: 'center',
    // marginLeft: 10,
  },
  textInput: {
    // flex: 1,
    width: '100%',
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(12),
    justifyContent: 'center',
    textAlign: I18nManager.isRTL ? 'right' : 'left',
    padding: 0,
    color: Colors.black,
    paddingStart: PixelPerfect(10),
  },
});
