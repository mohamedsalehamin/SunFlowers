import React, {FC, useEffect, useRef, useState} from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  ImageStyle,
  Platform,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import {Colors, PixelPerfect} from '../../styles/stylesConstants';

import {t} from 'i18next';
import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';
import {
  addToFavorites,
  getSingleProduct,
  removeFromFavorites,
} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';

import {Heart} from 'reactnative-line-awsome';

const phoneHeight = Dimensions.get('window').height;
const phoneWidth = Dimensions.get('window').width;

export interface SliderInter {
  bannerData?: any;
  bannerContainerStyle?: StyleProp<ViewStyle>;
  flatListStyle?: StyleProp<ViewStyle>;
  styleContainer?: StyleProp<ViewStyle>;
  dotsStyle?: StyleProp<ViewStyle>;
  dotStyle?: StyleProp<ViewStyle>;
  activeDotColor?: string;
  inActiveDotColor?: string;
  activeDotBorderColor?: string;
  inActiveDotBorderColor?: string;
  imageResizeMode?: any;
  imageStyle?: StyleProp<ImageStyle>;
  isURI?: boolean;
  isRTL?: boolean;
  wishList?: boolean;
  imageSource?: any;
  hasIconButtons?: boolean;
  keyExtractor?: any;
  selectedItem?: any;
  addToCompare: () => void;

  imageURL: any;
}

export const Slider: FC<SliderInter> = React.memo(
  ({
    bannerData,
    bannerContainerStyle,
    flatListStyle,
    dotsStyle,
    dotStyle,
    activeDotColor,
    inActiveDotColor,
    activeDotBorderColor,
    inActiveDotBorderColor,
    imageResizeMode,
    imageStyle,
    isURI,
    styleContainer,
    hasIconButtons,
    isRTL,
    keyExtractor,
    wishList,
    selectedItem,
    addToCompare,
    imageURL,
  }) => {
    const indexRef: any = useRef();

    const dispatch = useDispatch();

    const [index, setIndex] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [state, setState] = useState({
      fav: wishList,
      shared: false,
    });

    useEffect(() => {
      indexRef?.current?.scrollToIndex({animated: true, index});
    }, [index]);

    const theNext = (index: number) => {
      if (index < bannerData.length - 1) {
        setIndex(index + 1);
      }
    };

    useEffect(() => {
      const timeOut = setTimeout(() => {
        theNext(index);
        if (index === bannerData.length - 1) {
          setIndex(0);
        }
      }, 4000);

      return () => {
        if (timeOut) {
          clearTimeout(timeOut);
        }
      };
    });

    //   const onViewRef = useRef((viewableItems: any) => {
    //     // console.log(viewableItems.viewableItems[0].index);
    //   });

    const viewConfigRef = useRef({viewAreaCoveragePercentThreshold: 50});

    const onChange = (nativeEvent: any) => {
      if (nativeEvent) {
        const slide = Math.ceil(
          nativeEvent.contentOffset.x / nativeEvent.layoutMeasurement.width,
        );
        if (slide !== selectedIndex) {
          setSelectedIndex(slide);
        }
      }
    };

    const {isSignedIn} = useSelector((state: RootState) => state.authReducer);

    const handleFavorite = () => {
      if (isSignedIn) {
        if (!wishList) {
          dispatch(addToFavorites(selectedItem.product_id));
          setState(old => ({...old, fav: true}));
          dispatch(getSingleProduct(selectedItem.product_id, false));
        } else {
          dispatch(removeFromFavorites(selectedItem.product_id));
          dispatch(getSingleProduct(selectedItem.product_id, false));
          setState(old => ({...old, fav: false}));
        }
      } else {
        showMessage({type: 'danger', message: t('mustBeLoggedIn')});
      }
    };

    return (
      <View style={[bannerContainerStyle]}>
        {hasIconButtons && (
          <View style={styles.buttonsCon}>
            <Pressable
              onPress={handleFavorite}
              style={[
                styles.heartButton,
                {
                  backgroundColor: state.fav ? Colors.red : Colors.mainBack,
                },
              ]}>
              <Heart
                height={PixelPerfect(15)}
                width={PixelPerfect(15)}
                fill={state.fav ? Colors.mainBack : '#888888'}
              />
            </Pressable>
            {/* <Pressable
              onPress={addToCompare}
              style={[
                styles.heartButton,
                {
                  backgroundColor: state.shared ? Colors.red : Colors.mainBack,
                },
              ]}>
              <FontAwesome6Icon
                name="arrow-right-arrow-left"
                size={13}
                color={state.shared ? Colors.mainBack : '#888888'}
              />
            </Pressable> */}
          </View>
        )}
        <FlatList
          onScroll={({nativeEvent}) => {
            onChange(nativeEvent);
          }}
          ref={indexRef}
          style={[
            styles.scrollView,
            flatListStyle,
            {
              flexDirection: 'row',
            },
          ]}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          data={bannerData}
          // keyExtractor={(item: any) => item.id.toString()}
          keyExtractor={keyExtractor}
          // onViewableItemsChanged={onViewRef.current}
          viewabilityConfig={viewConfigRef.current}
          renderItem={({item}: any) => {
            return (
              <View
                style={[
                  {
                    width: phoneWidth,
                    justifyContent: 'center',
                    alignItems: 'center',
                  },
                  styleContainer,
                ]}>
                <Image
                  style={[styles.image, imageStyle]}
                  resizeMode={imageResizeMode ? imageResizeMode : 'stretch'}
                  source={{uri: imageURL ? item?.image : item?.popup}}
                />
              </View>
            );
          }}
        />
        <View
          style={[
            styles.dotIcons,
            {
              flexDirection: 'row',
            },
            dotsStyle,
          ]}>
          {bannerData?.map((e: any, index: number) => (
            <View
              key={e.id}
              style={[
                {
                  backgroundColor:
                    selectedIndex === index ? activeDotColor : inActiveDotColor,
                  borderColor:
                    selectedIndex === index
                      ? activeDotBorderColor
                      : inActiveDotBorderColor,
                  height: PixelPerfect(2),
                  marginHorizontal: PixelPerfect(3),
                  width: PixelPerfect(10),
                },
                dotStyle,
              ]}
            />
          ))}
        </View>
      </View>
    );
  },
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
  },
  scrollView: {
    width: '100%',
    flexDirection: 'row',
    alignSelf: 'center',
  },
  image: {
    height: phoneHeight / 3,
    width: phoneWidth * 0.6,
    alignSelf: 'center',
  },
  dotIcons: {
    flexDirection: 'row',
    alignSelf: 'center',
    position: 'absolute',
    bottom: PixelPerfect(5),
  },
  buttonsCon: {
    position: 'absolute',
    top: Platform.OS === 'android' ? PixelPerfect(10) : PixelPerfect(20),
    right: PixelPerfect(10),
    zIndex: 1,
  },
  heartButton: {
    ...SharedStyles.centred,
    ...SharedStyles.shadow,
    height: 28,
    width: 28,
    borderRadius: 14,
    marginTop: 5,
    // right: 5,
  },
});

export default Slider;
