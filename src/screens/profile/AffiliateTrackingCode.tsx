import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import RoundSelector from '../../components/touchables/RoundSelector';
import MainInput from '../../components/inputs/MainInput';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';
import CheckBox from '../../components/touchables/CheckBox';
import ColoredButton from '../../components/touchables/ColoredButton';

import PopUp from '../../components/views/PopUp';
import {useNavigation, useRoute} from '@react-navigation/native';
import {axiosAPI} from '../../api/config';
import {GetCookie} from '../../constants/helpers';
import {showMessage} from 'react-native-flash-message';
import {getMyReturns} from '../../store/actions/accountActions';
import {useDispatch} from 'react-redux';
import {useKeyboard} from '../../hooks/useKeyboard';

const AffiliateTrackingCode = () => {
  const {params}: any = useRoute();
  const {navigate} = useNavigation();
  const dispatch = useDispatch();
  const [pupUp, setpupUp] = useState({
    reason: false,
  });

  const [code, setCode] = useState([]);

  const getTracking = async () => {
    const cookie = await GetCookie();
    const {data} = await axiosAPI.get(`/account/tracking&cookie=${cookie}`);
    setCode(data.code);
    setState(old => ({...old, code: data.code}));
  };

  useEffect(() => {
    getTracking();
  }, []);

  const [state, setState] = useState({
    code: '',
    product: '',
    link: '',
  });

  // Search Zones
  const [search, setSearch] = useState('');
  const [filteredZones, setFilteredZones] = useState([]);

  const searchZonesFunction = async (text: string) => {
    if (text) {
      const {data} = await axiosAPI.get(
        `/account/tracking/autocomplete&filter_name=${text}&tracking=${code}`,
      );
      setFilteredZones(data);
      setSearch(text);
    } else {
      setFilteredZones([]);
      setSearch(text);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: 100}}>
        <MainHeader title={t('Affiliate Tracking')} />
        <View style={styles.centred}>
          <Text
            style={{
              color: '#000',
              fontFamily: Fonts.Medium,
              textAlign: 'center',
              marginVertical: PixelPerfect(20),
              marginHorizontal: PixelPerfect(16),
            }}>
            {t(
              "To make sure you get paid for referrals you send to us we need to track the referral by placing a tracking code in the URL's linking to us. You can use the tools below to generate links to the Food Choice web site.",
            )}
          </Text>

          <MainInput
            value={state.code}
            placeholder={t('Your Tracking Code')}
            style={[styles.sharedInputs, styles.largeInput]}
            underlineColorAndroid="transparent"
            multiline={true}
            editable={false}
          />

          <RoundSelector
            onPress={() => setpupUp(old => ({...old, reason: true}))}
            styleTitle={{
              color: 'black',
              fontFamily: Fonts.Regular,
            }}
            style={styles.sharedSelectors}
            title={t('Tracking Link Generator')}
            iconColor={'#B7B7B7'}
          />
          <MainInput
            value={state.link}
            placeholder={t('Tracking Link')}
            style={[styles.sharedInputs, styles.largeInput]}
            underlineColorAndroid="transparent"
            multiline={true}
          />

          <ColoredButton
            title={t('continue')}
            onPress={() => navigate('MyProfile')}
          />

          <PopUp
            visible={pupUp.reason}
            onRequestClose={() => setpupUp(old => ({...old, reason: false}))}>
            <View>
              <MainInput
                style={{width: '94%', alignSelf: 'center', marginBottom: 10}}
                placeholder={t('Search')}
                value={search}
                onChangeText={text => searchZonesFunction(text)}
              />

              <FlatList
                contentContainerStyle={{paddingHorizontal: 16}}
                data={filteredZones}
                keyExtractor={item => item.zone_id}
                renderItem={({item}) => (
                  <CheckBox
                    title={item.name}
                    onPress={() => {
                      setState(old => ({...old, link: item.link}));
                      setpupUp(old => ({...old, reason: false}));
                    }}
                  />
                )}
              />
            </View>
          </PopUp>
        </View>
      </ScrollView>
    </SafeView>
  );
};

export default AffiliateTrackingCode;

const styles = StyleSheet.create({
  centred: {
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sharedInputs: {
    marginBottom: 10,
  },
  sharedSelectors: {
    backgroundColor: Colors.mainBack,
    marginBottom: 10,
    height: 50,
  },
  selectCountryText: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    textAlign: 'center',
  },
  largeInput: {
    height: 100,
    borderRadius: 20,
    justifyContent: 'flex-start',
    alignItems: 'baseline',
  },
});
