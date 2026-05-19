import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import PropTypes from 'prop-types';

export default class ExploreSuggestions extends React.Component {
    render() {
        const {text, onPressAction} = this.props;
        return (
            <TouchableOpacity style={{ width: 115 }} onPress={onPressAction}>
              <Text style={styles.suggestionBarText}>{text}</Text>
            </TouchableOpacity>                  
        );
    }
}

ExploreSuggestions.propTypes = {
    text: PropTypes.string.isRequired,
    onPressAction: PropTypes.func.isRequired,
}

const styles = StyleSheet.create({
  suggestionBarText: {
    fontFamily: 'Montserrat-Regular',
    color: 'rgb(255,255,255)',
    fontSize: 18,
    alignSelf: 'center'
  },
});