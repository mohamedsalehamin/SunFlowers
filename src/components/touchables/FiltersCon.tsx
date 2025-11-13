import {t} from 'i18next';
import React, {FC} from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useSelector} from 'react-redux';
import {ChevronDown, FilterIcon, SortIcon} from '../../assets/svg/icons';
import {RootState} from '../../store/store';
import {SharedStyles} from '../../styles/sharedStyles';
import {Colors, Fonts, PixelPerfect} from '../../styles/stylesConstants';
import RoundSelector from './RoundSelector';

interface IFiltersCon {
  onFilterPress: () => void;
  onSortPress: () => void;
  hasFilter: boolean;
  hasArrow: boolean;
}
const FiltersCon: FC<IFiltersCon> = ({
  onFilterPress,
  hasFilter = false,
  onSortPress,
  hasArrow = true,
  oldSort = true,
  sortLabel,
}) => {
  const {categoriesAllData} = useSelector(
    (state: RootState) => state.productsReducer,
  );

  return (
    <View style={styles.con}>
      {hasFilter && (
        <Pressable style={styles.filterCon} onPress={onFilterPress}>
          <FilterIcon />
          <Text style={styles.textShared}>{t('searchFilters')}</Text>
          <ChevronDown />
        </Pressable>
      )}
      {oldSort ? (
        <Pressable
          style={[
            styles.sortCon,
            !hasFilter && {
              justifyContent: 'flex-start',
            },
          ]}
          onPress={onSortPress}>
          <SortIcon />

          <Text style={styles.textShared}>{t('sortBy')}</Text>
          <ChevronDown />
          {/* {hasArrow && <ChevronDown />} */}
          {/* {!hasArrow && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: PixelPerfect(10),
              borderWidth: PixelPerfect(1),
              padding: PixelPerfect(5),
              borderRadius: PixelPerfect(20),
              height: PixelPerfect(40),
              flex: 1,
            }}>
            <Text>sfdfd</Text>
            <ChevronDown />
          </View>
        )} */}
        </Pressable>
      ) : (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: PixelPerfect(10),
            marginHorizontal: PixelPerfect(16),
            flex: 1,
          }}>
          <Text style={styles.textShared}>{t('sortBy')}</Text>

          <View style={{flex: 1}}>
            <RoundSelector
              title={sortLabel}
              onPress={() => onSortPress()}
              style={styles.sharedSelectors}
              iconColor={'#B7B7B7'}
            />
            {/* <SelectGroup
                product_option_id={option.product_option_id}
                setProductOption={(product_option_id, option_value_id) =>
                  dispatch(setProductOption(product_option_id, option_value_id))
                }
                RemoveProductOption={() =>
                  dispatch(removeProductOption(option.product_option_id))
                }
                options={option.product_option_value || option.option_value}
              /> */}
          </View>
        </View>
      )}
    </View>
  );
};

export default FiltersCon;

const styles = StyleSheet.create({
  con: {
    // paddingVertical: 11,
    flexDirection: 'row',
    // paddingHorizontal: 16,
    // flex: 1,
    // justifyContent: 'flex-start',
  },
  filterCon: {
    flexDirection: 'row',
    // flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  sortCon: {
    flexDirection: 'row',
    // flex: 1,
    ...SharedStyles.centred,
    paddingHorizontal: PixelPerfect(16),
    gap: PixelPerfect(5),
  },
  compareCon: {
    flexDirection: 'row',
    flex: 1,
    justifyContent: 'flex-end',
  },
  textShared: {
    color: Colors.black,
    fontSize: PixelPerfect(14),
    fontFamily: Fonts.SemiBold,
    marginEnd: 5,
  },
  compareNum: {
    color: Colors.medGray,
    fontSize: PixelPerfect(28),
    fontFamily: Fonts.Medium,
  },
  sharedSelectors: {
    backgroundColor: Colors.mainBack,
    // marginBottom: 10,
    height: 50,
    // flex: 1,
  },
});
