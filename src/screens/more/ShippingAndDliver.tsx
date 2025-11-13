import {t} from 'i18next';
import React from 'react';
import {Linking, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import HtmlContent from '../../components/views/HTMLcontent';
import SafeView from '../../components/views/SafeView';
import {RootState} from '../../store/store';
import {PixelPerfect} from '../../styles/stylesConstants';

const ShippingAndDliver = () => {
  const {shippingDlivery} = useSelector(
    (state: RootState) => state.initReducer,
  );

  return (
    <SafeView>
      <MainHeader title={t('ShippingandDelivery')} />
      <ScrollView contentContainerStyle={{paddingBottom: PixelPerfect(100)}}>
        <View style={{}}>
          <HtmlContent content={shippingDlivery.description} />
        </View>
      </ScrollView>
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

export default ShippingAndDliver;

const styles = StyleSheet.create({});
