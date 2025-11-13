import {useNavigation} from '@react-navigation/native';
import React, {FC, useCallback} from 'react';
import {useTranslation} from 'react-i18next';
import {
  I18nManager,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {useDispatch, useSelector} from 'react-redux';
import {mainUrl} from '../../api/config';
import SectionTitle from '../../components/other/SectionTitle';
import Slider from '../../components/other/Slider';
import {htmlEntities} from '../../constants/helpers';
import {
  getSingleBrand,
  getSingleCategory,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Colors,
  Fonts,
  phoneWidth,
  PixelPerfect,
} from '../../styles/stylesConstants';
import ProductsSection from './ProductsSection';
import {ScrollView, FlatList} from 'react-native-gesture-handler';

const RenderHomeModules: FC = () => {
  console.log('RenderHomeModules');

  const {t} = useTranslation();
  const dispatch = useDispatch();
  const navigation: any = useNavigation();
  const layoutData = useSelector(
    (state: RootState) => state.productsReducer.layoutData,
  );

  const praseModule = useCallback(
    module => {
      let banners = module?.data?.banners;
      if (module.code === 'slideshow' && banners.length != 0) {
        return (
          <Slider
            key={module.code}
            isRTL={I18nManager.isRTL ? true : false}
            isURI
            keyExtractor={(item: any) => item.image}
            bannerData={banners}
            imageResizeMode="contain"
            imageURL={true}
            styleContainer={{
              paddingHorizontal: 16,
              marginTop: PixelPerfect(10),
            }}
            dotStyle={styles.sliderDotStyle}
            imageStyle={styles.sliderImageStyle}
            bannerContainerStyle={styles.sliderCon}
            flatListStyle={{width: phoneWidth}}
            activeDotColor={Colors.mainColor}
            inActiveDotColor={'rgba(000,000,000,0.2)'}
            dotsStyle={styles.sliderDotsStyle}
          />
        );
      }
      // if (module.code === 'category') {
      //   let cateogries = module.data.categories;
      //   return <CategoriesSection key={module.code} data={cateogries} />;
      // }
      if (
        (module.code === 'latest' && module.data !== null) ||
        (module.code === 'special' && module.data !== null) ||
        (module.code === 'featured' && module.data !== null) ||
        (module.code === 'mostviewed' && module.data !== null) ||
        (module.code === 'products_by_category' && module.data !== null) ||
        (module.code === 'bestseller' && module.data !== null)
      ) {
        let products = module.data.products;
        let heading_title = module.data.heading_title;
        let subTitle =
          module.code == 'latest'
            ? t('Shop our latest products and offers')
            : module.code == 'bestseller'
            ? t('Shop the most popular products')
            : '';

        return (
          <ProductsSection
            key={module.code}
            data={products}
            title={heading_title}
            sub_title={subTitle}
            morelink={module.data.morelink}
            code={module.code}
          />
        );
      }
      if (module.code === 'banner') {
        if (module.data.banners.length == 0) {
          return;
        }

        if (module.data.banner_id == 10) {
          return (
            <View style={{marginTop: PixelPerfect(20)}}>
              {module.data.banners[0].image && (
                <Pressable
                  key={module.code}
                  onPress={() => {
                    switch (module.data.banners[0]?.app_link) {
                      case 'category':
                        dispatch(
                          getSingleCategory(
                            module.data.banners[0]?.app_link_id,
                          ),
                        );
                        navigation.navigate('CatgeoryOverview', {
                          category_id: module.data.banners[0]?.app_link_id,
                        });
                        break;
                      case 'manufacturer':
                        dispatch(
                          getSingleBrand(module.data.banners[0]?.app_link_id),
                        );
                        navigation.navigate('BrandOverview', {
                          manufacturer_id: module.data.banners[0]?.app_link_id,
                        });
                        break;
                      case 'product':
                        navigation.navigate('ProductOverview', {
                          product_id: module.data.banners[0]?.app_link_id,
                        });
                        break;
                    }
                  }}
                  style={{
                    width: '100%',
                    paddingHorizontal: PixelPerfect(16),
                    alignSelf: 'center',
                    height: PixelPerfect(172),
                    marginBottom: PixelPerfect(10),
                  }}>
                  <Image
                    source={{
                      uri: mainUrl + decodeURI(module.data.banners[0]?.image),
                    }}
                    style={[styles.banner]}
                    resizeMode="contain"
                  />
                </Pressable>
              )}
              <FlatList
                data={module.data.banners.slice(1)}
                initialNumToRender={2}
                columnWrapperStyle={{
                  paddingHorizontal: PixelPerfect(16),
                  justifyContent: 'space-between',
                }}
                numColumns={4}
                renderItem={({item, index}) => {
                  return (
                    <Pressable
                      key={item.image}
                      onPress={() => {
                        switch (item.app_link) {
                          case 'category':
                            dispatch(getSingleCategory(item.app_link_id));
                            navigation.navigate('CatgeoryOverview', {
                              category_id: item.app_link_id,
                            });
                            break;
                          case 'manufacturer':
                            dispatch(getSingleBrand(item.app_link_id));
                            navigation.navigate('BrandOverview', {
                              manufacturer_id: item.app_link_id,
                            });
                            break;
                          case 'product':
                            navigation.navigate('ProductOverview', {
                              product_id: item.app_link_id,
                            });
                            break;
                        }
                      }}
                      style={[
                        {
                          width: PixelPerfect(81),
                          paddingHorizontal: 0,
                          marginBottom: PixelPerfect(10),
                          height: PixelPerfect(107),
                        },
                      ]}>
                      <Image
                        source={{uri: mainUrl + decodeURI(item.image)}}
                        style={[styles.banner]}
                        resizeMode="contain"
                      />
                    </Pressable>
                  );
                }}
              />
            </View>
          );
        }
        if (module.data.banner_id == 17) {
          return (
            <>
              <SectionTitle
                title={t('Discover our new products')}
                sub_title=""
                style={[styles.sectionTitle]}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal: PixelPerfect(16)}}>
                {module.data.banners.map(item => {
                  return (
                    <Pressable
                      key={item.image}
                      onPress={() => {
                        switch (item.app_link) {
                          case 'category':
                            dispatch(getSingleCategory(item.app_link_id));
                            navigation.navigate('CatgeoryOverview', {
                              category_id: item.app_link_id,
                            });
                            break;
                          case 'manufacturer':
                            dispatch(getSingleBrand(item.app_link_id));
                            navigation.navigate('BrandOverview', {
                              manufacturer_id: item.app_link_id,
                            });
                            break;
                          case 'product':
                            navigation.navigate('ProductOverview', {
                              product_id: item.app_link_id,
                            });
                            break;
                        }
                      }}
                      style={[
                        // styles.bannerCon,
                        {
                          width: PixelPerfect(145),
                          paddingHorizontal: 0,
                          marginEnd: PixelPerfect(10),

                          height: PixelPerfect(172),
                        },
                      ]}>
                      <Image
                        source={{uri: mainUrl + decodeURI(item.image)}}
                        style={[styles.banner]}
                      />
                      <LinearGradient
                        colors={['#0000001a', '#0000004d']}
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          justifyContent: 'flex-end',
                          alignItems: 'center',
                          left: 0,
                          right: 0,
                          top: 0,
                          paddingBottom: PixelPerfect(10),
                          borderRadius: PixelPerfect(15),
                        }}>
                        <Text
                          style={{
                            color: '#fff',
                            textAlign: 'center',
                            marginTop: PixelPerfect(5),
                            // marginBottom: PixelPerfect(32),
                            fontSize: PixelPerfect(14),
                            fontFamily: Fonts.Regular,
                          }}>
                          {htmlEntities(item?.title)}
                        </Text>
                        <View
                          style={{
                            marginTop: PixelPerfect(5),
                            borderWidth: 1,
                            borderColor: '#fff',
                            paddingHorizontal: PixelPerfect(10),
                            paddingVertical: PixelPerfect(2),
                            borderRadius: PixelPerfect(25),
                          }}>
                          <Text
                            style={{
                              color: '#fff',
                              textAlign: 'center',

                              // marginBottom: PixelPerfect(32),
                              fontSize: PixelPerfect(12),
                              fontFamily: Fonts.Regular,
                            }}>
                            {t('Choose Now')}
                          </Text>
                        </View>
                      </LinearGradient>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </>
          );
        }
        if (module.data.banner_id == 16) {
          return (
            <>
              <SectionTitle
                hasMoreBtn
                title={t('Brands')}
                style={styles.sectionTitle}
                onPress={() => {
                  navigation.navigate('BrandsOverview');
                }}
              />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{paddingHorizontal: PixelPerfect(16)}}>
                {module.data.banners.map((item, index) => {
                  return (
                    <Pressable
                      key={item.image}
                      onPress={() => {
                        switch (item.app_link) {
                          case 'category':
                            dispatch(getSingleCategory(item.app_link_id));
                            navigation.navigate('CatgeoryOverview', {
                              category_id: item.app_link_id,
                            });
                            break;
                          case 'manufacturer':
                            dispatch(getSingleBrand(item.app_link_id));
                            navigation.navigate('BrandOverview', {
                              manufacturer_id: item.app_link_id,
                            });
                            break;
                          case 'product':
                            navigation.navigate('ProductOverview', {
                              product_id: item.app_link_id,
                            });
                            break;
                        }
                      }}
                      style={{
                        width: PixelPerfect(116),
                        justifyContent: 'center',
                        marginEnd: PixelPerfect(10),
                        marginTop: PixelPerfect(10),
                      }}>
                      <View
                        style={[
                          {
                            width: PixelPerfect(116),
                            height: PixelPerfect(77),
                            paddingHorizontal: 0,

                            backgroundColor: '#fff',
                          },
                        ]}>
                        <Image
                          source={{uri: mainUrl + decodeURI(item.image)}}
                          style={[styles.banner]}
                          resizeMode="cover"
                        />
                      </View>

                      <Text
                        style={{
                          color: Colors.mainColor,
                          textAlign: 'center',
                          marginTop: PixelPerfect(5),

                          fontSize: PixelPerfect(12),
                          fontFamily: Fonts.Regular,
                        }}>
                        {htmlEntities(item?.title)}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </>
          );
        }

        return (
          <>
            {module.data.banners.length == 1 ? (
              <View style={{}}>
                {module.data.banners.map((item, index) => {
                  return (
                    <View
                      key={item.image}
                      style={[styles.bannerCon, {height: PixelPerfect(164)}]}>
                      <Image
                        source={{uri: mainUrl + decodeURI(item.image)}}
                        style={[styles.banner]}
                        resizeMode="cover"
                      />
                    </View>
                  );
                })}
              </View>
            ) : module.data.banners.length == 2 ? (
              <View style={{flexDirection: 'row'}}>
                {module.data.banners.map((item, index) => {
                  return (
                    <View
                      style={[styles.bannerCon, {width: phoneWidth / 2}]}
                      key={item.image}>
                      <Image
                        source={{uri: mainUrl + decodeURI(item.image)}}
                        style={[styles.banner]}
                        resizeMode="cover"
                      />
                    </View>
                  );
                })}
              </View>
            ) : (
              <ScrollView
                horizontal
                contentContainerStyle={{paddingHorizontal: PixelPerfect(16)}}>
                {module.data.banners.map(item => {
                  return (
                    <View
                      key={item.image}
                      style={[
                        styles.bannerCon,
                        {
                          width: PixelPerfect(164),
                          paddingHorizontal: 0,
                          marginEnd: PixelPerfect(10),
                        },
                      ]}>
                      <Image
                        source={{uri: mainUrl + decodeURI(item.image)}}
                        style={[styles.banner]}
                        resizeMode="contain"
                      />
                    </View>
                  );
                })}
              </ScrollView>
            )}
          </>
        );

        return ret;
        // let image = module.data.banners[0].image;
      }
      if (module.code === 'carousel') {
        if (module.data.banners.length == 0) {
          return;
        }

        return (
          <View
            style={{
              marginBottom: PixelPerfect(20),
              zIndex: 1,
            }}>
            <Text
              style={{
                color: Colors.mainColor,
                textAlign: 'center',
                fontFamily: Fonts.Medium,
                fontSize: PixelPerfect(16),
                marginTop: PixelPerfect(30),
              }}>
              {t('Shop by occasion')}
            </Text>
            <Text
              style={{
                color: Colors.mainColor,
                textAlign: 'center',
                fontFamily: Fonts.Regular,
                fontSize: PixelPerfect(14),
                marginBottom: PixelPerfect(20),
              }}>
              {t('We design customized products for any occasion.')}
            </Text>
            <FlatList
              horizontal
              initialNumToRender={5}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: PixelPerfect(16),
                zIndex: 1,
              }}
              data={module.data.banners}
              renderItem={({item}) => {
                return (
                  <Pressable
                    onPress={() => {
                      switch (item.app_link) {
                        case 'category':
                          dispatch(getSingleCategory(item.app_link_id));
                          navigation.navigate('CatgeoryOverview', {
                            category_id: item.app_link_id,
                          });
                          break;
                        case 'manufacturer':
                          dispatch(getSingleBrand(item.app_link_id));
                          navigation.navigate('BrandOverview', {
                            manufacturer_id: item.app_link_id,
                          });
                          break;
                        case 'product':
                          navigation.navigate('ProductOverview', {
                            product_id: item.app_link_id,
                          });
                          break;
                      }
                    }}
                    style={{
                      marginHorizontal: PixelPerfect(5),
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <Image
                      source={{uri: item.image}}
                      style={{
                        height: PixelPerfect(90),
                        width: PixelPerfect(90),
                        borderRadius: PixelPerfect(10),
                      }}
                    />
                    <Text
                      style={{
                        textAlign: 'center',
                        marginTop: PixelPerfect(10),
                        fontFamily: Fonts.Regular,
                        fontSize: PixelPerfect(14),
                        color: Colors.mainColor,
                      }}>
                      {item.title}
                    </Text>
                  </Pressable>
                );
              }}
            />
          </View>
        );
      }
    },
    [layoutData],
  );
  const topContentModules = layoutData?.content_top?.modules;
  const bottomContentModules = layoutData?.content_bottom?.modules;

  const topElements = topContentModules?.map(e => praseModule(e));
  const bottomElements = bottomContentModules?.map(e => praseModule(e));

  return (
    <>
      {topElements}
      {bottomElements}
    </>
  );
};

export default RenderHomeModules;

const styles = StyleSheet.create({
  centerView: {
    alignItems: 'center',
  },
  rightsText: {
    color: '#979797',
    marginVertical: 30,
    fontFamily: Fonts.Regular,
    fontSize: PixelPerfect(14),
  },
  sliderCon: {
    // width: '100%',
    // borderRadius: 15,
    // flex: 1,
  },
  sliderImageStyle: {
    // flex: 1,
    width: '100%',
    borderRadius: 15,
    height: PixelPerfect(172),
  },
  sliderDotsStyle: {
    position: 'relative',
    bottom: -PixelPerfect(15),
  },
  sliderDotStyle: {
    height: 3,
    borderRadius: 5,
    marginBottom: 5,
  },
  bannerCon: {
    width: '100%',
    height: PixelPerfect(215),
    paddingHorizontal: PixelPerfect(16),
    marginTop: PixelPerfect(10),
  },
  banner: {
    width: '100%',
    height: '100%',
    borderRadius: PixelPerfect(15),
  },
  bellNotification: {
    height: PixelPerfect(16),
    width: PixelPerfect(16),
    backgroundColor: Colors.mainColor,
    position: 'absolute',
    borderRadius: PixelPerfect(8),
    zIndex: 1,
  },
  sharedCircle: {
    height: PixelPerfect(40),
    width: PixelPerfect(40),
    borderRadius: PixelPerfect(40),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.secondColor,
  },
  sectionTitle: {
    marginTop: PixelPerfect(40),
    paddingHorizontal: PixelPerfect(16),
  },
});
