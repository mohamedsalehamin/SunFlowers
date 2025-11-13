import NetInfo from '@react-native-community/netinfo';
import React, {FC, useEffect, useState} from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {useTranslation} from 'react-i18next';
// import {Colors, Fonts, PixelPerfect} from '../../constants/styleConstants';

import {WifiSolid} from 'reactnative-line-awsome';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
// import MainHeaderOffline from '../headers/MainHeaderOffline';
// import TabBarOffline from '../views/TabBarOffline';

const {height} = Dimensions.get('window');

interface IOfflineNotice {}
const OfflineNotice: FC<IOfflineNotice> = () => {
  const {t} = useTranslation();

  const [state, setstate] = useState({
    slide: new Animated.Value(0),
    visible: true,
    isInternetReachable: true,
    loader: false,
  });

  useEffect(() => {
    NetInfo.addEventListener(currentState => {
      if (currentState.isInternetReachable != null) {
        console.log('Connection type', currentState.type);
        console.log(
          'Is isInternetReachable?',
          currentState.isInternetReachable,
        );
        setstate(old => ({
          ...old,
          isInternetReachable: currentState.isInternetReachable,
        }));
      }
    });
  }, []);
  const toggleSelect = () => {
    Animated.spring(state.slide, {
      toValue: state.visible ? 0 : 1,
      bounciness: 4,
      useNativeDriver: true,
    }).start();
    setstate(old => ({...old, visible: !old.visible}));
  };
  const transform = [
    {
      translateY: state.slide.interpolate({
        inputRange: [0, 0, 1],
        outputRange: [0, height, 0],
      }),
    },
  ];
  const retray = () => {
    setstate(old => ({...old, loader: true}));
    NetInfo.refresh().then(state => {
      setstate(old => ({
        ...old,
        loader: false,
        isInternetReachable: state.isInternetReachable,
      }));
    });
  };
  return (
    <>
      {!state.isInternetReachable && (
        <Modal visible={state.visible} animationType="fade" transparent>
          <View
            style={{
              ...StyleSheet.absoluteFillObject,

              backgroundColor: '#ffffff',

              alignItems: 'center',
            }}>
            {/* <MainHeaderOffline /> */}
            <Animated.View
              style={[
                styles.modalContainer,
                // { transform }
              ]}>
              <View style={{}}>
                <WifiSolid
                  width={PixelPerfect(72)}
                  height={PixelPerfect(72)}
                  fill={'#D8D8D8'}
                />
              </View>

              <Text style={styles.offlineText}>
                {t('Your device is not connected to the Internet')}
              </Text>
              <Text style={styles.offlineSubText}>
                {t('Make sure your connection is working to download data')}
              </Text>
            </Animated.View>
            {/* <TabBarOffline /> */}
          </View>
        </Modal>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  animation: {
    width: '100%',
    height: '100%',
    zIndex: 1,
    alignSelf: 'center',
  },
  offlineText: {
    fontSize: PixelPerfect(16),
    textAlign: 'center',
    color: Colors.medGray,
    fontFamily: Fonts.Bold,
  },
  offlineSubText: {
    fontSize: PixelPerfect(14),
    textAlign: 'center',
    marginBottom: PixelPerfect(60),
    marginTop: PixelPerfect(5),
    color: Colors.medGray,
    fontFamily: Fonts.Regular,
  },
});

export default OfflineNotice;
