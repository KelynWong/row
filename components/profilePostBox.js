import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';

export default class ProfilePostBox extends React.Component {
  render() {
    const {postNavigation, title} = this.props;
    return (
        <TouchableOpacity style={styles.contentTitleBox} onPress={postNavigation}>
          <Text style={styles.contentTitle}>{title}</Text>
        </TouchableOpacity>                 
    );
  }
}

ProfilePostBox.propTypes = {
  postNavigation: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
}

const styles = StyleSheet.create({
 
  contentTitleBox: {
    width: 150,
    height: 100,
    backgroundColor: 'rgb(255,255,255)',
    margin: 10,
    borderRadius: 10,
    justifyContent: 'center'
  },

  contentTitle: {
    fontFamily: 'Montserrat-Regular',
    fontSize: 20,
    alignSelf: 'center',
    marginTop: -5,
  }, 
});
