import React, { Component } from 'react';
import { StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity} from 'react-native';
import TimelineBox from '../components/timelineBox';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const back = require('../images/back.png');
const next = require('../images/next.png');

export default class Timeline3 extends Component {
  render() {
    return (
      <View>
        <ImageBackground source={background} style={styles.imageBackground}>
          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

          <View style={styles.actionIconBar}>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline")}><Image source={back} style={styles.actionIcons} /></ TouchableOpacity>
            <View style={{ width: 330 }}></View>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline2")}><Image source={next} style={styles.actionIcons} /></TouchableOpacity>
          </View>

          <TimelineBox
          title={"Self"}
          text={`So basically, I have been hearing feedbacks from my friends that I have attitude problems. They are saying that I don't belong with them and that I am not cool enough. I really don't know what to do. Do you guys think it is my fault? Can you guys please give me some tips in the comment below?`}
          postNavigation={() => this.props.navigation.navigate("UserPost")}
          profileNavigation={() => this.props.navigation.navigate("User1ProfilePosts")}
          icon={profilegirl}
          user={"maryyy"}/>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({

  imageBackground: {
    width: "100%",
    height: "100%",
    alignItems: 'center',
  },

  topBar: {
    width: "100%",
    top: 0,
    height: 40,
    backgroundColor: "rgb(255,255,255)",
    borderBottomWidth: 1
  },

  topBarText: {
    fontSize: 15,
    fontFamily: 'rocksalt',
    textAlign: "center",
    marginTop: 2,
  },

  actionIconBar: {
    width: '100%',
    position: 'absolute',
    flexDirection: 'row',
    top: '45%',
    zIndex: 1
  },

  actionIcons: {
    height: 40,
    width: 40,
  },
});