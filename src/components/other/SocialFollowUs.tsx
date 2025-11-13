import React from 'react';
import {Linking, Pressable, StyleSheet, View} from 'react-native';

import {useSelector} from 'react-redux';
import {FacebookF, Instagram, Twitter, Whatsapp} from 'reactnative-line-awsome';
import {RootState} from '../../store/store';
import {PixelPerfect} from '../../styles/stylesConstants';

const SocialFollowUs = ({style}: any) => {
  const {contact} = useSelector((state: RootState) => state.authReducer);

  return (
    <View style={[styles.con, style]}>
      <Pressable
        style={[styles.sharedCircle, {backgroundColor: '#F1F1F1'}]}
        onPress={() => Linking.openURL(`https://wa.me/${contact.phone}`)}>
        <Whatsapp
          fill="#000"
          height={PixelPerfect(13)}
          width={PixelPerfect(13)}
        />
      </Pressable>
      <Pressable
        onPress={() => Linking.openURL(contact.instagram)}
        style={[styles.sharedCircle, {backgroundColor: '#F1F1F1'}]}>
        <Instagram
          fill="#000"
          height={PixelPerfect(13)}
          width={PixelPerfect(13)}
        />
      </Pressable>
      <Pressable
        onPress={() => Linking.openURL(contact.twitter)}
        style={[styles.sharedCircle, {backgroundColor: '#F1F1F1'}]}>
        <Twitter
          fill="#000"
          height={PixelPerfect(13)}
          width={PixelPerfect(13)}
        />
      </Pressable>
      <Pressable
        onPress={() => Linking.openURL(contact.facebook)}
        style={[styles.sharedCircle, {backgroundColor: '#F1F1F1'}]}>
        <FacebookF
          fill="#000"
          height={PixelPerfect(13)}
          width={PixelPerfect(13)}
        />
      </Pressable>
    </View>
  );
};

export default SocialFollowUs;

const styles = StyleSheet.create({
  con: {
    flexDirection: 'row',
    marginHorizontal: PixelPerfect(16),
    gap: PixelPerfect(10),
    justifyContent: 'center',
  },
  sharedCircle: {
    height: PixelPerfect(40),
    width: PixelPerfect(40),
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  maroofIcon: {
    height: PixelPerfect(40),
    width: PixelPerfect(40),
  },
});
