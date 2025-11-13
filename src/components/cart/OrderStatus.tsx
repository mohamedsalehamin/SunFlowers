import {t} from 'i18next';
import React, {FC} from 'react';
import {View, Text, StyleSheet, StyleProp, ViewStyle} from 'react-native';
import {SmallTick, XIcon} from '../../assets/svg/icons';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

const OrderStatus: FC = ({style, order_status_id}) => {
  const isCompleted = statuses => statuses.includes(Number(order_status_id));
  const isCanceled = statuses => statuses.includes(Number(order_status_id));

  console.log('order_status_id', order_status_id);

  console.log('isCompleted([1, 2, 3, 5])', isCompleted([1, 2, 3, 5]));

  return (
    <>
      <View style={[styles.con, style]}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View>
            <View
              style={[
                styles.cyrcle,
                {
                  backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                    ? '#d0021b'
                    : Colors.medGreen,
                },
              ]}>
              {isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16]) ? (
                <XIcon size={PixelPerfect(16)} color={Colors.mainBack} />
              ) : (
                <SmallTick />
              )}
            </View>
          </View>

          <View
            style={[
              styles.line,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([1, 2, 3, 5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}
          />
          <View
            style={[
              styles.cyrcle,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([2, 3, 5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}>
            <SmallTick />
          </View>
          <View
            style={[
              styles.line,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([2, 3, 5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}
          />
          <View
            style={[
              styles.cyrcle,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}>
            <SmallTick />
          </View>
          <View
            style={[
              styles.line,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([3, 5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}
          />
          <View
            style={[
              styles.cyrcle,
              {
                backgroundColor: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([3, 5])
                  ? Colors.medGreen
                  : Colors.veryLightGray,
              },
            ]}>
            <SmallTick />
          </View>
        </View>
        <View style={{width: '100%', flexDirection: 'row'}}>
          <Text
            style={[
              styles.statusText,
              {
                textAlign: 'left',
                color: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? '#E53838'
                  : isCompleted([1, 2, 3, 5])
                  ? Colors.medGreen
                  : Colors.medGray,
              },
            ]}>
            {isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
              ? `${t('Canceled Order')}`
              : `${t('Pending')}`}
          </Text>
          <Text
            style={[
              styles.statusText,
              {
                textAlign: 'center',
                color: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([2, 3, 5])
                  ? Colors.medGreen
                  : Colors.medGray,
              },
            ]}>
            {t('Processing')}
          </Text>
          <Text
            style={[
              styles.statusText,
              {
                textAlign: 'center',
                color: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([3, 5])
                  ? Colors.medGreen
                  : Colors.medGray,
              },
            ]}>
            {t('Shipped')}
          </Text>
          <Text
            style={[
              styles.statusText,
              {
                textAlign: 'right',
                color: isCanceled([0, 7, 8, 10, 11, 12, 13, 14, 16])
                  ? Colors.veryLightGray
                  : isCompleted([5])
                  ? Colors.medGreen
                  : Colors.medGray,
              },
            ]}>
            {t('Complete')}
          </Text>
        </View>
      </View>
    </>
  );
};

export default OrderStatus;

const styles = StyleSheet.create({
  con: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  cyrcle: {
    height: PixelPerfect(20),
    width: PixelPerfect(20),
    backgroundColor: Colors.veryLightGray,
    borderRadius: PixelPerfect(20),
    ...SharedStyles.centred,
  },
  line: {
    flex: 5,
    backgroundColor: Colors.veryLightGray,
    height: 5,
    marginHorizontal: 2,
  },
  statusText: {
    flex: 1,
    fontSize: PixelPerfect(12),
    fontFamily: Fonts.Regular,
  },
});
