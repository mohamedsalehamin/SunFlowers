import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import {axiosAPI} from '../../api/config';
import RewardCard from '../../components/cards/RewardCard';
import MainHeader from '../../components/headers/MainHeader';
import SafeView from '../../components/views/SafeView';
import {GetCookie} from '../../constants/helpers';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

const MyRewards = () => {
  const [data, setData] = useState([]);
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const getRewards = async () => {
    const cookie = await GetCookie();
    const {data} = await axiosAPI.get(`/ocapi/account/reward&cookie=${cookie}`);
    setData(data);
  };

  useEffect(() => {
    getRewards();
  }, []);

  return (
    <SafeView style={{backgroundColor: '#FBFBFB'}}>
      <MainHeader title={t('rewardPoints')} />

      <View style={styles.linearView}>
        <Text style={styles.rewardText}>{t('totalPoints')}</Text>
        <Text style={styles.number}>{data?.total}</Text>
      </View>
      <FlatList
        data={data?.rewards}
        keyExtractor={item => item.order_id}
        renderItem={({item}) => (
          <RewardCard
            style={{marginTop: 10}}
            points={item.points}
            date={item.date_added}
            decription={
              item.description == '' ? t('notFound') : item.description
            }
          />
        )}
      />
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

export default MyRewards;

const styles = StyleSheet.create({
  linearView: {
    ...SharedStyles.centred,
    paddingTop: 26,
    paddingBottom: 20,
    backgroundColor: Colors.secondColor,
    marginHorizontal: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  rewardText: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Medium,
    color: Colors.mainColor,
    marginBottom: 5,
  },
  number: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    color: Colors.mainColor,
  },
});
