import {useNavigation, useRoute} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useState} from 'react';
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
import {SearchSolid, Whatsapp} from 'reactnative-line-awsome';
import {XIcon} from '../../assets/svg/icons';
import ProductCard from '../../components/cards/ProductCard';
import MainHeader from '../../components/headers/MainHeader';
import Loader from '../../components/other/Loader';
import CheckBoxRound from '../../components/touchables/CheckBoxRound';
import FiltersCon from '../../components/touchables/FiltersCon';
import PopUp from '../../components/views/PopUp';
import SafeView from '../../components/views/SafeView';
import {htmlEntities} from '../../constants/helpers';
import {
  emptyOptions,
  getProductReviews,
  getSecondaryCategory,
  getSingleCategory,
  getSingleProduct,
  loadBrandNextPage,
  sortSingleBrand,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
  phoneWidth,
} from '../../styles/stylesConstants';

const CatgeoryOverview = () => {
  const {BrandProducts, loader, BrandAllData, filtersData} = useSelector(
    (state: RootState) => state.productsReducer,
  );
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const {params}: any = useRoute();

  const [selectedCatg, setSelectedCatg] = useState(params.manufacturer_id);
  const [visible, setVisible] = useState({
    filter: false,
    sort: false,
  });
  const navigation: any = useNavigation();

  const dispatch = useDispatch();
  const [check, setCheck] = useState(1);

  const handleSort = (checkNum: number, sortType: string, sortVal: string) => {
    dispatch(sortSingleBrand(params.manufacturer_id, sortType, sortVal));
    setCheck(checkNum);
    setVisible(old => ({...old, sort: false}));
  };

  const filtersArr = BrandAllData?.filter_groups;

  const onEndReached = () => {
    let pageNum = parseInt(BrandAllData?.pagination?.page) + 1;
    dispatch(loadBrandNextPage(params.manufacturer_id, pageNum));
  };

  return (
    <SafeView>
      <MainHeader
        title={htmlEntities(BrandAllData?.heading_title)}
        onOtherIconPress={() => navigation.navigate('VoiceSearch')}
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
          <FiltersCon
            hasFilter={filtersArr?.length == 0 ? false : true}
            onFilterPress={() => setVisible(old => ({...old, filter: true}))}
            onSortPress={() => setVisible(old => ({...old, sort: true}))}
            hasArrow={false}
            hasFilter={false}
          />
          {/* <FilterModal
            visible={visible.filter}
            onClose={() => setVisible(old => ({...old, filter: false}))}
            onRequestClose={() => setVisible(old => ({...old, filter: false}))}
            onFilterPress={() => {
              console.log(filtersData);

              dispatch(fetchSingleCategoryByFilter(82, filtersData));
            }}>
            {filtersArr?.map((item: any, index: number) => (
              <Selector
                key={index}
                title={item.name}
                choices={item.filter}
                onPress={() => {
                  console.log(item.filter);
                }}
              />
            ))}
          </FilterModal> */}

          <FlatList
            ListEmptyComponent={
              <View style={styles.noProdsCon}>
                <Text
                  style={{
                    fontFamily: Fonts.Regular,
                  }}>
                  {BrandAllData?.text_empty}
                </Text>
              </View>
            }
            onEndReached={onEndReached}
            onEndReachedThreshold={0.01}
            initialNumToRender={10}
            numColumns={2}
            columnWrapperStyle={{justifyContent: 'space-between'}}
            contentContainerStyle={{
              width: phoneWidth,
              paddingBottom: phoneHeight / 2,
              paddingHorizontal: 16,
              paddingTop: PixelPerfect(20),
            }}
            data={BrandProducts}
            keyExtractor={item => item.product_id}
            renderItem={({item}) => (
              <ProductCard
                special={item.special}
                selectedItem={item.product_id}
                wishlist={item.wishlist}
                navItem={item}
                otherFunction={() => {
                  if (selectedCatg == params.manufacturer_id) {
                    dispatch(getSingleCategory(params.manufacturer_id, true));
                  } else {
                    dispatch(getSecondaryCategory(selectedCatg, true));
                  }
                }}
                onPress={() => {
                  dispatch(getSingleProduct(item.product_id, true));
                  dispatch(emptyOptions());
                  dispatch(getProductReviews(item.product_id));
                  navigation.navigate('ProductOverview', item);
                }}
                title={item.name}
                imageURL={item.thumb}
                price={item.price}
                style={styles.productCard}
                label={
                  I18nManager.isRTL
                    ? item.product_label_ar
                    : item.product_label_en
                }
                theItem={item}
                {...item}
              />
            )}
          />
        </View>
      )}
      {
        <PopUp
          visible={visible.sort}
          onRequestClose={() => setVisible(old => ({...old, sort: false}))}>
          <View style={styles.titleCon}>
            <View style={{flex: 1, alignItems: 'flex-start', height: 30}}>
              <Text style={styles.title}>{t('SortBy')}</Text>
            </View>
            <Pressable
              style={{padding: 10}}
              onPress={() => setVisible(old => ({...old, sort: false}))}>
              <XIcon />
            </Pressable>
          </View>

          <View style={{paddingHorizontal: 24, marginTop: 14}}>
            <CheckBoxRound
              onPress={() => handleSort(1, 'sort_order', 'ASC')}
              checked={check == 1 ? true : false}
              title={t('default')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(2, 'name', 'ASC')}
              checked={check == 2 ? true : false}
              title={t('nameAToZ')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(3, 'name', 'DESC')}
              checked={check == 3 ? true : false}
              title={t('nameZToA')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(4, 'price', 'ASC')}
              checked={check == 4 ? true : false}
              title={t('priceLow')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(5, 'price', 'DESC')}
              checked={check == 5 ? true : false}
              title={t('priceHight')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(6, 'rating', 'ASC')}
              checked={check == 6 ? true : false}
              title={t('hightRate')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(7, 'rating', 'DESC')}
              checked={check == 7 ? true : false}
              title={t('lowRate')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(8, 'model', 'ASC')}
              checked={check == 8 ? true : false}
              title={t('typeAToZ')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(9, 'model', 'DESC')}
              checked={check == 9 ? true : false}
              title={t('typeZToA')}
              style={styles.roundCheck}
            />
          </View>
        </PopUp>
      }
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

export default CatgeoryOverview;

const styles = StyleSheet.create({
  catgegoryCon: {
    paddingVertical: 12,
  },
  catgItem: {
    paddingVertical: PixelPerfect(5),
    paddingHorizontal: PixelPerfect(17),
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: PixelPerfect(20),
    marginRight: 6,
  },
  catgTitle: {
    fontSize: PixelPerfect(12),
    fontFamily: Fonts.Regular,
  },
  titleCon: {
    paddingRight: 14,
    paddingLeft: 24,
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    fontFamily: Fonts.SemiBold,
    fontSize: PixelPerfect(18),
    color: Colors.black,
  },
  roundCheck: {
    marginVertical: 5,
  },
  productCard: {
    width: '48%',
    marginTop: 10,
  },
  emptyText: {
    fontSize: PixelPerfect(30),
    color: Colors.medGray,
    fontFamily: Fonts.Medium,
    marginVertical: 13,
    marginHorizontal: 16,
    textAlign: 'center',
  },
  noProdsCon: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: '20%',
    marginBottom: 20,
  },
});
