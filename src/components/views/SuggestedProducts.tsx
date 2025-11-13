import React, {FC, useState} from 'react';
import {
  View,
  StyleSheet,
  SafeAreaView,
  StyleProp,
  ViewStyle,
  Text,
  Image,
  ScrollView,
  Pressable,
} from 'react-native';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {useTranslation} from 'react-i18next';
import module from '@react-native-firebase/app';
import ProductCard from '../cards/ProductCard';
import {
  emptyOptions,
  getProductReviews,
  getSingleProduct,
} from '../../store/actions/productsActions';
import {useNavigation} from '@react-navigation/native';

import {useDispatch} from 'react-redux';

interface ISuggestedProducts {
  style?: StyleProp<ViewStyle>;
  children?: any;
}

const SuggestedProducts: FC<ISuggestedProducts> = props => {
  const navigation: any = useNavigation();
  const dispatch = useDispatch();

  const [state, setState] = useState({selectedTab: 0});
  return (
    <View
      style={styles.centerView}
      key={`SuggestedProducts ${Math.floor(Math.random() * 50)}`}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          marginBottom: PixelPerfect(10),
        }}
        contentContainerStyle={[
          {
            paddingStart: PixelPerfect(16),
          },
          props?.modules.length <= 3 && {flex: 1},
        ]}>
        {props?.modules.map((item: any, index: number) => {
          return (
            <Pressable
              onPress={() => setState({selectedTab: index})}
              key={index}
              style={{
                padding: PixelPerfect(10),
                borderBottomWidth: 1,
                borderBottomColor:
                  state.selectedTab == index ? '#344B47' : '#E2E2E2',
              }}>
              <Text
                style={{
                  color: state.selectedTab == index ? '#344B47' : '#B1B1B1',
                  fontFamily: Fonts.Regular,
                  fontSize: PixelPerfect(14),
                }}>
                {item.title}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          marginBottom: PixelPerfect(10),
        }}
        contentContainerStyle={[
          {paddingStart: PixelPerfect(16)},
          props?.modules[state.selectedTab]?.content?.products?.length <= 3 && {
            flex: 1,
          },
        ]}>
        {props?.modules[state.selectedTab]?.content?.products.map(
          (item: any, index: number) => {
            return (
              <ProductCard
                addToCartText={false}
                styleImage={{
                  resizeMode: 'contain',
                  height: PixelPerfect(140),
                  width: PixelPerfect(140),
                }}
                special={item.special}
                selectedItem={item.product_id}
                wishlist={item.wishlist}
                navItem={item}
                // otherFunction={() =>
                //   handleSwitch(item.product_id, item.wishlist)
                // }
                onPress={() => {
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
                heartButtonStyle={{
                  top: PixelPerfect(25),
                  right: PixelPerfect(10),
                }}
              />
            );
          },
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  centerView: {
    // alignItems: 'center',
    // marginVertical: 30,
  },
  sharedProdStyle: {
    marginRight: PixelPerfect(10),
    width: PixelPerfect(140),
  },
});

export default SuggestedProducts;
