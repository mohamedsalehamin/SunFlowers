import {StyleProp, StyleSheet, Text, View, ViewStyle} from 'react-native';
import React, {FC} from 'react';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import TitleText from '../texts/TitleText';
import {t} from 'i18next';

interface ITransactionCard {
  style?: StyleProp<ViewStyle>;
  amount: number;
  date: string;
  decription: string;
}

const TransactionCard: FC<ITransactionCard> = ({
  style,
  amount,
  date,
  decription,
}) => {
  return (
    <View style={[styles.con, style]}>
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.title}>الرصيد (SAR)</Text>
        <Text style={[styles.subTitle]}>{amount}</Text>
      </View>
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.title}>{t('addedDate')}</Text>
        <Text style={[styles.subTitle]}>{date}</Text>
      </View>
      <View style={{flexDirection: 'row'}}>
        <Text style={styles.title}>{t('decription')}</Text>
        <Text style={[styles.subTitle]}>{decription}</Text>
      </View>
    </View>
  );
};

export default TransactionCard;

const styles = StyleSheet.create({
  con: {
    backgroundColor: Colors.mainBack,
    paddingHorizontal: PixelPerfect(16),
    paddingTop: PixelPerfect(15),
    paddingBottom: PixelPerfect(20),
  },
  title: {
    textAlign: 'left',
    color: Colors.black,
    fontSize: PixelPerfect(13),
    fontFamily: Fonts.Regular,
    marginBottom: 4,
    width: '50%',
  },
  subTitle: {
    textAlign: 'left',
    color: Colors.medGray,
    fontSize: PixelPerfect(13),
    fontFamily: Fonts.Regular,
    width: '50%',
  },
});
