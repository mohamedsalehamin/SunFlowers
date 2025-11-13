import {FlatList, Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {t} from 'i18next';
import MainInput from '../../components/inputs/MainInput';
import ColoredButton from '../../components/touchables/ColoredButton';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import RoundSelector from '../../components/touchables/RoundSelector';
import {getZones} from '../../store/actions/accountActions';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import PopUp from '../../components/views/PopUp';
import CheckBox from '../../components/touchables/CheckBox';
import {setDeliveryTo} from '../../store/actions/authActions';

const SelectedZoneScreen = ({navigation}) => {
  const dispatch = useDispatch();
  const {zones} = useSelector((state: RootState) => state.accountReducer);
  const {zoneSet, isSignedIn} = useSelector(
    (state: RootState) => state.authReducer,
  );
  const [shippingSearch, setShippingSearch] = useState('');
  const [filteredShippingZones, setFilteredShippingZones] = useState(zones);

  const [state, setState] = useState({
    ListShippingAddressZoneOpen: false,
    shipping_zone: 4241,
    shipping_zoneName: '',
  });
  useEffect(() => {
    setTimeout(() => {
      dispatch(getZones(184));
    }, 1000);
  }, []);
  useEffect(() => {
    if (zones?.length > 0) {
      const selectedZone2 = zones[0];

      setState(old => ({
        ...old,
        shipping_zoneName: selectedZone2?.name,
      }));
      setFilteredShippingZones(zones);
    }
  }, [zones]);
  useEffect(() => {
    if (zoneSet) {
      if (isSignedIn) {
        navigation.navigate('HomeScreen');
      } else {
        navigation.navigate('LoginScreen');
      }
    }
  }, [zoneSet]);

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
    <SafeView style={{backgroundColor: Colors.mainColor}}>
      <View style={styles.centerView}>
        <Image
          source={require('../../assets/main/logo3.png')}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.loginText}>{t('Delivery to')}</Text>

        <RoundSelector
          title={state.shipping_zoneName}
          onPress={() =>
            setState(old => ({
              ...old,
              ListShippingAddressZoneOpen: true,
            }))
          }
          styleTitle={{
            fontFamily: Fonts.Regular,
            color: Colors.secondColor,
          }}
          style={styles.sharedSelectors}
          iconColor={Colors.secondColor}
        />
        <ColoredButton
          title={t('enter')}
          style={styles.button}
          styleTitle={{color: Colors.mainColor}}
          onPress={() => {
            dispatch(
              setDeliveryTo(state.shipping_zone, () => {
                navigation.navigate('LoginScreen');
              }),
            );
          }}
        />
      </View>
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
                  setState(old => ({
                    ...old,
                    shipping_zone: item.zone_id,
                    shipping_zoneName: item.name,
                    ListShippingAddressZoneOpen: false,
                  }));
                }}
              />
            )}
          />
        </View>
      </PopUp>
    </SafeView>
  );
};

export default SelectedZoneScreen;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingTop: 39,
  },
  logo: {
    marginBottom: PixelPerfect(35),
    height: PixelPerfect(157),
    width: PixelPerfect(106),
    marginTop: PixelPerfect(50),
  },
  loginText: {
    color: Colors.secondColor,
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Bold,
    marginBottom: PixelPerfect(21),
  },
  input: {
    marginBottom: 10,
    paddingLeft: 25,
  },
  button: {
    marginTop: 10,
    backgroundColor: Colors.secondColor,
  },
  sharedSelectors: {
    marginBottom: 10,
    backgroundColor: '#425B57',
  },
});
