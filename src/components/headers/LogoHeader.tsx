import {useNavigation} from '@react-navigation/native';
import React, {FC} from 'react';
import {
  Alert,
  I18nManager,
  Image,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Share from 'react-native-share';

import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, PixelPerfect} from '../../styles/stylesConstants';

import {useSelector} from 'react-redux';
import {
  LongArrowAltLeftSolid,
  LongArrowAltRightSolid,
  SearchSolid,
} from 'reactnative-line-awsome';
import {RootState} from '../../store/store';

interface ILogoHeader {
  Arrow?: boolean;
  noShare?: boolean;
  hasCartIcon?: boolean;
  style?: StyleProp<ViewStyle>;
  shareMessage?: any;
}

const LogoHeader: FC<ILogoHeader> = ({
  Arrow,
  noShare,
  style,
  shareMessage,
  hasCartIcon,
}) => {
  const navigation: any = useNavigation();
  const {isRTL} = I18nManager;
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const onShare = async () => {
    try {
      const result = await Share.share({
        message: shareMessage,
      });
      if (result.action === Share.sharedAction) {
        if (result.activityType) {
          // shared with activity type of result.activityType
        } else {
          // shared
        }
      } else if (result.action === Share.dismissedAction) {
        // dismissed
      }
    } catch (error: any) {
      Alert.alert(error.message);
      console.log('error onShare', error);
    }
  };

  return (
    <View style={[styles.con, style]}>
      {Arrow ? (
        <Pressable style={styles.iconsCon} onPress={() => navigation.goBack()}>
          {isRTL ? (
            <LongArrowAltRightSolid
              height={PixelPerfect(20)}
              width={PixelPerfect(20)}
              fill={'#fff'}
            />
          ) : (
            <LongArrowAltLeftSolid
              height={PixelPerfect(20)}
              width={PixelPerfect(20)}
              fill={'#fff'}
            />
          )}
        </Pressable>
      ) : (
        <Pressable
          style={[styles.iconsCon, {alignItems: 'flex-start'}]}
          onPress={() => navigation.navigate('VoiceSearch')}>
          <SearchSolid
            height={PixelPerfect(20)}
            width={PixelPerfect(20)}
            fill="#fff"
          />
        </Pressable>
      )}

      <View style={styles.logoCon}>
        <Image
          source={require('../../assets/main/logo2.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <View />
    </View>
  );
};

export default LogoHeader;

const styles = StyleSheet.create({
  con: {
    flexDirection: 'row',
    paddingHorizontal: PixelPerfect(16),
    backgroundColor: Colors.mainColor,
    height: PixelPerfect(48),
  },
  iconsCon: {
    // flex: 1.8,
    justifyContent: 'center',
  },
  logoCon: {
    flex: 7,
    ...SharedStyles.centred,
  },
  logo: {
    height: PixelPerfect(31),
    width: PixelPerfect(110),
  },
  cartCont: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});
