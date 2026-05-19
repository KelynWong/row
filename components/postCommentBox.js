import React, {Component} from 'react';
import {StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity, ScrollView} from 'react-native';
import PropTypes from 'prop-types';

export default class PostCommentBox extends Component {  
  render() {
    const {icon, user, profileNavigation, text} = this.props;
    return (
        <View style={styles.commentBox}>
            <TouchableOpacity style={styles.commentProfileBar} onPress={profileNavigation}>
            <Image source={icon} style={styles.commentProfileIcon}/>
            <Text style={styles.commentProfileText}>{user}</Text>
            </TouchableOpacity>
            <Text style={styles.commentText}>{text}</Text>
        </View>
    );
  }
}

PostCommentBox.propTypes = {
    icon: PropTypes.number.isRequired,
    user: PropTypes.string.isRequired,
    profileNavigation: PropTypes.func.isRequired,
    text: PropTypes.string.isRequired,
};

const styles = StyleSheet.create({
  commentBox:{
    height: 'auto',
    marginTop: 10,
    width: 250,
    backgroundColor: "#B2F3CA",
    borderRadius: 10,
    alignItems: 'center',
  },

  commentProfileBar:{
    height: 40,
    width: "100%",
    marginTop: "3%",
    borderRadius: 50,
    borderColor: "rgb(0, 0, 0)",
    flexDirection: "row",
  },

  commentProfileIcon:{
    height: 30,
    width: 30,
    marginLeft: "5%",
    paddingRight: 10
  },

  commentProfileText:{
    fontSize: 17,
    fontFamily: 'Montserrat-Regular',
    marginLeft: "3%",
    marginTop: "1.2%"
  },

  commentText:{
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
  },
});