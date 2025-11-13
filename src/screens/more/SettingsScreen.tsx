import i18next, {t} from 'i18next';
import React, {useEffect, useRef, useState} from 'react';
import {
  AppState,
  FlatList,
  I18nManager,
  Linking,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';
import {
  checkNotificationPermission,
  goToNotificationSetting,
} from 'react-native-check-notification-permission';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import CheckBox from '../../components/touchables/CheckBox';
import Selector from '../../components/touchables/Selector';
import Switcher from '../../components/touchables/Switcher';
import PopUp from '../../components/views/PopUp';
import SafeView from '../../components/views/SafeView';
import {SetLanguage} from '../../constants/helpers';
import {getZones} from '../../store/actions/accountActions';
import {setDeliveryTo} from '../../store/actions/authActions';
import {initAction} from '../../store/actions/initActions';
import {RootState} from '../../store/store';
import {PixelPerfect} from '../../styles/stylesConstants';

const SettingsScreen = () => {
  const [popUp, setPopUp] = useState(false);
  const [currencyPopUp, setCurrencyPopUp] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState({});

  const {currencies, settingsData, selectedZone} = useSelector(
    (state: RootState) => state.authReducer,
  );
  const {zones} = useSelector((state: RootState) => state.accountReducer);

  const [state, setState] = useState({
    ListShippingAddressZoneOpen: false,
    shipping_zone: selectedZone,
    shipping_zoneName: '',
  });
  const dispatch = useDispatch();

  const changeLangFN = async (code: string) => {
    i18next.changeLanguage(code);
    await SetLanguage(code).then(() => {
      dispatch(initAction(code));
    });
  };

  // notification
  const appState = useRef(AppState.currentState);

  const [ActiveAppState, setActiveAppState] = useState(AppState.currentState);
  const bool = checkNotificationPermission();
  // console.log('bool',bool);

  const [notifications, setnotifications] = useState(bool);
  useEffect(() => {
    dispatch(getZones(184));

    checkNotificationPermission().then(ret => {
      setnotifications(ret);
    });
  }, []);
  useEffect(() => {
    AppState.addEventListener('change', _handleAppStateChange);

    // return () => AppState.removeEventListener("change", _handleAppStateChange);
  });

  const _handleAppStateChange = async nextAppState => {
    if (
      appState.current.match(/inactive|background/) &&
      nextAppState === 'active'
    ) {
      const bool = await checkNotificationPermission();

      setnotifications(bool);
    }
    appState.current = nextAppState;
    setActiveAppState(appState.current);
  };
  useEffect(() => {
    if (zones?.length > 0) {
      const selectedZone2 = zones.find(
        (item: any) => item.zone_id == state.shipping_zone,
      );
      setState(old => ({
        ...old,
        shipping_zoneName: selectedZone2?.name,
      }));
    }
  }, [zones]);
  const [shippingSearch, setShippingSearch] = useState('');
  const [filteredShippingZones, setFilteredShippingZones] = useState(zones);

  const searchShippingZonesFunction = (text: string) => {
    if (text) {
      const newFilteredZones = zones.filter(function (item: {name: string}) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredShippingZones(newFilteredZones);
      setShippingSearch(text);
    } else {
      setFilteredShippingZones(zones);
      setShippingSearch(text);
    }
  };
  return (
    <SafeView>
      <MainHeader title={t('Settings')} />
      <View style={styles.selectorsCon}>
        <Selector
          title={t('language')}
          subTitle={I18nManager.isRTL ? 'عربى' : 'English'}
          onPress={() => setPopUp(true)}
        />

        <Selector
          title={t('currency')}
          subTitle={selectedCurrency.title}
          onPress={() => setCurrencyPopUp(true)}
        />
        <Selector
          title={t('Delivery to')}
          subTitle={state.shipping_zoneName}
          onPress={() =>
            setState(old => ({
              ...old,
              ListShippingAddressZoneOpen: true,
            }))
          }
        />
        <Switcher
          title={t('notifications')}
          onValueChange={() => goToNotificationSetting()}
          value={notifications}
        />
      </View>

      <PopUp visible={popUp} onRequestClose={() => setPopUp(false)}>
        <View style={{paddingHorizontal: 16}}>
          <FlatList
            data={settingsData?.languages}
            keyExtractor={item => item.title}
            renderItem={({item}) => (
              <CheckBox
                style={{marginTop: 20}}
                title={item.name}
                onPress={() => {
                  changeLangFN(item.code);
                  if (item.dir == 'ltr') {
                    I18nManager.forceRTL(false);
                  } else {
                    I18nManager.forceRTL(true);
                  }
                }}
                checked={item.code == settingsData.language ? true : false}
              />
            )}
          />
        </View>
      </PopUp>

      <PopUp
        visible={currencyPopUp}
        onRequestClose={() => setCurrencyPopUp(false)}>
        <View style={{paddingHorizontal: 16}}>
          <FlatList
            data={currencies}
            keyExtractor={item => item.title}
            renderItem={({item}) => (
              <CheckBox
                style={{marginTop: 20}}
                title={item.title}
                onPress={() => {
                  setSelectedCurrency(item);
                  setCurrencyPopUp(false);
                }}
              />
            )}
          />
        </View>
      </PopUp>
      <PopUp
        visible={state.ListShippingAddressZoneOpen}
        onRequestClose={() =>
          setState(old => ({...old, ListShippingAddressZoneOpen: false}))
        }>
        <View>
          <MainInput
            style={{width: '94%', alignSelf: 'center', marginBottom: 10}}
            placeholder={t('Search')}
            value={shippingSearch}
            onChangeText={text => searchShippingZonesFunction(text)}
          />

          <FlatList
            contentContainerStyle={{paddingHorizontal: 16}}
            data={filteredShippingZones}
            keyExtractor={item => item.zone_id}
            renderItem={({item}) => (
              <CheckBox
                checked={item.zone_id == state.shipping_zone}
                title={item.name}
                onPress={() => {
                  dispatch(
                    setDeliveryTo(state.shipping_zone, () => {
                      setState(old => ({
                        ...old,
                        shipping_zone: item.zone_id,
                        shipping_zoneName: item.name,
                        ListShippingAddressZoneOpen: false,
                      }));
                    }),
                  );
                }}
              />
            )}
          />
        </View>
      </PopUp>
      <Pressable
        onPress={() => {
          Linking.openURL(`https://wa.me/${settingsData?.contact?.phone}`);
        }}
        style={{
          backgroundColor: '#25D366',
          height: PixelPerfect(50),
          width: PixelPerfect(50),
          borderRadius: PixelPerfect(50) / 2,
          position: 'absolute',
          bottom: PixelPerfect(20),
          left: PixelPerfect(20),
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 25,
        }}>
        <Whatsapp
          fill="#fff"
          height={PixelPerfect(25)}
          width={PixelPerfect(25)}
        />
      </Pressable>
    </SafeView>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  selectorsCon: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
});
