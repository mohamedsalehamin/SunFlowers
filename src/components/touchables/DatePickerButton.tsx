import {Pressable, StyleSheet, Text, View} from 'react-native';
import React, {FC, useContext} from 'react';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {Calendar} from 'reactnative-line-awsome';
// import {
//   Colors,
//   PixelPerfect,
//   sharedHorizontalVal,
// } from '../../constants/styleConstants';
// import {CalendarIcon} from '../../assets/SVG';

const DatePickerButton: FC<{onPress: () => void; dateText?: string}> = ({
  onPress,
  dateText,
}) => {
  return (
    <Pressable onPress={onPress} style={[styles.container]}>
      <Text style={[styles.textStyle, {fontFamily: Fonts.Medium}]}>
        {dateText}
      </Text>
      <Calendar
        fill={'#9093A3'}
        width={PixelPerfect(24)}
        height={PixelPerfect(24)}
      />
      {/* <CalendarIcon fill={'red'} width={PixelPerfect(24)} /> */}
    </Pressable>
  );
};

export default DatePickerButton;

const styles = StyleSheet.create({
  container: {
    height: PixelPerfect(50),
    width: '100%',
    flexDirection: 'row',
    borderRadius: 30,
    overflow: 'hidden',
    // borderWidth: 1,
    paddingHorizontal: 20,
    justifyContent: 'center',
    alignItems: 'center',
    display: 'flex',
    backgroundColor: '#F2F2F2',
    marginBottom: PixelPerfect(10),
  },
  textStyle: {
    fontSize: PixelPerfect(14),
    color: '#9B9B9B',
    flex: 1,
    lineHeight: PixelPerfect(48),
    height: PixelPerfect(48),
    textAlign: 'left',
    // textAlignVertical: 'center',
    // backgroundColor: 'red',
    // alignItems: 'center',
    // justifyContent: 'center',
  },
});
