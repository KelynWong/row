import React, { Component } from 'react';
import { StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity} from 'react-native';
import TimelineBox from '../components/timelineBox';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const back = require('../images/back.png');
const next = require('../images/next.png');

export default class Timeline2 extends Component {
  render() {
    return (
      <View>
        <ImageBackground source={background} style={styles.imageBackground}>
          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

          <View style={styles.actionIconBar}>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline3")}><Image source={back} style={styles.actionIcons} /></ TouchableOpacity>
            <View style={{ width: 330 }}></View>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline")}><Image source={next} style={styles.actionIcons} /></TouchableOpacity>
          </View>

          <TimelineBox 
            title={"Sleep"}
            text={`Do you think it is okay to fall asleep in class? Recently, I been having difficulties sleeping at home so i would normally sleep around 3am and when I go school, I would always find myself so tired and sleepy? I'm so stressed that I am missing out on lessons! Is it just me? Do you guys think it is okay?`}
            postNavigation={() => this.props.navigation.navigate("UserPost")}
            profileNavigation={() => this.props.navigation.navigate("User2ProfilePosts")}
            icon={profilegirl}
            user={"brendantan"}
          />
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