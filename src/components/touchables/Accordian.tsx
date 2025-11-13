import React, {FC, useEffect, useState} from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  UIManager,
  View,
} from 'react-native';

import {AngleDownSolid, AngleUpSolid} from 'reactnative-line-awsome';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

interface IAccordian {
  title: string;
  content: string;
}

const Accordian: FC<IAccordian> = ({title, children}) => {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (Platform.OS === 'android') {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);
  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(old => !old);
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={toggleExpand}>
        <View style={styles.header}>
          <Text style={[styles.title]}>{title}</Text>
          <View style={styles.plus}>
            <AngleDownSolid
              height={PixelPerfect(20)}
              width={PixelPerfect(20)}
              fill={'#FFF29D'}
            />
          </View>
        </View>
      </Pressable>
      {expanded && (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginTop: PixelPerfect(10),
            alignItems: 'flex-start',
          }}>
          {children}
        </View>
      )}
    </View>
  );
};

export default Accordian;
const styles = StyleSheet.create({
  container: {
    marginVertical: PixelPerfect(10),
    marginHorizontal: PixelPerfect(16),
  },
  title: {
    fontFamily: Fonts.SemiBold,
    color: '#FFF29D',
    fontSize: PixelPerfect(13),
    flex: 1,
    textAlign: 'left',
  },
  header: {
    paddingHorizontal: PixelPerfect(26),
    // marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    backgroundColor: '#344B47',
    borderRadius: PixelPerfect(23),
    height: PixelPerfect(45),
  },
  plus: {
    // marginLeft: 'auto',
    // fontSize: 30,
    // color: '#CCCCCC',
    // marginStart: PixelPerfect(10),
  },
  child: {marginBottom: 10},
  contentText: {
    fontFamily: Fonts.Regular,
    lineHeight: 23,
    textAlign: 'left',
    color: Colors.medGray,
  },
});
