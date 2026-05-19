import React from 'react';
import {StyleSheet, Text, TouchableOpacity} from 'react-native';
import PushNotification from 'react-native-push-notification';
import PropTypes from 'prop-types';

export default class ProfileNotificationBox extends React.Component {
  sendNotificationLocalNotification() {
    PushNotification.localNotification({
      subText:"Re-Notification",
      title: "Notification",
      message:"davidlimm liked your post.",
      color: "#34eb46"
    });
  }
  
  render() {
    const {text} = this.props;
    return (
        <TouchableOpacity style={styles.contentTitleBox} onPress={this.sendNotificationLocalNotification}>
        <Text style={styles.contentTitle}>{text}</Text>
        </TouchableOpacity>
    );
  }
}

ProfileNotificationBox.propTypes = {
    text: PropTypes.string.isRequired,
}

const styles = StyleSheet.create({
  contentTitleBox: {
    width: 340,
    height: 30,
    backgroundColor: 'rgb(255,255,255)',
    margin: 5,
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