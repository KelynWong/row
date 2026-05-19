import React from 'react';
import {StyleSheet, Text, TouchableOpacity, Image} from 'react-native';
import PropTypes from 'prop-types';

export default class ProfileLikesBox extends React.Component {
  render() {
    const {postNavigation, title, icon} = this.props;
    return (
        <TouchableOpacity style={styles.contentTitleBox} onPress={postNavigation}>
          <Text style={styles.contentTitle}>{title}</Text>
          <Image source={icon} style={styles.contentHeartIcon} />
        </TouchableOpacity>         
    );
  }
}

ProfileLikesBox.propTypes = {
  postNavigation: PropTypes.func.isRequired,
  title: PropTypes.string.isRequired,
  icon: PropTypes.number.isRequired,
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
    marginTop: 50,
  },

  contentHeartIcon: {
    height: 30, 
    width: 30, 
    alignSelf: 'center', 
    marginTop: 10,
    marginBottom: 50
  },
});
