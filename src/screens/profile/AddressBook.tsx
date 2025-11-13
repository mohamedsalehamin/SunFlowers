import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect} from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {PlusIcon} from '../../assets/svg/icons';
import AddressCard from '../../components/cards/AddressCard';
import MainHeader from '../../components/headers/MainHeader';
import Loader from '../../components/other/Loader';
import SafeView from '../../components/views/SafeView';
import {deleteAddress, getAddresses} from '../../store/actions/accountActions';
import {RootState} from '../../store/store';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {Whatsapp} from 'reactnative-line-awsome';

const AddressBook = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const {addresses, loader} = useSelector(
    (state: RootState) => state.accountReducer,
  );
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  console.log(addresses);

  useEffect(() => {
    dispatch(getAddresses());
  }, []);

  return (
    <SafeView>
      <MainHeader
        title={t('bookAddresses')}
        otherIcon={<PlusIcon color={'#fff'} />}
        onOtherIconPress={() => navigation.navigate('AddAddress')}
      />
      <View style={styles.centerView}>
        {addresses.length == 0 && loader && <Loader />}
        {addresses.length == 0 && !loader && (
          <Text style={styles.textNoAddressess}>{t('noAddressess')}</Text>
        )}

        {addresses.length != 0 && (
          <FlatList
            contentContainerStyle={{paddingBottom: PixelPerfect(60)}}
            showsVerticalScrollIndicator={false}
            data={addresses}
            keyExtractor={item => item.address_id}
            renderItem={({item}) => (
              <AddressCard
                title={`${item.firstname} ${item.lastname}, ${item.address_1} - ${item.zone}, ${item.city}, ${item.country}`}
                onDeletePress={() => dispatch(deleteAddress(item.address_id))}
                onEditAddress={() => navigation.navigate('AddAddress', item)}
              />
            )}
          />
        )}
      </View>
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

export default AddressBook;

const styles = StyleSheet.create({
  centerView: {
    paddingHorizontal: 16,
    paddingTop: 7,
    flex: 1,
  },
  textNoAddressess: {
    alignSelf: 'center',
    color: Colors.mainColor,
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Medium,
    marginTop: 20,
  },
});
