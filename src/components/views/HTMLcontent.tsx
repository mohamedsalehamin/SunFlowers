import React from 'react';
import HTML, {defaultSystemFonts} from 'react-native-render-html';
import {Dimensions} from 'react-native';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
const systemFonts = [...defaultSystemFonts, Fonts.Medium, Fonts.Bold];

const {width} = Dimensions.get('window');
const HtmlContent = ({content}: any) => {
  return (
    <HTML
      tagsStyles={{
        div: {
          paddingHorizontal: PixelPerfect(16),
          textAlign: 'left',
        },
        img: {
          marginHorizontal: PixelPerfect(16),
          textAlign: 'left',
        },
        h1: {
          fontFamily: Fonts.Medium,
          marginBottom: PixelPerfect(20),
          textAlign: 'left',
          color: Colors.black,
        },
        h2: {
          fontFamily: Fonts.Medium,
          marginBottom: PixelPerfect(20),
          textAlign: 'left',
          color: Colors.black,
        },
        h3: {
          fontFamily: Fonts.Medium,
          marginBottom: PixelPerfect(20),
          textAlign: 'left',
          color: Colors.black,
        },
        strong: {fontFamily: Fonts.Medium, fontSize: 12},
        span: {
          fontFamily: Fonts.Medium,
          marginBottom: 5,
          fontSize: PixelPerfect(14),
          textAlign: 'left',
          color: Colors.black,
        },
        p: {
          fontFamily: Fonts.Medium,
          marginBottom: 10,
          fontSize: PixelPerfect(14),
          textAlign: 'left',
          color: Colors.black,
          paddingHorizontal: PixelPerfect(16),
          textAlign: 'left',
        },
        b: {
          fontFamily: Fonts.Bold,
          fontSize: PixelPerfect(14),
          textAlign: 'left',
          color: Colors.black,
        },
      }}
      source={{html: content}}
      contentWidth={width}
      systemFonts={systemFonts}
    />
  );
};

export default HtmlContent;
