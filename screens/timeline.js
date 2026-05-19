import React, { Component } from 'react';
import { StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity, Alert, AsyncStorage} from 'react-native';
import TimelineBox from '../components/timelineBox';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const back = require('../images/back.png');
const next = require('../images/next.png');

export default class Timeline extends Component {
  constructor(props){
    super(props);
    this.state ={
        usernameData: "davidlimm",
    }
    this.startUp = this.startUp.bind(this);
  }

  displayAlert(title, message) {
    Alert.alert(title, message);          
  } // to display alert

  async startUp(){
    try {
      const usernameData = await AsyncStorage.getItem('updatedUsernameData');
      if (usernameData != null){        
        this.setState({
            usernameData: usernameData,
        })
      }
    } catch (error) {
      this.displayAlert("Error", error.toString());      
    }
  }


  render() {
    this.startUp();
    return (
      <View>
        <ImageBackground source={background} style={styles.imageBackground}>
          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

          <View style={styles.actionIconBar}>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline2")}><Image source={back} style={styles.actionIcons} /></ TouchableOpacity>
            <View style={{ width: 330 }}></View>
            <TouchableOpacity onPress={() => this.props.navigation.navigate("Timeline3")}><Image source={next} style={styles.actionIcons} /></TouchableOpacity>
          </View>

          <TimelineBox 
            title={"Content Title"}
            text={`Row is basically an application for people to post their queries and doubts and let others justify if their action was right or wrong (Row). This space will be reserved for the content that people will post.  People will ask their followers to  vote below to see if their decision  was justifiable or not.`}
            postNavigation={() => this.props.navigation.navigate("UserPost")}
            profileNavigation={() => this.props.navigation.navigate("ProfilePostTab")}
            icon={profilegirl}
            user={this.state.usernameData}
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