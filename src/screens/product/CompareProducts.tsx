import React, {useEffect, useState} from 'react';
import {useTranslation} from 'react-i18next';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  I18nManager,
  Pressable,
} from 'react-native';
import SafeView from '../../components/views/SafeView';
import MainHeader from '../../components/headers/MainHeader';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';
import ProductCard from '../../components/cards/ProductCard';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../../store/store';
import {
  emptyOptions,
  getComparePage,
  getProductReviews,
  getSingleProduct,
  removeFromCompare,
} from '../../store/actions/productsActions';
import {useNavigation} from '@react-navigation/native';
const {isRTL} = I18nManager;
const Compare = () => {
  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const {compareProds} = useSelector(
    (state: RootState) => state.productsReducer,
  );

  useEffect(() => {
    dispatch(getComparePage());
  }, []);

  const [data, setData] = useState(compareProds);

  const handleSwitch = (prodID: any, wishlist: boolean) => {
    const newProds = data?.map((item: any) =>
      item.product_id == prodID ? {...item, wishlist: !wishlist} : item,
    );
    setData(newProds);
  };

  return (
    <SafeView style={styles.container}>
      <MainHeader title={t('productsCompare')} />

      <FlatList
        // style={{flex: 1}}
        horizontal={data.length === 0 ? false : true}
        contentContainerStyle={[
          styles.flatListContent,
          data.length === 0 && {
            justifyContent: 'center',
            alignItems: 'center',
            flex: 1,
          },
        ]}
        data={compareProds}
        keyExtractor={item => item.product_id}
        renderItem={({item}) => (
          <View style={styles.column}>
            <ProductCard
              special={item.special}
              otherFunction={() => dispatch(getFavorites())}
              wishlist={item.wishlist}
              imageURL={item.thumb}
              title={item.name}
              selectedItem={item.product_id}
              price={item.price}
              onPress={() => {
                dispatch(getSingleProduct(item.product_id, true));
                dispatch(emptyOptions());
                dispatch(getProductReviews(item.product_id));
                navigation.navigate('ProductOverview', item);
              }}
              // styleImageCont={{height: PixelPerfect(80)}}
              styleImage={{resizeMode: 'contain'}}
              styleTitle={{fontSize: PixelPerfect(11)}}
              stylePrice={{fontSize: PixelPerfect(12)}}
              style={{marginTop: PixelPerfect(20)}}
              label={
                I18nManager.isRTL
                  ? item.product_label_ar
                  : item.product_label_en
              }
              theItem={item}
              {...item}
            />

            <Text style={styles.mainTitle}>{t('Model')}</Text>
            <Text style={styles.subTitle}>{item.model || '---'}</Text>
            <Text style={styles.mainTitle}>{t('Manufacturer')}</Text>
            <Text style={styles.subTitle}>{item.manufacturer || '---'}</Text>
            <Text style={styles.mainTitle}>{t('Availability')}</Text>
            <Text style={styles.subTitle}>{item.availability || '---'}</Text>
            {item?.review_status && (
              <>
                <Text style={styles.mainTitle}>{t('status')}</Text>
                <Text style={styles.subTitle}>{item.reviews}</Text>
              </>
            )}
            <Text style={styles.mainTitle}>{t('Reviews')}</Text>
            <Text style={styles.subTitle}>{item.reviews}</Text>
            <Text style={styles.mainTitle}>{t('Weight')}</Text>
            <Text style={styles.subTitle}>{item.weight}</Text>
            <Text style={styles.mainTitle}>{t('text_dimension')}</Text>
            <Text style={styles.subTitle}>
              {item.length} x {item.width} x {item.height}
            </Text>
            <Pressable
              onPress={() => {
                dispatch(removeFromCompare(item.product_id));
              }}
              style={[
                // styles.heartButton,
                {
                  backgroundColor: Colors.red,
                  height: PixelPerfect(33),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: PixelPerfect(10),
                },
              ]}>
              <Text
                style={{
                  color: '#fff',
                  fontFamily: Fonts.Bold,
                  fontSize: PixelPerfect(12),
                }}>
                {t('Delete')}
              </Text>
            </Pressable>
          </View>
        )}
        // ListEmptyComponent={() => (
        //   <Text style={styles.emptyText}>{t('noProductsInCompare')}</Text>
        // )}
      />
    </SafeView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  mainTitle: {
    fontFamily: Fonts.Bold,
    fontSize: PixelPerfect(16),
    color: ColorWithOpacity(Colors.black, 0.5),
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  subTitle: {
    fontFamily: Fonts.Medium,
    fontSize: PixelPerfect(12),
    color: Colors.medGray,
    alignSelf: 'flex-start',
    flexWrap: 'wrap',
  },
  card: {
    // ...SharedStyles.shadow,
    height: PixelPerfect(420),
  },
  flatListContent: {
    paddingHorizontal: PixelPerfect(15),
  },
  column: {
    margin: 5,
  },

  emptyText: {
    fontSize: PixelPerfect(20),
    color: Colors.medGray,
    fontFamily: Fonts.Medium,
    // textAlign: 'center',
    // width: '100%',
    // flex: 1,
    backgroundColor: 'red',
  },
  sharedProdStyle: {
    marginRight: PixelPerfect(10),
  },
});

export default Compare;
