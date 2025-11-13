//  Note >> This screen to add address and Update address too.

import {useNavigation, useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import {axiosAPI} from '../../api/config';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import CheckBox from '../../components/touchables/CheckBox';
import ColoredButton from '../../components/touchables/ColoredButton';
import RoundSelector from '../../components/touchables/RoundSelector';
import PopUp from '../../components/views/PopUp';
import SafeView from '../../components/views/SafeView';
import {GetCookie} from '../../constants/helpers';
import {useKeyboard} from '../../hooks/useKeyboard';
import {getAddressessList} from '../../store/actions/CheckoutActions';
import {
  addAddress,
  getAddresses,
  getZones,
  updateAddress,
} from '../../store/actions/accountActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  ColorWithOpacity,
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
} from '../../styles/stylesConstants';

const AddAddress = () => {
  const dispatch = useDispatch();

  const {params}: any = useRoute();
  const navigation: any = useNavigation();

  const [pupUp, setpupUp] = useState({
    country: false,
    zone: false,
  });

  const {countries, settingsData} = useSelector(
    (state: RootState) => state.authReducer,
  );
  const {zones} = useSelector((state: RootState) => state.accountReducer);

  const getAddress = async () => {
    const cookie = await GetCookie();

    const {data} = await axiosAPI.get(
      `account/address/edit&address_id=${params.address_id}&cookie=${cookie}`,
    );

    setState(old => ({
      ...old,
      zone_id: data.zone_id,
      country_id: data.country_id,
    }));
  };

  //  Note >> This screen to add address and Update address too.  params if want to update address
  const [state, setState] = useState({
    firstname: params?.firstname ? params.firstname : '',
    lastname: params?.lastname ? params.lastname : '',
    address_1: params?.address_1 ? params.address_1 : '',
    address_2: params?.address_2 ? params.address_2 : '',
    city: params?.city ? params.city : '',
    country_id: params?.country_id ?? 184,
    zone_id: params?.zone_id ? params?.zone_id : '',
    default: params?.default ? params.default : '0',
    loader: false,
  });

  const selectedCountry = countries?.find((item: any) => {
    return item.country_id == state.country_id;
  });

  const selectedZone = zones?.find((item: any) => {
    return item.zone_id == state.zone_id;
  });

  const [names, setNames] = useState({
    countryName: t('Country'),
    zoneName: t('regionProvince'),
    // countryName: params?.country ? params.country : t('Country'),
    // zoneName: params?.zone ? params.zone : t('regionProvince'),
  });

  useEffect(() => {
    dispatch(getZones(state.country_id));
    getAddress();
  }, []);

  useEffect(() => {
    dispatch(getZones(state.country_id));
  }, [state.country_id]);

  const sharedCallBack = () => {
    dispatch(getAddresses());
    dispatch(getAddressessList());
    setState(old => ({...old, loader: false}));
    navigation.goBack();
  };

  const addOrEditAddress = () => {
    setState(old => ({...old, loader: true}));
    try {
      if (params?.firstname) {
        dispatch(
          updateAddress(
            state,
            params.address_id,
            success => success && sharedCallBack(),
          ),
        );
      } else {
        dispatch(addAddress(state, success => success && sharedCallBack()));
      }
    } catch (error) {
      console.log('err');
    }
  };

  // Search
  // Search Zones
  const [search, setSearch] = useState('');
  const [filteredZones, setFilteredZones] = useState(zones);

  const searchZonesFunction = (text: string) => {
    if (text) {
      const newFilteredZones = zones.filter(function (item: {name: string}) {
        const itemData = item.name ? item.name.toUpperCase() : ''.toUpperCase();
        const textData = text.toUpperCase();
        return itemData.indexOf(textData) > -1;
      });
      setFilteredZones(newFilteredZones);
      setSearch(text);
    } else {
      setFilteredZones(zones);
      setSearch(text);
    }
  };

  const isKeyboardVisible = useKeyboard();
  return (
    <SafeView>
      <ScrollView
        contentContainerStyle={
          isKeyboardVisible && {paddingBottom: phoneHeight / 2}
        }>
        <MainHeader title={params ? t('Edit') : t('addAddress')} />
        <View style={styles.centred}>
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('firstName')}</Text>
          </View>
          <MainInput
            style={styles.sharedInputs}
            value={state.firstname}
            onChangeText={text => setState(old => ({...old, firstname: text}))}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('lastName')}</Text>
          </View>
          <MainInput
            style={styles.sharedInputs}
            value={state.lastname}
            onChangeText={text => setState(old => ({...old, lastname: text}))}
          />
          {/* <View style={styles.titleCon}>
            <Text style={styles.title}>{t('confirmNewPass')}</Text>
          </View>
          <RoundSelector
            // onPress={() => setpupUp(old => ({...old, country: true}))}
            styleTitle={{
              color:
                state.country_id == 0
                  ? ColorWithOpacity('#0D0E10', 0.5)
                  : 'black',
              fontFamily: Fonts.Regular,
            }}
            style={styles.sharedSelectors}
            title={
              state?.country_id != 0 ? selectedCountry?.name : names.countryName
            }
            iconColor={'#B7B7B7'}
          /> */}
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('regionProvince')}</Text>
          </View>
          <RoundSelector
            title={state?.zone_id != 0 ? selectedZone?.name : names.zoneName}
            onPress={() => setpupUp(old => ({...old, zone: true}))}
            styleTitle={{
              color:
                state.zone_id == 0 ? ColorWithOpacity('#0D0E10', 0.5) : 'black',
              fontFamily: Fonts.Regular,
            }}
            style={styles.sharedSelectors}
            iconColor={'#B7B7B7'}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('city')}</Text>
          </View>
          <MainInput
            style={styles.sharedInputs}
            value={state.city}
            onChangeText={text => setState(old => ({...old, city: text}))}
          />
          {/* <MainInput
            style={styles.sharedInputs}

            value={state.address_2}
            onChangeText={text => setState(old => ({...old, address_2: text}))}
          /> */}
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('Detailed address')}</Text>
          </View>
          <MainInput
            style={styles.sharedInputs}
            value={state.address_1}
            onChangeText={text => setState(old => ({...old, address_1: text}))}
          />
          <CheckBox
            title={t('setAsDefault')}
            checked={state.default == '0' ? false : true}
            style={{marginTop: 10, marginBottom: 30}}
            onPress={() => {
              if (state.default == '0') {
                setState(old => ({...old, default: '1'}));
              } else {
                setState(old => ({...old, default: '0'}));
              }
            }}
          />
          <ColoredButton
            title={t('save')}
            onPress={addOrEditAddress}
            loading={state.loader}
            disable={state.loader}
          />

          <PopUp
            visible={pupUp.country}
            onRequestClose={() => setpupUp(old => ({...old, country: false}))}>
            <FlatList
              contentContainerStyle={{paddingHorizontal: 16}}
              data={countries}
              keyExtractor={item => item.country_id}
              renderItem={({item}) => (
                <CheckBox
                  checked={item.country_id == state.country_id}
                  title={item.name}
                  onPress={() => {
                    setState(old => ({...old, country_id: item.country_id}));
                    setNames(old => ({...old, countryName: item.name}));
                    setpupUp(old => ({...old, country: false}));
                  }}
                />
              )}
            />
          </PopUp>

          <PopUp
            visible={pupUp.zone}
            onRequestClose={() => setpupUp(old => ({...old, zone: false}))}>
            {state.country_id == 0 ? (
              <Text style={styles.selectCountryText}>{t('selectCountry')}</Text>
            ) : (
              <View>
                <MainInput
                  style={{width: '94%', alignSelf: 'center', marginBottom: 10}}
                  value={search}
                  onChangeText={text => searchZonesFunction(text)}
                />

                <FlatList
                  contentContainerStyle={{paddingHorizontal: 16}}
                  data={filteredZones}
                  keyExtractor={item => item.zone_id}
                  renderItem={({item}) => (
                    <CheckBox
                      checked={item.zone_id == state.zone_id}
                      title={item.name}
                      onPress={() => {
                        setState(old => ({...old, zone_id: item.zone_id}));
                        setNames(old => ({...old, zoneName: item.name}));
                        setpupUp(old => ({...old, zone: false}));
                      }}
                    />
                  )}
                />
              </View>
            )}
          </PopUp>
        </View>
      </ScrollView>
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

export default AddAddress;

const styles = StyleSheet.create({
  centred: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sharedInputs: {
    marginBottom: 10,
  },
  sharedSelectors: {
    marginBottom: 10,
  },
  selectCountryText: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  titleCon: {
    paddingHorizontal: 25,
    width: '100%',
    marginTop: 10,
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginBottom: 8,
    ...SharedStyles.textAlign,
  },
});
