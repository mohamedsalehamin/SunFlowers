import {t} from 'i18next';
import React, {useEffect} from 'react';
import {Linking, Pressable, ScrollView, StyleSheet, View} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import MainHeader from '../../components/headers/MainHeader';
import HtmlContent from '../../components/views/HTMLcontent';
import SafeView from '../../components/views/SafeView';
import {getTermsPage} from '../../store/actions/initActions';
import {RootState} from '../../store/store';
import {PixelPerfect} from '../../styles/stylesConstants';

const TermsConditions = () => {
  const {terms} = useSelector((state: RootState) => state.initReducer);
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTermsPage());
  }, []);

  return (
    <SafeView>
      <MainHeader title={t('TermsConditions')} />
      <ScrollView contentContainerStyle={{paddingBottom: PixelPerfect(100)}}>
        <View style={{paddingHorizontal: 16}}>
          <HtmlContent content={terms.description} />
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

export default TermsConditions;

const styles = StyleSheet.create({});
