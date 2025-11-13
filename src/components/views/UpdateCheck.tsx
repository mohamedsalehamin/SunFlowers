import LottieView from 'lottie-react-native';
import React, {FC, useEffect, useState} from 'react';
import {
  Linking,
  Modal,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';

import {useSelector} from 'react-redux';
// @ts-ignore
import VersionCheck from 'react-native-version-check';
import {useTranslation} from 'react-i18next';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface IUpdateCheck {
  more?: boolean;
  style?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
}
const UpdateCheck: FC<IUpdateCheck> = () => {
  const {t} = useTranslation();

  const [state, setstate] = useState({
    update_avaliable: false,
    closeUpdate: false,
  });
  useEffect(() => {
    if (!state.closeUpdate) {
      VersionCheck.needUpdate().then(async (res: {isNeeded: any}) => {
        if (res.isNeeded) {
          setstate(old => ({...old, update_avaliable: true}));
        }
      });
    }
  }, []);
  return (
    <Modal visible={state.update_avaliable}>
      <View style={styles.container}>
        <LottieView
          source={require('../../assets/animations/newUpdate.json')}
          autoPlay
          loop
          style={styles.animationStyle}
        />
        <Text style={styles.heading}>{t('New Update')}</Text>
        <Text style={styles.subHeading}>
          {t('Update to the new version for a better experience.')}
        </Text>
        <View style={styles.buttonsContainer}>
          <Pressable
            onPress={() => {
              if (Platform.OS == 'android') {
                Linking.openURL(
                  'https://play.google.com/store/apps/details?id=com.tasawk.sunflowers',
                );
              } else {
                Linking.openURL(
                  'https://apps.apple.com/us/app/sun-flowers/id6549185626',
                );
              }
            }}
            style={styles.downloadButton}>
            <Text style={styles.downloadButtonText}>
              {t('Download Update')}
            </Text>
          </Pressable>
          {/* <Pressable
            onPress={() => {
              setstate(old => ({
                ...old,
                update_avaliable: false,
                closeUpdate: true,
              }));
            }}
            style={styles.laterButton}>
            <Text style={styles.laterButtonText}>{t('Download Later')}</Text>
          </Pressable> */}
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    display: 'flex',
    alignItems: 'center',
    flex: 1,
  },
  animationStyle: {
    width: '100%',
    height: PixelPerfect(300),
  },
  heading: {
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(19),
    marginBottom: PixelPerfect(20),
  },
  subHeading: {
    marginBottom: PixelPerfect(20),
    fontFamily: Fonts.Medium,
    fontSize: PixelPerfect(17),
    textAlign: 'center',
    lineHeight: PixelPerfect(25),
    color: Colors.darkGray,
  },
  buttonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: PixelPerfect(16),
    gap: PixelPerfect(10),
  },
  downloadButton: {
    backgroundColor: Colors.mainColor,
    paddingHorizontal: PixelPerfect(10),
    paddingVertical: PixelPerfect(15),
    width: PixelPerfect(170),
    borderRadius: PixelPerfect(25),
  },
  downloadButtonText: {
    textAlign: 'center',
    fontFamily: Fonts.Bold,
    color: '#fff',
  },
  laterButton: {
    backgroundColor: Colors.darkGray,
    paddingHorizontal: PixelPerfect(10),
    paddingVertical: PixelPerfect(15),
    width: PixelPerfect(170),
    borderRadius: PixelPerfect(25),
  },
  laterButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontFamily: Fonts.Bold,
  },
});
export default UpdateCheck;
