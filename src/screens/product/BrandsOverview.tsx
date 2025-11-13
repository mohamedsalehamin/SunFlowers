import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Image,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';

import MainHeader from '../../components/headers/MainHeader';
import Loader from '../../components/other/Loader';
import SafeView from '../../components/views/SafeView';
import {htmlEntities} from '../../constants/helpers';
import {
  getAllManufacturers,
  getSingleBrand,
  searchProducts,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
  phoneWidth,
} from '../../styles/stylesConstants';

import {SearchSolid, Whatsapp} from 'reactnative-line-awsome';

const BrandsOverview = () => {
  const {AllManufacturers, loader} = useSelector(
    (state: RootState) => state.productsReducer,
  );
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const navigation: any = useNavigation();

  const dispatch = useDispatch();
  const [check, setCheck] = useState(1);
  useEffect(() => {
    dispatch(getAllManufacturers(() => {}));
  }, []);
  const {allData} = useSelector((state: RootState) => state.productsReducer);

  const [search, setSearch] = useState(allData.search);
  const handleSearch = () => {
    if (search == '') {
      showMessage({
        type: 'danger',
        message: t('typeSomthing'),
      });
    } else {
      navigation.navigate('SearchScreen', {searchKeyword: search});
      dispatch(searchProducts(search));
    }
  };
  return (
    <SafeView>
      <MainHeader
        title={t('Brands')}
        onOtherIconPress={() => navigation.navigate('SearchScreen')}
        otherIcon={
          <SearchSolid
            fill={'#fff'}
            height={PixelPerfect(20)}
            width={PixelPerfect(20)}
          />
        }
      />

      {loader ? (
        <Loader />
      ) : (
        <View style={{paddingTop: PixelPerfect(12)}}>
          <FlatList
            // ListEmptyComponent={
            //   <View style={styles.noProdsCon}>
            //     <Text
            //       style={{
            //         fontFamily: Fonts.Regular,
            //         color: Colors.medGray,
            //       }}>
            //       لا يوجد ماركات لعرضها
            //     </Text>
            //   </View>
            // }
            initialNumToRender={10}
            numColumns={3}
            columnWrapperStyle={{justifyContent: 'space-between'}}
            contentContainerStyle={{
              width: phoneWidth,
              paddingBottom: phoneHeight / 2,
              paddingHorizontal: 16,
              paddingTop: PixelPerfect(20),
            }}
            data={AllManufacturers}
            keyExtractor={item => item.product_id}
            renderItem={({item}) => (
              <Pressable
                onPress={() => {
                  dispatch(getSingleBrand(item.manufacturer_id));
                  navigation.navigate('BrandOverview', {
                    manufacturer_id: item.manufacturer_id,
                  });
                }}
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginBottom: PixelPerfect(20),
                }}>
                <Image
                  source={{uri: item?.thumb}}
                  style={{
                    height: PixelPerfect(67),
                    width: PixelPerfect(104),
                    borderRadius: PixelPerfect(10),
                  }}
                />
                <Text
                  style={{
                    fontFamily: Fonts.Medium,
                    fontSize: PixelPerfect(13),
                    color: Colors.black,
                    marginTop: PixelPerfect(10),
                  }}>
                  {htmlEntities(item?.name)}
                </Text>
              </Pressable>
            )}
          />
        </View>
      )}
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

export default BrandsOverview;
