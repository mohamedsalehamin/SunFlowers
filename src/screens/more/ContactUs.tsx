import {t} from 'i18next';
import React, {useState} from 'react';
import {
  Keyboard,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {showMessage} from 'react-native-flash-message';
import {useSelector} from 'react-redux';
import {Whatsapp} from 'reactnative-line-awsome';
import {axiosAPI} from '../../api/config';
import MainHeader from '../../components/headers/MainHeader';
import MainInput from '../../components/inputs/MainInput';
import SocialFollowUs from '../../components/other/SocialFollowUs';
import ColoredButton from '../../components/touchables/ColoredButton';
import SafeView from '../../components/views/SafeView';
import {GetCookie} from '../../constants/helpers';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';

const ContactUs = () => {
  const {settingsData} = useSelector((state: RootState) => state.authReducer);

  const [state, setState] = useState({
    name: '',
    email: '',
    telephone: '',
    enquiry: '',
    loading: false,
  });

  const addMessage = async (cb: (success?: boolean) => void) => {
    setState(old => ({...old, loading: true}));
    const cookie = await GetCookie();
    try {
      const {data} = await axiosAPI.post(
        `information/contact&cookie=${cookie}`,
        state,
      );

      if (data.hasOwnProperty('continue')) {
        cb(true);
        showMessage({
          message: t('messageSent'),
          type: 'success',
        });
        setState(old => ({...old, loading: false}));
      } else {
        cb(false);

        const errorArr = [
          'error_name',
          'error_email',
          'error_enquiry',
          'error_telephone',
        ];
        errorArr.forEach(element => {
          if (data.hasOwnProperty(element) && data[element].trim()) {
            showMessage({
              message: data[element],
              type: 'danger',
            });
          }
        });
        setState(old => ({...old, loading: false}));
      }
    } catch (error) {
      cb(false);
    }
  };

  return (
    <SafeView>
      <ScrollView contentContainerStyle={{paddingBottom: PixelPerfect(100)}}>
        <MainHeader title={t('ContactUs')} />

        <Text style={styles.mainTitle}>{t('Follow us on social media')}</Text>
        <SocialFollowUs />

        <Text style={styles.mainTitle}>{t('SendInquiry')}</Text>
        <View style={styles.inputsCon}>
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('Name')}</Text>
          </View>
          <MainInput
            value={state.name}
            style={styles.sharedInput}
            onChangeText={(text: string) =>
              setState(old => ({...old, name: text}))
            }
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('email')}</Text>
          </View>
          <MainInput
            value={state.email}
            keyboardType="email-address"
            style={styles.sharedInput}
            onChangeText={(text: string) =>
              setState(old => ({...old, email: text}))
            }
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('Mobile')}</Text>
          </View>
          <MainInput
            value={state.telephone}
            // keyboardType=""
            style={styles.sharedInput}
            onChangeText={(text: string) =>
              setState(old => ({...old, telephone: text}))
            }
          />
          <View style={styles.titleCon}>
            <Text style={styles.title}>{t('Message')}</Text>
          </View>
          <MainInput
            value={state.enquiry}
            style={[styles.sharedInput, styles.largeInput]}
            onChangeText={(text: string) =>
              setState(old => ({...old, enquiry: text}))
            }
            multiline={true}
            underlineColorAndroid="transparent"
          />

          <View style={{flex: 1, flexDirection: 'row'}}>
            <ColoredButton
              loading={state.loading}
              title={t('send')}
              style={styles.button}
              onPress={() => {
                addMessage(success => {
                  success &&
                    setState(old => ({
                      ...old,
                      name: '',
                      email: '',
                      enquiry: '',
                      telephone: '',
                    })),
                    success && Keyboard.dismiss();
                });
              }}
            />
          </View>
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

export default ContactUs;

const styles = StyleSheet.create({
  inputsCon: {
    alignItems: 'center',
    paddingHorizontal: PixelPerfect(16),
    justifyContent: 'center',
    alignSelf: 'center',
  },
  sharedInput: {
    marginVertical: PixelPerfect(5),
    height: PixelPerfect(50),
  },
  button: {
    marginTop: PixelPerfect(15),
    width: '100%',
    flex: 1,
  },
  largeInput: {
    height: PixelPerfect(100),
    borderRadius: PixelPerfect(20),
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    paddingTop: PixelPerfect(10),
  },
  mainTitle: {
    paddingHorizontal: PixelPerfect(16),
    fontFamily: Fonts.Bold,
    color: Colors.black,
    fontSize: PixelPerfect(16),
    marginBottom: PixelPerfect(17),
    marginTop: PixelPerfect(26),
    textAlign: 'center',
  },
  sharedCircle: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleCon: {
    paddingHorizontal: 25,
    width: '100%',
    marginTop: 10,
    alignSelf: 'flex-start',
  },
  title: {
    fontSize: PixelPerfect(15),
    fontFamily: Fonts.Regular,
    color: Colors.black,
    marginBottom: 8,
    ...SharedStyles.textAlign,
  },
});
