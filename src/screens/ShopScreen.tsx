import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useCallback, useEffect, useState} from 'react';
import {
  FlatList,
  I18nManager,
  Image,
  Linking,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import LogoHeader from '../components/headers/LogoHeader';
import ColoredButton from '../components/touchables/ColoredButton';
import ProfileSection from '../components/touchables/ProfileSection';
import CustomAlert from '../components/views/CustomAlert';
import SafeView from '../components/views/SafeView';
import {htmlEntities, onShareFN} from '../constants/helpers';
import DeleteAccountContent from '../content/DeleteAccount';
import {logOut} from '../store/actions/authActions';
import {
  getAboutUsPage,
  getPrivacyPage,
  getReturnPolicyPage,
  getShipingDliveryPage,
} from '../store/actions/initActions';
import {RootState} from '../store/store';
import {
  Colors,
  Fonts,
  PixelPerfect,
  phoneHeight,
} from '../styles/stylesConstants';
import Loader from '../components/other/Loader';
import {
  emptyOptions,
  getAllCategories,
  getAllManufacturers,
  getAllProducts,
  getAllProductsNextPage,
  getAllSpecials,
  getAllSpecialsNextPage,
  getFavorites,
  getProductReviews,
  getSingleBrand,
  getSingleCategory,
  getSingleProduct,
} from '../store/actions/productsActions';
import ProductCard from '../components/cards/ProductCard';

const ShopScreen = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const [state, setstate] = useState({
    loader: true,
    selectedTab: 'item',
  });

  const {
    AllProducts,
    AllProductsData,
    AllSpecials,
    AllSpecialsData,
    AllManufacturers,
    AllCategories,
  } = useSelector((state: RootState) => state.productsReducer);
  useEffect(() => {
    dispatch(
      getAllProducts(() => {
        setstate(old => ({...old, loader: false}));
      }),
    );
  }, []);
  const onEndReachedAllProducts = () => {
    let pageNum = parseInt(AllProductsData?.pagination?.page) + 1;
    dispatch(getAllProductsNextPage(pageNum));
  };
  const onEndReachedAllSpecials = () => {
    let pageNum = parseInt(AllSpecialsData?.pagination?.page) + 1;
    dispatch(getAllSpecialsNextPage(pageNum));
  };

  return (
    <SafeView>
      <LogoHeader />
      <View style={{flex: 1, flexDirection: 'row'}}>
        <View style={styles.tabsContainer}>
          <Pressable
            onPress={() => {
              setstate(old => ({...old, selectedTab: 'item'}));
            }}>
            <Text
              style={[
                styles.tabText,
                state.selectedTab == 'item' && styles.tabTextActive,
              ]}>
              {t('By Item')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setstate(old => ({...old, loader: true}));
              dispatch(
                getAllSpecials(() => {
                  setstate(old => ({
                    ...old,
                    selectedTab: 'deal',
                    loader: false,
                  }));
                }),
              );
            }}>
            <Text
              style={[
                styles.tabText,
                state.selectedTab == 'deal' && styles.tabTextActive,
              ]}>
              {t('By Deal')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setstate(old => ({...old, loader: true}));
              dispatch(
                getAllCategories(() => {
                  setstate(old => ({
                    ...old,
                    selectedTab: 'category',
                    loader: false,
                  }));
                }),
              );
            }}>
            <Text
              style={[
                styles.tabText,
                state.selectedTab == 'category' && styles.tabTextActive,
              ]}>
              {t('By Category')}
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {
              setstate(old => ({...old, loader: true}));
              dispatch(
                getAllManufacturers(() => {
                  setstate(old => ({
                    ...old,
                    selectedTab: 'brand',
                    loader: false,
                  }));
                }),
              );
            }}>
            <Text
              style={[
                styles.tabText,
                state.selectedTab == 'brand' && styles.tabTextActive,
              ]}>
              {t('By Brand')}
            </Text>
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            paddingHorizontal: PixelPerfect(10),
            paddingBottom: 115,
          }}>
          {state.loader ? (
            <Loader />
          ) : (
            <>
              {state.selectedTab == 'item' && (
                <FlatList
                  style={{flex: 1}}
                  contentContainerStyle={styles.flatListContent}
                  data={AllProducts}
                  keyExtractor={item => item.product_id}
                  columnWrapperStyle={{justifyContent: 'space-between'}}
                  showsVerticalScrollIndicator={false}
                  onEndReached={onEndReachedAllProducts}
                  renderItem={({item}) => (
                    <ProductCard
                      special={item.special}
                      stylePriceContainer={{height: PixelPerfect(58.5)}}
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
                      styleImageCont={{height: PixelPerfect(80)}}
                      styleImage={{resizeMode: 'contain'}}
                      styleTitle={{fontSize: PixelPerfect(11)}}
                      stylePrice={{fontSize: PixelPerfect(12)}}
                      style={{marginTop: PixelPerfect(20), width: '49%'}}
                      label={
                        I18nManager.isRTL
                          ? item.product_label_ar
                          : item.product_label_en
                      }
                      theItem={item}
                      {...item}
                    />
                  )}
                  numColumns={2}
                />
              )}
              {state.selectedTab == 'deal' && (
                <FlatList
                  style={{flex: 1}}
                  contentContainerStyle={styles.flatListContent}
                  data={AllSpecials}
                  keyExtractor={item => item.product_id}
                  columnWrapperStyle={{justifyContent: 'space-between'}}
                  showsVerticalScrollIndicator={false}
                  renderItem={({item}) => (
                    <ProductCard
                      special={item.special}
                      otherFunction={() => dispatch(getFavorites())}
                      onPress={() => {
                        dispatch(getSingleProduct(item.product_id, true));
                        dispatch(emptyOptions());
                        dispatch(getProductReviews(item.product_id));
                        navigation.navigate('ProductOverview', item);
                      }}
                      wishlist={item.wishlist}
                      imageURL={item.thumb}
                      title={item.name}
                      selectedItem={item.product_id}
                      price={item.price}
                      styleImageCont={{height: PixelPerfect(80)}}
                      styleImage={{resizeMode: 'contain'}}
                      styleTitle={{fontSize: PixelPerfect(12)}}
                      stylePrice={{fontSize: PixelPerfect(12)}}
                      style={{marginTop: PixelPerfect(20), width: '49%'}}
                      label={
                        I18nManager.isRTL
                          ? item.product_label_ar
                          : item.product_label_en
                      }
                      theItem={item}
                      {...item}
                    />
                  )}
                  numColumns={2}
                />
              )}
              {state.selectedTab == 'category' && (
                <FlatList
                  style={{flex: 1}}
                  data={AllCategories}
                  keyExtractor={item => item.product_id}
                  columnWrapperStyle={{
                    justifyContent: 'space-between',
                    marginBottom: PixelPerfect(10),
                  }}
                  showsVerticalScrollIndicator={false}
                  onEndReached={onEndReachedAllSpecials}
                  renderItem={({item, key}) => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          dispatch(getSingleCategory(item.category_id));
                          navigation.navigate('CatgeoryOverview', {
                            category_id: item.category_id,
                          });
                        }}
                        style={{
                          marginHorizontal: PixelPerfect(5),
                        }}>
                        <View
                          style={{
                            borderWidth: PixelPerfect(2),
                            borderColor: '#fff',
                            borderRadius: PixelPerfect(15),
                            padding: PixelPerfect(5),
                          }}>
                          <Image
                            source={{uri: item.thumb}}
                            style={{
                              height: PixelPerfect(105),
                              width: PixelPerfect(105),
                              borderRadius: PixelPerfect(15),
                            }}
                          />
                        </View>
                        <Text
                          style={{
                            color: '#000',
                            textAlign: 'center',
                            marginTop: PixelPerfect(5),
                            fontSize: PixelPerfect(12),
                            fontFamily: Fonts.Regular,
                          }}>
                          {htmlEntities(item?.name)}
                        </Text>
                      </TouchableOpacity>
                    );
                  }}
                  numColumns={2}
                />
              )}
              {state.selectedTab == 'brand' && (
                <FlatList
                  style={{flex: 1}}
                  data={AllManufacturers}
                  keyExtractor={item => item.product_id}
                  columnWrapperStyle={{
                    justifyContent: 'space-between',
                    marginBottom: PixelPerfect(10),
                  }}
                  showsVerticalScrollIndicator={false}
                  onEndReached={onEndReachedAllSpecials}
                  renderItem={({item, key}) => {
                    return (
                      <Pressable
                        key={key}
                        style={{
                          height: PixelPerfect(65),
                          width: PixelPerfect(65),
                          backgroundColor: '#F7F7F7',
                        }}
                        onPress={() => {
                          dispatch(getSingleBrand(item.manufacturer_id));
                          navigation.navigate('BrandOverview', {
                            manufacturer_id: item.manufacturer_id,
                          });
                        }}
                        style={{
                          marginHorizontal: PixelPerfect(5),
                        }}>
                        <View
                          style={{
                            backgroundColor: 'green',
                            height: PixelPerfect(80),
                            width: PixelPerfect(80),
                            backgroundColor: '#F7F7F7',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}>
                          <Image
                            source={{uri: item.thumb}}
                            style={{
                              height: PixelPerfect(70),
                              width: PixelPerfect(70),
                            }}
                          />
                        </View>
                      </Pressable>
                    );
                  }}
                  numColumns={3}
                />
              )}
            </>
          )}
        </View>
      </View>
    </SafeView>
  );
};

export default ShopScreen;

const styles = StyleSheet.create({
  tabsContainer: {
    width: PixelPerfect(125),
    backgroundColor: '#F7F7F7',
    // flex: 1,
  },
  tabText: {
    color: '#939393',
    fontSize: PixelPerfect(12),
    fontFamily: Fonts.SemiBold,
    textAlign: 'center',
    height: PixelPerfect(50),
    textAlignVertical: 'center',
  },
  tabTextActive: {
    backgroundColor: '#fff',
    color: Colors.mainColor,
  },
});
