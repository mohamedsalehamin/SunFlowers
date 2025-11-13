import {
  Image,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {FC, useState} from 'react';
import {
  Colors,
  ColorWithOpacity,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';
import {t} from 'i18next';
import {CloseIcon} from '../../assets/svg/icons';
import {SharedStyles} from '../../styles/sharedStyles';
import ImagePickerLib from 'react-native-image-crop-picker';
import ColoredButton from '../touchables/ColoredButton';
import {axiosAPI} from '../../api/config';
import axios from 'axios';

interface Props {
  selected: string | string[];
  onPress?: () => void;
  cb?: (fileName: string, data: any) => void;
  style?: StyleProp<ViewStyle>;
  isOneImage?: boolean;
  oneImageURL?: string;
  multiImages?: string[] | boolean;
  copyType?: string;
}

const ImagePicker: FC<Props> = ({
  selected,
  onPress,
  style,
  isOneImage,
  oneImageURL,
  multiImages,
  copyType,
  cb,
}) => {
  const [state, setState] = useState({
    oneImageName: selected,
    oneImageURL: '',
    multiImagesNames: selected,
    imageURIs: multiImages,
    finishSelect: false,
    isImageSelected: false,
  });

  const pickImage = async (cb: () => void) => {
    const options = isOneImage
      ? {
          width: 300,
          height: 400,
          cropping: true,
        }
      : {multiple: true};

    ImagePickerLib.openPicker(options).then(selected => {
      if (isOneImage) {
        const fileName = selected.path.substring(
          selected.path.length - 20,
          selected.path.length,
        );

        console.log('fileName', fileName);
        setState((old: any) => ({
          ...old,
          oneImageURL: selected.path,
          oneImageName: fileName,
          isImageSelected: true,
        }));

        cb(fileName, selected);
      } else if (!isOneImage) {
        const fileNames = selected.map((item, index) =>
          item.path.substring(item.path.length - 8, item.path.length),
        );

        setState((old: any) => ({
          ...old,
          imageURIs: selected,
          finishSelect: true,
          multiImagesNames: fileNames.join(', '),
        }));
      }
    });
  };

  return (
    <View style={style}>
      {/* <Pressable style={[styles.con]} onPress={pickImage}> */}
      <View style={[styles.con]}>
        <Text style={styles.selectedText} numberOfLines={1}>
          {isOneImage ? state.oneImageName : state.multiImagesNames}
        </Text>
        <ColoredButton
          title={t('selectFile')}
          style={styles.button}
          styleTitle={styles.buttonTitle}
          onPress={() => pickImage(cb)}
        />
      </View>

      {isOneImage &&
        state.isImageSelected && ( // this to select just single image like license
          <View style={{marginHorizontal: PixelPerfect(50)}}>
            <Image
              style={styles.borderedImage}
              source={{
                uri: state.oneImageURL ? state.oneImageURL : oneImageURL,
              }}
            />
          </View>
        )}

      {multiImages && (
        <ScrollView horizontal contentContainerStyle={styles.scrollImageCont}>
          {state?.imageURIs?.map(
            (item: string | {path: string}, index: number) => (
              <View key={index} style={{marginRight: PixelPerfect(32)}}>
                <TouchableOpacity style={styles.closeIconCont}>
                  <CloseIcon
                    fill={Colors.mainBack}
                    height={PixelPerfect(30)}
                    width={PixelPerfect(30)}
                  />
                </TouchableOpacity>
                <Image
                  style={styles.borderedImage}
                  source={{uri: state.finishSelect ? item.path : item}}
                />
              </View>
            ),
          )}
        </ScrollView>
      )}
    </View>
  );
};

export default ImagePicker;

const styles = StyleSheet.create({
  con: {
    width: '100%',
    flexDirection: 'row',
    backgroundColor: Colors.mainBack,
    borderRadius: PixelPerfect(60),
    overflow: 'hidden',
    alignItems: 'center',
    height: PixelPerfect(100),
    paddingVertical: PixelPerfect(10),
    paddingRight: PixelPerfect(10),
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  selectedText: {
    fontSize: PixelPerfect(28),
    fontFamily: Fonts.Regular,
    color: ColorWithOpacity('#0D0E10', 0.5),
    flex: 1,
    marginHorizontal: 27,
    textAlign: 'left',
  },
  button: {
    height: '90%',
    backgroundColor: '#C1C1C1',
    width: PixelPerfect(220),
  },
  buttonTitle: {
    fontSize: PixelPerfect(30),
    fontFamily: Fonts.Medium,
  },
  borderedImage: {
    height: PixelPerfect(120),
    width: PixelPerfect(120),
    backgroundColor: Colors.lightGray,
    borderRadius: PixelPerfect(10),
    marginTop: 10,
  },
  scrollImageCont: {
    flexDirection: 'row',
    paddingLeft: PixelPerfect(50),
  },
});
