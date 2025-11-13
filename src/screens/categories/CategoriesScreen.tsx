import {useFocusEffect, useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useCallback, useEffect, useState} from 'react';
import {
  Image,
  Linking,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {FlatList} from 'react-native-gesture-handler';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import LogoCenterWithSearchBar from '../../components/headers/LogoCenterWithSearchBar';
import Loader from '../../components/other/Loader';
import {
  getCategoriesLayout,
  getSingleCategory,
  searchProducts,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {
  Colors,
  Fonts,
  phoneHeight,
  phoneWidth,
  PixelPerfect,
} from '../../styles/stylesConstants';

const CategoriesScreen = () => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  useEffect(() => {
    dispatch(getCategoriesLayout());
  }, []);
  const {categories, loader, allData} = useSelector(
    (state: RootState) => state.productsReducer,
  );

  const [search, setSearch] = useState(allData.search);

  useFocusEffect(
    useCallback(() => {
      return () => setSearch('');
    }, []),
  );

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
    <SafeAreaView>
      <StatusBar backgroundColor={Colors.mainColor} />
      <LogoCenterWithSearchBar
        onChangeText={text => setSearch(text)}
        onSearchPress={handleSearch}
      />
      {/* <RightLogoWithSearchBar
        onChangeText={text => setSearch(text)}
        onSearchPress={handleSearch}
      /> */}
      {!categories ? (
        <Loader />
      ) : (
        <FlatList
          contentContainerStyle={{
            width: phoneWidth,
            paddingBottom: phoneHeight / 4,
            paddingHorizontal: 16,
            marginTop: PixelPerfect(30),
          }}
          columnWrapperStyle={styles.row}
          data={categories}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({item}) => (
            // <CategoryCard
            <Pressable
              onPress={() => {
                dispatch(getSingleCategory(item.category_id));
                navigation.navigate('CatgeoryOverview', {
                  category_id: item.id,
                });
              }}
              style={{
                marginHorizontal: PixelPerfect(5),
                marginBottom: PixelPerfect(10),
                alignItems: 'center',
                justifyContent: 'center',
                maxWidth: phoneWidth / 3 - PixelPerfect(10),
              }}>
              <Image
                source={{uri: item.thumb}}
                style={{
                  height: PixelPerfect(90),
                  width: PixelPerfect(90),
                  borderRadius: PixelPerfect(10),
                }}
              />
              <Text
                numberOfLines={2}
                style={{
                  color: Colors.mainColor,
                  textAlign: 'center',
                  marginTop: PixelPerfect(5),
                  fontFamily: Fonts.SemiBold,
                  fontSize: PixelPerfect(14),
                  minHeight: PixelPerfect(40),
                }}>
                {item.name}
              </Text>
            </Pressable>
            //   onPress={() => {
            //     dispatch(getSingleCategory(item.category_id));
            //     navigation.navigate('CatgeoryOverview', item);
            //   }}
            //   title={item.name}
            //   image={item.thumb}
            //   styleTitle={{
            //     fontSize: PixelPerfect(30),
            //   }}
            //   style={{
            //     marginTop: 10,
            //     width: '100%',
            //     marginBottom: PixelPerfect(20),
            //     alignItems: 'center',
            //   }}
            //   styleImageCon={{
            //     ...SharedStyles.centred,
            //     borderRadius: 0,
            //     width: PixelPerfect(750),
            //     height: PixelPerfect(417.75),
            //   }}
            //   styleImage={{
            //     width: PixelPerfect(750),
            //     height: PixelPerfect(417.75),
            //   }}
            // />
          )}
          numColumns={3}
        />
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
    </SafeAreaView>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  row: {
    flex: 1,
    justifyContent: 'space-between',
  },
});
