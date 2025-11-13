import {useNavigation} from '@react-navigation/native';
import {t} from 'i18next';
import React, {useState} from 'react';
import {
  I18nManager,
  Image,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import {useDispatch, useSelector} from 'react-redux';
import {CameraSolid, Whatsapp} from 'reactnative-line-awsome';
import {mainUrl} from '../../api/config';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import IntlPhoneInput from '../../components/IntlPhoneInput';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {editProfile} from '../../store/actions/authActions';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {
  ColorWithOpacity,
  Colors,
  Fonts,
  PixelPerfect,
} from '../../styles/stylesConstants';

const EditInfoScreen = () => {
  const {userData, loader, settingsData} = useSelector(
    (state: RootState) => state.authReducer,
  );

  const dispatch = useDispatch();
  const navigation: any = useNavigation();

  const [state, setState] = useState({
    phonecode: userData.phonecode,
    firstname: userData.firstname,
    lastname: userData.lastname,
    telephone: userData.telephone,
    email: userData.email,
    image: {uri: mainUrl + userData.image},
  });

  const editProfileHandler = () => {
    // if (regexSaudiNumber.test(state.telephone)) {
    let formData = new FormData();
    if (state.image?.type) {
      formData.append('imageSrc', state.image);
      formData.append('image', 'catalog/' + state.image?.name);
    }

    formData.append('email', state.email);
    formData.append('firstname', state.firstname);
    formData.append('lastname', state.lastname);
    formData.append('telephone', state.telephone);
    console.log(formData);

    dispatch(
      editProfile(
        formData,
        success => success && navigation.navigate('MyProfile'),
      ),
    );
    // } else {
    //   showMessage({
    //     message: t('invalidPhone'),
    //     type: 'danger',
    //   });
    // }
  };
  const onChangeText = ({
    dialCode,
    unmaskedPhoneNumber,
    phoneNumber,
    isVerified,
  }) => {
    setState(old => ({
      ...old,
      telephone: dialCode + unmaskedPhoneNumber,
    }));
    // }
  };
  const picImageHandler = async () => {
    await launchImageLibrary(
      {mediaType: 'photo', selectionLimit: 1},
      response => {
        console.log('response?.assets', response?.assets);

        if (response?.assets) {
          setState(old => ({
            ...old,
            image: {
              name: response.assets[0]?.fileName,
              uri: response.assets[0]?.uri,
              type: response.assets[0]?.type,
            },
          }));
        }
      },
    );
  };
  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: 50}}>
        <MainHeader title={t('EditAccount')} />
        <Pressable style={styles.imageBox} onPress={picImageHandler}>
          <Image
            source={{uri: state.image.uri}}
            resizeMode="cover"
            style={[
              styles.image,
              {borderRadius: 100},
              {width: 100, height: 100},
            ]}
          />
          <View style={styles.camera}>
            <CameraSolid
              fill="#000"
              height={PixelPerfect(16)}
              width={PixelPerfect(16)}
            />

            {/* <FontAwesomeIcon
              color={Colors.mainColor}
              icon={faCamera}
              size={PixelPerfect(15)}
            /> */}
          </View>
        </Pressable>
        <View style={styles.centerView}>
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('firstName')}</Text>
          </View>
          <MainInput
            value={state.firstname}
            onChangeText={inputText =>
              setState(old => ({...old, firstname: inputText}))
            }
            styleInput={styles.input}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('lastName')}</Text>
          </View>
          <MainInput
            value={state.lastname}
            onChangeText={inputText =>
              setState(old => ({...old, lastname: inputText}))
            }
            styleInput={styles.input}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('Mobile')}</Text>
          </View>
          <IntlPhoneInput
            containerStyle={{
              borderRadius: 50,
              borderColor: '#E5E5E5',
              paddingHorizontal: PixelPerfect(20),
              backgroundColor: '#F2F2F2',
            }}
            value={state.telephone}
            lang={I18nManager.isRTL ? 'ar' : 'en'}
            defaultCountry={'+966'}
            onChangeText={onChangeText}
            filterText={t('Filter')}
            closeText={t('Close')}
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('email')}</Text>
          </View>
          <MainInput
            value={state.email}
            onChangeText={inputText =>
              setState(old => ({...old, email: inputText}))
            }
            styleInput={styles.input}
          />

          <ColoredButton
            title={t('saveChanges')}
            style={{marginTop: 20}}
            onPress={editProfileHandler}
            loading={loader}
          />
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

export default EditInfoScreen;

const styles = StyleSheet.create({
  con: {},
  centerView: {
    alignItems: 'center',
    paddingHorizontal: PixelPerfect(16),
    marginTop: 12,
  },
  titleCon: {
    paddingHorizontal: 25,
    width: '100%',
    marginTop: 10,
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginBottom: 8,
    ...SharedStyles.textAlign,
  },
  input: {
    color: ColorWithOpacity(Colors.black, 0.5),
  },
  imageBox: {
    width: 100,
    height: 100,
    borderRadius: 100,
    backgroundColor: '#fff',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: 'rgba(55,165,155,0.1 )',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    marginTop: PixelPerfect(20),
  },
  camera: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: PixelPerfect(30),
    height: PixelPerfect(30),
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondColor,
  },
});
