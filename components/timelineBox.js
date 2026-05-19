import React, { Component } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity} from 'react-native';
import PropTypes from 'prop-types';

const up = require('../images/up.png');

export default class TimelineBox extends Component {
  render() {
    const {title, text, postNavigation, profileNavigation, icon, user} = this.props;
    return (
      <View>
          <View style={styles.shadowBox}>
            <View style={styles.body}>

              <View>
                <View style={styles.bodyTitleBar}>
                  <Text style={styles.bodyTitle}>{title}</Text>
                </View>

                <Text style={styles.bodyText}>{text}</Text>
              </View>

              <View style={styles.bodyActionUpBar} >
                <TouchableOpacity onPress={postNavigation}><Image source={up} style={styles.bodyActionIcon} /></TouchableOpacity>
              </View>

              <TouchableOpacity style={styles.bodyProfileBar} onPress={profileNavigation}>
                <Image source={icon} style={styles.bodyProfileIcon} />
                <Text style={styles.bodyProfileText}>{user}</Text>
              </TouchableOpacity>
            </View>
          </View>
      </View>
    );
  }
}

TimelineBox.propTypes = {
    title: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    postNavigation: PropTypes.func.isRequired,
    profileNavigation: PropTypes.func.isRequired,
    icon: PropTypes.number.isRequired,
    user: PropTypes.string.isRequired
};

const styles = StyleSheet.create({
  shadowBox: {
    height: 'auto',
    width: 350,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 20,
    marginTop: '9%',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 20
  },

  body: {
    height: 450,
    width: 300,
    backgroundColor: "rgb(255,255,255)",
    borderRadius: 20,
    marginTop: '6%',
    alignItems: 'center',
  },

  bodyTitleBar: {
    height: 60,
    width: "80%",
    marginTop: '3%',
    borderBottomWidth: 1,
    borderBottomColor: "black",
    alignSelf: 'center'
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
    paddingLeft: 30,
    paddingRight: 30,
  },

  bodyActionUpBar: {
    height: 40,
    width: "100%",
    backgroundColor: "#F8B988",
    flexDirection: "row",
    marginTop: 19,
  },

  bodyActionIcon: {
    height: 35,
    width: 35,
    marginTop: -15,
    marginHorizontal: "44%",
  },

  bodyProfileBar: {
    height: 55,
    width: "100%",
    position: 'absolute',
    bottom: 0,
    backgroundColor: "#D7F1FF",
    borderBottomStartRadius: 20,
    borderBottomEndRadius: 20,
    flexDirection: "row"
  },

  bodyProfileIcon: {
    height: 45,
    width: 45,
    marginLeft: "5%",
    marginTop: "2%",
    paddingRight: 10
  },

  bodyProfileText: {
    fontSize: 20,
    marginLeft: "3%",
    marginTop: "4%",
    fontFamily: 'Montserrat-Regular',
  },
});