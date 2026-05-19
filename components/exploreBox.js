import React from 'react';
import { StyleSheet, Text, View, ImageBackground, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import PushNotification from 'react-native-push-notification';
import PropTypes from 'prop-types';

const tick = require('../images/tick.png');
const cross = require('../images/cross.png');

export default class ExploreBox extends React.Component {
  sendVotedLocalNotification() {
    PushNotification.localNotification({
      subText:"Success",
      title: "Voted!",
      message:"You can have contributed your vote!",
      color: "#34eb46"
    });
  }

  render() {
    const {icon, user, title, text, profileNavigation, postNavigation} = this.props;
    return (
        <View style={styles.body}>
            <TouchableOpacity style={styles.bodyProfileBar} onPress={profileNavigation}>
                <Image source={icon} style={styles.bodyProfileIcon} />
                <Text style={styles.bodyProfileText}>{user}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={postNavigation}>
                <View style={styles.bodyTopBar}>
                    <Text style={styles.bodyTitle}>{title}</Text>
                </View>

                <Text style={styles.bodyText}>{text}</Text>
            </TouchableOpacity>

            <View style={styles.bodyIconsBar}>
                <TouchableOpacity onPress={this.sendVotedLocalNotification}><Image source={cross} style={[styles.bodyIcons, { height: 43, width: 43, marginTop: 4 }]} /></TouchableOpacity>
                <TouchableOpacity onPress={this.sendVotedLocalNotification}><Image source={tick} style={[styles.bodyIcons, { height: 50, width: 50, }]} /></TouchableOpacity>
            </View>
        </View>
    );
  }
}

ExploreBox.propTypes = {
    icon: PropTypes.number.isRequired,
    user: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    profileNavigation: PropTypes.func.isRequired,
    postNavigation: PropTypes.func.isRequired,
};


const styles = StyleSheet.create({
  body: {
    height: 320,
    width: 300,
    backgroundColor: "rgb(255,255,255)",
    borderRadius: 20,
    marginTop: '6%',
    alignItems: 'center',
  },

  bodyProfileBar: {
    height: 45,
    width: "90%",
    marginTop: "5%",
    borderRadius: 50,
    borderColor: "rgb(0, 0, 0)",
    borderWidth: 1,
    backgroundColor: "#D7F1FF",
    flexDirection: "row",
  },

  bodyProfileIcon: {
    height: 35,
    width: 35,
    marginLeft: "5%",
    marginTop: "2%",
    paddingRight: 10
  },

  bodyProfileText: {
    fontSize: 20,
    marginLeft: "3%",
    marginTop: "3%",
    fontFamily: 'Montserrat-Regular',
  },

  bodyTitle: {
    fontSize: 25,
    textAlign: "center",
    marginTop: '5%',
    marginLeft: 3,
    fontFamily: 'Montserrat-Regular',
  },

  bodyText: {
    fontSize: 17,
    fontFamily: 'Montserrat-Regular',
    marginTop: '5%',
    paddingLeft: 35,
    paddingRight: 30,
  },

  bodyIconsBar: {
    height: 40,
    width: "100%",
    position: 'absolute',
    bottom: 0,
    flexDirection: "row",
    marginBottom: 20,
  },

  bodyIcons: {
    marginHorizontal: 53,
    alignSelf: 'center'
  },
});