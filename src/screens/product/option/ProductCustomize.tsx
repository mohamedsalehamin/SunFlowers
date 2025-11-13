import {t} from 'i18next';
import React, {useEffect, useState} from 'react';
import {View, StyleSheet, Text, FlatList, Button} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import MainInput from '../../../components/inputs/MainInput';
import CheckBoxRound from '../../../components/touchables/CheckBoxRound';
import RoundSelector from '../../../components/touchables/RoundSelector';
import PopUp from '../../../components/views/PopUp';
import {
  removeProductOption,
  SetGroupOfProductOption,
  setProductOption,
} from '../../../store/actions/productsActions';
import {RootState} from '../../../store/store';
import {SharedStyles} from '../../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../../styles/stylesConstants';
import RadioGroup from './RadioGroup';
import DateTimePicker from './DateTime';
import CheckboxGroup from './CheckboxGroup';
import Radio from '../../../components/touchables/Radio';
import SelectGroup from './SelectGroup';

export const ProductCustomize = () => {
  const dispatch = useDispatch();
  const {selecedOptions} = useSelector(
    (state: RootState) => state.productsReducer,
  );

  const {singleProduct} = useSelector(
    (state: RootState) => state.productsReducer,
  );

  function onTextChange(product_option_id, text) {
    if (text === '') {
      dispatch(removeProductOption(product_option_id));
      return;
    }
    dispatch(setProductOption(product_option_id, text));
  }
  const getOptionValue = (product_option_id: number) => {
    const option = selecedOptions.find(
      option => option.product_option_id === product_option_id,
    );

    return option ? option?.option_value_id : '';
  };

  const renderRightComponenet = React.useMemo(() => {
    return (option: any) => {
      switch (option.type) {
        case 'radio':
          return (
            <View>
              <Text
                style={[
                  styles.title,
                  {fontSize: PixelPerfect(15), fontFamily: Fonts.Regular},
                ]}>
                {option.name} {option.required == '0' ? t('(optional)') : ''}
              </Text>

              <View style={{flexDirection: 'row'}}>
                <RadioGroup
                  product_option_id={option.product_option_id}
                  // SetProductOption={this.props.SetProductOption}
                  options={option.product_option_value || option.option_value}
                />
              </View>
            </View>
          );
        case 'select':
          return (
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                gap: PixelPerfect(10),
              }}>
              <Text
                style={[
                  styles.title,
                  {fontSize: PixelPerfect(15), fontFamily: Fonts.Regular},
                ]}>
                {option.name} {option.required == '0' ? t('(optional)') : ''}
              </Text>

              <View style={{flexDirection: 'row', flex: 1}}>
                <SelectGroup
                  product_option_id={option.product_option_id}
                  setProductOption={(product_option_id, option_value_id) =>
                    dispatch(
                      setProductOption(product_option_id, option_value_id),
                    )
                  }
                  RemoveProductOption={() =>
                    dispatch(removeProductOption(option.product_option_id))
                  }
                  options={option.product_option_value || option.option_value}
                />
              </View>
            </View>
          );
        case 'checkbox':
          return (
            <View>
              <View
                style={{flexDirection: 'row', marginBottom: PixelPerfect(20)}}>
                <CheckboxGroup
                  product_option_id={option.product_option_id}
                  setProductOption={(arr: []) =>
                    dispatch(setProductOption(arr))
                  }
                  RemoveProductOption={() =>
                    dispatch(removeProductOption(option.product_option_id))
                  }
                  options={option.product_option_value || option.option_value}
                />
              </View>
            </View>
          );
        case 'text':
          return (
            <View style={{paddingBottom: 5}}>
              <Text style={styles.title}>
                {option.name} {option.required == '0' ? t('(optional)') : ''}
              </Text>

              <MainInput
                placeholder={option.value}
                onChangeText={text =>
                  onTextChange(option.product_option_id, text)
                }
                // otherProps={{value: getOptionValue(option.product_option_id)}}
              />
            </View>
          );
        case 'textarea':
          return (
            <View style={{paddingBottom: 5}}>
              <Text style={styles.title}>
                {option.name} {option.required == '0' ? t('(optional)') : ''}
              </Text>
              <MainInput
                placeholder={
                  option.option_id == 14
                    ? t('Maximum 40 characters')
                    : option.value
                }
                onChangeText={text => {
                  if (option.option_id == 14) {
                    const limitedText = text.slice(0, 40);
                    onTextChange(option.product_option_id, limitedText);
                  } else {
                    onTextChange(option.product_option_id, text);
                  }
                }}
                style={styles.largeInput}
                value={getOptionValue(option.product_option_id)}
              />
            </View>
          );
        case 'time':
        case 'datetime':
        case 'date':
          return (
            <View>
              <Text style={[styles.title]}>
                {option.name} {option.required == '0' ? t('(optional)') : ''}
              </Text>
              <View style={{flexDirection: 'row'}}>
                <DateTimePicker
                  product_option_id={option.product_option_id}
                  name={option.name}
                  type={option.type}
                  SetProductOption={() => dispatch(setProductOption())}
                />
              </View>
            </View>
          );
        case 'file':
          return <Text>file</Text>;
      }
      return null;
    };
  }, [selecedOptions]);

  return (
    <View>
      {singleProduct?.options ? (
        <>
          <Text
            style={{
              color: Colors.mainColor,
              fontFamily: Fonts.Bold,
              fontSize: PixelPerfect(14),
              marginVertical: PixelPerfect(10),
              textDecorationLine: 'underline',
              textAlign: 'left',
            }}>
            {t('Available options')}
          </Text>
          {singleProduct?.options.map((i: any) => renderRightComponenet(i))}
        </>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    fontSize: PixelPerfect(15),
    marginBottom: PixelPerfect(5),
    fontFamily: Fonts.Regular,
    color: Colors.mainColor,
    ...SharedStyles.textAlign,
  },
  largeInput: {
    marginVertical: PixelPerfect(5),
    height: PixelPerfect(100),
    borderRadius: PixelPerfect(20),
    justifyContent: 'flex-start',
    alignItems: 'baseline',
    paddingTop: PixelPerfect(10),
  },
});
