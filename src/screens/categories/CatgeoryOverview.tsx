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
import Selector from '../../components/touchables/Selector';
import FilterModal from '../../components/views/FilterModal';
import PopUp from '../../components/views/PopUp';
import SafeView from '../../components/views/SafeView';
import {htmlEntities} from '../../constants/helpers';
import {
  emptyOptions,
  fetchSingleCategoryByFilter,
  getProductReviews,
  getSecondaryCategory,
  getSingleCategory,
  getSingleProduct,
  loadCategoryNextPage,
  sortSingleCategory,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Colors,
  Fonts,
  phoneHeight,
  phoneWidth,
  PixelPerfect,
} from '../../styles/stylesConstants';

const CatgeoryOverview = () => {
  const {categoryProducts, loader, categoriesAllData, filtersData} =
    useSelector((state: RootState) => state.productsReducer);
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const {params}: any = useRoute();

  const [selectedCatg, setSelectedCatg] = useState(params.category_id);
  const [visible, setVisible] = useState({
    filter: false,
    sort: false,
    sortLabel: t('default'),
  });
  const navigation: any = useNavigation();

  const dispatch = useDispatch();
  const [check, setCheck] = useState(1);

  const handleSort = (
    checkNum: number,
    sortType: string,
    sortVal: string,
    label: string,
  ) => {
    dispatch(sortSingleCategory(params.category_id, sortType, sortVal));
    setCheck(checkNum);
    setVisible(old => ({...old, sort: false, sortLabel: label}));
  };

  const filtersArr = categoriesAllData?.filter_groups;

  const onEndReached = () => {
    console.log(categoriesAllData?.pagination);

    let pageNum = parseInt(categoriesAllData?.pagination?.page) + 1;
    dispatch(loadCategoryNextPage(params.category_id, pageNum));
  };

  return (
    <SafeView>
      <MainHeader
        title={htmlEntities(categoriesAllData?.heading_title)}
        onOtherIconPress={() => navigation.navigate('SearchScreen')}
        otherIcon={
          <SearchSolid
            height={PixelPerfect(20)}
            width={PixelPerfect(20)}
            fill="#fff"
          />
        }
      />

      {loader ? (
        <Loader />
      ) : (
        <View>
          <View style={styles.catgegoryCon}>
            <FlatList
              contentContainerStyle={{
                paddingHorizontal: 16,
                justifyContent: 'flex-start',
              }}
              horizontal
              showsHorizontalScrollIndicator={false}
              data={categoriesAllData?.categories}
              keyExtractor={(item: any) => item.category_id}
              renderItem={({item}) => (
                <Pressable
                  onPress={() => {
                    setSelectedCatg(item.category_id);
                    dispatch(getSecondaryCategory(item.category_id, true));
                  }}
                  style={[
                    styles.catgItem,
                    {
                      backgroundColor:
                        selectedCatg == item.category_id
                          ? Colors.black
                          : Colors.mainBack,
                      borderColor:
                        selectedCatg == item.category_id
                          ? Colors.black
                          : '#E1E1E1',
                      borderWidth: selectedCatg == item.category_id ? 0 : 1.5,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.catgTitle,
                      {
                        color:
                          selectedCatg == item.category_id
                            ? Colors.mainBack
                            : Colors.medGray,
                      },
                    ]}>
                    {item.name}
                  </Text>
                </Pressable>
              )}
            />
          </View>

          <FiltersCon
            // hasFilter={filtersArr?.length == 0 ? false : true}
            onFilterPress={() => setVisible(old => ({...old, filter: true}))}
            onSortPress={() => setVisible(old => ({...old, sort: true}))}
            hasArrow={false}
            hasFilter={false}
            sortLabel={visible.sortLabel}
            // oldSort={false}
          />
          <FilterModal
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
          </FilterModal>

          <FlatList
            ListEmptyComponent={
              <View style={styles.noProdsCon}>
                <Text
                  style={{
                    fontFamily: Fonts.Regular,
                  }}>
                  {categoriesAllData?.text_empty}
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
            data={categoryProducts}
            keyExtractor={item => item.product_id}
            renderItem={({item}) => (
              <ProductCard
                special={item.special}
                selectedItem={item.product_id}
                wishlist={item.wishlist}
                navItem={item}
                otherFunction={() => {
                  if (selectedCatg == params.category_id) {
                    dispatch(getSingleCategory(params.category_id, true));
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
              onPress={() => handleSort(1, 'sort_order', 'ASC', t('default'))}
              checked={check == 1 ? true : false}
              title={t('default')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(2, 'name', 'ASC', t('nameAToZ'))}
              checked={check == 2 ? true : false}
              title={t('nameAToZ')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(3, 'name', 'DESC', t('nameZToA'))}
              checked={check == 3 ? true : false}
              title={t('nameZToA')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(4, 'price', 'ASC', t('priceLow'))}
              checked={check == 4 ? true : false}
              title={t('priceLow')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(5, 'price', 'DESC', t('priceHight'))}
              checked={check == 5 ? true : false}
              title={t('priceHight')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(6, 'rating', 'ASC', t('hightRate'))}
              checked={check == 6 ? true : false}
              title={t('hightRate')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(7, 'rating', 'DESC', t('lowRate'))}
              checked={check == 7 ? true : false}
              title={t('lowRate')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(8, 'model', 'ASC', t('typeAToZ'))}
              checked={check == 8 ? true : false}
              title={t('typeAToZ')}
              style={styles.roundCheck}
            />
            <CheckBoxRound
              onPress={() => handleSort(9, 'model', 'DESC', t('typeZToA'))}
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
