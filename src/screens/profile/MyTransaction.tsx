import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {FlatList, StyleSheet, Text, View} from 'react-native';
import {axiosAPI} from '../../api/config';
import TransactionCard from '../../components/cards/TransactionCard';
import MainHeader from '../../components/headers/MainHeader';
import SafeView from '../../components/views/SafeView';
import {extractSVG, GetCookie} from '../../constants/helpers';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {SvgXml} from 'react-native-svg';

const MyRewards = () => {
  const [data, setData] = useState([]);

  const getRewards = async () => {
    const cookie = await GetCookie();
    const {data} = await axiosAPI.get(
      `/ocapi/account/transaction&cookie=${cookie}`,
    );
    setData(data);
  };

  console.log(data);

  useEffect(() => {
    getRewards();
  }, []);
  const subTitleNew = extractSVG(data?.total);

  return (
    <SafeView style={{backgroundColor: '#FBFBFB'}}>
      <MainHeader title={t('Transactions')} />

      <View style={styles.linearView}>
        <Text style={styles.rewardText}>{t('Transactions')}</Text>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: PixelPerfect(5),
          }}>
          <Text style={styles.number}>{subTitleNew.text}</Text>
          {subTitleNew.svg && (
            <SvgXml
              xml={subTitleNew.svg}
              fill={'#fff'}
              width={20}
              height={20}
            />
          )}
        </View>
      </View>
      <FlatList
        data={data?.transactions}
        keyExtractor={item => item.order_id}
        renderItem={({item}) => (
          <TransactionCard
            style={{marginTop: 10}}
            amount={item.amount}
            date={item.date_added}
            decription={
              item.description == '' ? t('notFound') : item.description
            }
          />
        )}
      />
    </SafeView>
  );
};

export default MyRewards;

const styles = StyleSheet.create({
  linearView: {
    ...SharedStyles.centred,
    paddingTop: 26,
    paddingBottom: 20,
    backgroundColor: Colors.mainColor,
    marginHorizontal: 10,
    borderRadius: 10,
    marginTop: 20,
  },
  rewardText: {
    fontSize: PixelPerfect(20),
    fontFamily: Fonts.Medium,
    color: Colors.mainBack,
    marginBottom: 5,
  },
  number: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
    color: Colors.mainBack,
  },
});
