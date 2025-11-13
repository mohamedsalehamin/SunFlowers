import {FlatList, I18nManager, StyleSheet} from 'react-native';
import React, {FC, useState} from 'react';
import ProductCard from '../../components/cards/ProductCard';
import SectionTitle from '../../components/other/SectionTitle';
import {PixelPerfect} from '../../styles/stylesConstants';
import {useNavigation} from '@react-navigation/native';
import {useDispatch} from 'react-redux';
import {
  emptyOptions,
  getMoreProducts,
  getProductReviews,
  getSingleCategory,
  getSingleProduct,
} from '../../store/actions/productsActions';
import {htmlEntities} from '../../constants/helpers';

interface IProductsSection {
  data: [];
  code?: string;
  title: string;
  sub_title: string;
  onPress?: () => void;
}

const ProductsSection: FC<IProductsSection> = React.memo(
  ({data, title, sub_title, code, morelink}) => {
    const navigation: any = useNavigation();
    const dispatch = useDispatch();

    const [dataState, setDataState] = useState(data);

    const handleSwitch = (prodID: any, boool: boolean) => {
      const newProds = dataState?.map((item: any) =>
        item.product_id == prodID ? {...item, wishlist: !boool} : item,
      );
      setDataState(newProds);
    };

    return (
      <>
        <SectionTitle
          hasMoreBtn
          title={title}
          sub_title={sub_title}
          style={styles.sectionTitle}
          onPress={() => {
            if (code == 'products_by_category') {
              if (morelink !== '') {
                const url = htmlEntities(morelink);
                const queryString = url.split('?')[1];
                const params = {};
                queryString.split('&').forEach(param => {
                  const [key, value] = param.split('=');
                  params[key] = value;
                });
                const path = params.path;
                dispatch(getSingleCategory(path));
                navigation.navigate('CatgeoryOverview', {
                  category_id: path,
                });
              }
            } else {
              dispatch(getMoreProducts(code));

              navigation.navigate('ShowMore', {title, code});
            }
          }}
        />
        <FlatList
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={[
            styles.flatListContent,
            dataState.length <= 2 && {flex: 1, justifyContent: 'flex-start'},
          ]}
          initialNumToRender={20}
          maxToRenderPerBatch={20}
          horizontal
          data={dataState}
          keyExtractor={(item: any) => item.product_id}
          renderItem={({item}) => (
            <ProductCard
              styleImage={{resizeMode: 'contain'}}
              special={item.special}
              selectedItem={item.product_id}
              wishlist={item.wishlist}
              navItem={item}
              otherFunction={() => handleSwitch(item.product_id, item.wishlist)}
              onPress={() => {
                console.log('sssss');

                dispatch(getSingleProduct(item.product_id, true));
                dispatch(emptyOptions());
                dispatch(getProductReviews(item.product_id));
                navigation.navigate('ProductOverview', item);
              }}
              title={item.name}
              imageURL={item.thumb}
              price={item.price}
              styleTitle={{minHeight: PixelPerfect(55)}}
              style={styles.sharedProdStyle}
              theItem={item}
              {...item}
            />
          )}
        />
      </>
    );
  },
);

export default ProductsSection;

const styles = StyleSheet.create({
  flatListContent: {
    paddingRight: I18nManager.isRTL ? 16 : 6,
    paddingVertical: 5,
    paddingHorizontal: 16,
    flexDirection: I18nManager.isRTL ? 'row' : 'row-reverse',
    marginBottom: PixelPerfect(20),
  },
  sharedProdStyle: {
    marginRight: PixelPerfect(10),
  },
  sectionTitle: {
    marginTop: PixelPerfect(40),
    paddingHorizontal: PixelPerfect(16),
  },
});
