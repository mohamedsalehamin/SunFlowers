import React from 'react';
import {View, TouchableOpacity, Text, FlatList, StyleSheet} from 'react-native';
import {connect} from 'react-redux';
import {Colors, PixelPerfect} from '../../../styles/stylesConstants';
import Radio from '../../../components/touchables/Radio';
import RoundSelector from '../../../components/touchables/RoundSelector';
import PopUp from '../../../components/views/PopUp';
import {SharedStyles} from '../../../styles/sharedStyles';
import i18next from 'i18next';
class RadioGroup extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      product_option_id: props.product_option_id,
      selectedValue: {},
      options: props.options,
      selectPoupup: false,
    };
  }
  onRadioButtonPress(option) {
    let selectedValue = option;
    this.setState({
      selectedValue: selectedValue,
    });
    this.props.setProductOption(
      this.state.product_option_id,
      option?.product_option_value_id,
    );
    this.setState({selectPoupup: false});
  }
  renderOption(option) {
    let isActive =
      this.state.selectedValue?.product_option_value_id ==
      option.product_option_value_id;

    return (
      <Radio
        label={option.name}
        active={isActive}
        onPress={() => this.onRadioButtonPress(option)}
      />
    );
  }

  render() {
    return (
      <View style={{flex: 1, alignItems: 'flex-start'}}>
        <RoundSelector
          title={
            !this.state.selectedValue?.name
              ? i18next.t('select')
              : this.state.selectedValue?.name
          }
          onPress={() => this.setState({selectPoupup: true})}
          style={styles.sharedSelectors}
          iconColor={'#B7B7B7'}
        />
        <PopUp
          visible={this.state.selectPoupup}
          onRequestClose={() => this.setState({selectPoupup: false})}>
          <View style={{paddingHorizontal: PixelPerfect(16)}}>
            <FlatList
              data={this.state.options}
              renderItem={({item}) => this.renderOption(item)}
              keyExtractor={o => o.product_option_value_id}
            />
          </View>
        </PopUp>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  sharedSelectors: {
    backgroundColor: Colors.mainBack,
    marginBottom: 10,
    height: 50,
    flex: 1,
  },
});

export default RadioGroup;
