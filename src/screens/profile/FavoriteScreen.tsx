import {t} from 'i18next';
import React, {useEffect} from 'react';
import {
  FlatList,
  I18nManager,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import ProductCard from '../../components/cards/ProductCard';
import MainHeader from '../../components/headers/MainHeader';
import SafeView from '../../components/views/SafeView';
import {getFavorites} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Fonts,
  phoneHeight,
  phoneWidth,
  PixelPerfect,
} from '../../styles/stylesConstants';

const FavoriteScreen = () => {
  const {favorites} = useSelector((state: RootState) => state.productsReducer);
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getFavorites());
  }, []);

  return (
    <SafeView>
      <MainHeader title={t('WishList')} />
      <FlatList
        contentContainerStyle={{
          width: phoneWidth,
          paddingBottom: phoneHeight / 4,
          paddingHorizontal: 10,
          marginTop: 10,
        }}
        data={favorites}
        keyExtractor={item => item.product_id}
        columnWrapperStyle={{justifyContent: 'space-between'}}
        renderItem={({item}) => (
          <ProductCard
            special={item.special}
            otherFunction={() => dispatch(getFavorites())}
            wishlist={true}
            imageURL={item.thumb}
            title={item.name}
            selectedItem={item.product_id}
            price={item.price}
            // styleImageCont={{height: PixelPerfect(310)}}
            style={{marginTop: PixelPerfect(20), width: '49%'}}
            label={
              I18nManager.isRTL ? item.product_label_ar : item.product_label_en
            }
            theItem={item}
            {...item}
          />
        )}
        ListEmptyComponent={
          <View style={styles.noProdsCon}>
            <Text
              style={{
                fontFamily: Fonts.Regular,
              }}>
              {t('no products found in Favorites')}
            </Text>
          </View>
        }
        numColumns={2}
      />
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

export default FavoriteScreen;

const styles = StyleSheet.create({
  noProdsCon: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: '20%',
    marginBottom: 20,
  },
});
