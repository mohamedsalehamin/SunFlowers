import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useEffect} from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import Order from '../../components/cart/Order';
import MainHeader from '../../components/headers/MainHeader';
import Loader from '../../components/other/Loader';
import SafeView from '../../components/views/SafeView';
import {getMyOrders, getSingleOrder} from '../../store/actions/accountActions';
import {RootState} from '../../store/store';
import {Fonts, phoneHeight, PixelPerfect} from '../../styles/stylesConstants';

const MyOrders = () => {
  const navigation: any = useNavigation();
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getMyOrders());
  }, []);

  const {orders, loader} = useSelector(
    (state: RootState) => state.accountReducer,
  );

  return (
    <SafeView style={styles.con}>
      <MainHeader title={t('Orders History')} />

      {!orders && loader ? (
        <Loader />
      ) : (
        <FlatList
          contentContainerStyle={{
            paddingBottom:
              phoneHeight > 683 ? phoneHeight / 3 : phoneHeight / 2,
          }}
          data={orders}
          keyExtractor={item => item.order_id}
          ListEmptyComponent={
            <View style={styles.noOrdersCon}>
              <Text
                style={{
                  fontFamily: Fonts.Regular,
                }}>
                {t('No Orders')}
              </Text>
            </View>
          }
          renderItem={({item}) => (
            <Order
              style={{marginTop: 10}}
              orderNum={`# ${item.order_id}`}
              orderDate={item.date_added}
              status={item.status}
              orderTotal={item.total}
              order_status_id={item.order_status_id}
              onPress={() => {
                dispatch(getSingleOrder(item.order_id));
                navigation.navigate('OrderOverview', item);
              }}
              // Two Products
              products={item.products}
            />
          )}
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
    </SafeView>
  );
};

export default MyOrders;

const styles = StyleSheet.create({
  con: {
    backgroundColor: '#FBFBFB',
  },
  noOrdersCon: {
    alignSelf: 'center',
    justifyContent: 'center',
    marginTop: '20%',
    marginBottom: 20,
  },
});
