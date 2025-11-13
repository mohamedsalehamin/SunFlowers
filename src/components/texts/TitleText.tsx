import {
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import React, {FC} from 'react';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import {extractSVG} from '../../constants/helpers';
import {SvgXml} from 'react-native-svg';

interface ITitleText {
  title: String;
  subTitle: any;
  style?: StyleProp<ViewStyle>;
  styleSubTitle?: StyleProp<TextStyle>;
}

const TitleText: FC<ITitleText> = ({title, subTitle, style, styleSubTitle}) => {
  const subTitleNew = extractSVG(subTitle);
  return (
    <View style={[styles.con, style]}>
      <Text style={styles.title}>{title}</Text>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: PixelPerfect(5),
        }}>
        <Text style={styles.subTitle}>{subTitleNew.text}</Text>
        {subTitleNew.svg && (
          <SvgXml
            xml={subTitleNew.svg}
            fill={Colors.mainColor}
            width={14}
            height={14}
          />
        )}
      </View>
    </View>
  );
};

export default TitleText;

const styles = StyleSheet.create({
  con: {
    flex: 1,
  },
  title: {
    textAlign: 'left',
    color: Colors.black,
    fontSize: PixelPerfect(13),
    fontFamily: Fonts.Regular,
    marginBottom: 4,
  },
  subTitle: {
    textAlign: 'left',
    color: Colors.mainColor,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.Regular,
  },
});
