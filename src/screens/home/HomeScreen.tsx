import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useCallback, useMemo, useState} from 'react';
import {
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import LogoCenterWithSearchBar from '../../components/headers/LogoCenterWithSearchBar';
import Loader from '../../components/other/Loader';
import SafeView from '../../components/views/SafeView';
import {searchProducts} from '../../store/actions/productsActions';
import {RootState} from '../../store/store';
import {Fonts, PixelPerfect} from '../../styles/stylesConstants';
import RenderHomeModules from './RenderHomeModules';

const HomeScreen = React.memo(() => {
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const settingsData = useSelector(
    (state: RootState) => state.authReducer.settingsData,
  );
  const layoutDataLoader = useSelector(
    (state: RootState) => state.productsReducer.layoutDataLoader,
  );
  const allData = useSelector(
    (state: RootState) => state.productsReducer.allData,
  );

  const [search, setSearch] = useState(allData.search);

  const handleSearch = () => {
    if (search === '') {
      showMessage({
        type: 'danger',
        message: t('typeSomthing'),
      });
    } else {
      navigation.navigate('SearchScreen', {searchKeyword: search});
      dispatch(searchProducts(search));
    }
  };

  const whatsappButtonStyle = useMemo(
    () => ({
      backgroundColor: '#25D366',
      height: PixelPerfect(50),
      width: PixelPerfect(50),
      borderRadius: PixelPerfect(50) / 2,
      position: 'absolute',
      bottom: PixelPerfect(20),
      left: PixelPerfect(20),
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1,
    }),
    [],
  );

  const handleWhatsappPress = useCallback(() => {
    Linking.openURL(`https://wa.me/${settingsData?.contact?.phone}`);
  }, [settingsData?.contact?.phone]);
  // useEffect(() => {
  //   dispatch(getHomeLayout());
  // }, []);
  console.log('HomeScreen re-rendered');

  return (
    <SafeView>
      <LogoCenterWithSearchBar
        onChangeText={setSearch}
        onSearchPress={handleSearch}
      />
      {layoutDataLoader ? (
        <Loader />
      ) : (
        <>
          <Pressable onPress={handleWhatsappPress} style={whatsappButtonStyle}>
            <Whatsapp
              fill="#fff"
              height={PixelPerfect(25)}
              width={PixelPerfect(25)}
            />
          </Pressable>
          <ScrollView showsVerticalScrollIndicator={false}>
            <RenderHomeModules />
            <View style={styles.centerView}>
              <Text style={styles.rightsText}>
                {t('rights')} {new Date().getFullYear()}
              </Text>
            </View>
          </ScrollView>
        </>
      )}
    </SafeView>
  );
});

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
});

export default HomeScreen;
