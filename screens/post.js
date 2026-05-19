import React, {Component} from 'react';
import {StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity, ScrollView, Alert, AsyncStorage} from 'react-native';
import PushNotification from 'react-native-push-notification';
import PostCommentBox from '../components/postCommentBox';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const tick = require('../images/tick.png');
const cross = require('../images/cross.png');
const heart = require('../images/heart.png');
const comment = require('../images/comment.png');
const back = require('../images/back.png');

export default class Post extends Component {  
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

  sendVotedLocalNotification() {
    PushNotification.localNotification({
      subText:"Success",
      title: "Voted!",
      message:"You can have contributed your vote!",
      color: "#34eb46"
    });
  }

  sendLikedLocalNotification() {
    PushNotification.localNotification({
      subText:"Success",
      title: "Liked!",
      message:"You can have liked this post!",
      color: "#34eb46"
    });
  }

  render() {
    this.startUp();
    return (
      <View>
        <ImageBackground source={background} style={styles.imageBackground}>
          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

          <View style = {{position: 'absolute', zIndex: 1, width: "97%"}}>
            <TouchableOpacity onPress={() => this.props.navigation.goBack()}><Image source={back} style ={styles.back} /></TouchableOpacity>
          </View>

          <ScrollView vertical>
            <View style={styles.shadowBox}> 
              <View style={styles.body}>
                <TouchableOpacity style={styles.bodyProfileBar} onPress={() => this.props.navigation.navigate("ProfilePostTab")}>
                  <Image source={profilegirl} style={styles.bodyProfileIcon}/>
                  <Text style={styles.bodyProfileBarText}>{this.state.usernameData}</Text>
                </TouchableOpacity>

                <View>
                  <View style={styles.bodyTopBar}>
                    <Text style={styles.bodyTitle}>Content Title</Text>
                  </View>
                  
                  <Text style={styles.bodyText}>Row is basically an application for 
                  people to post their queries and doubts and let others justify if 
                  their action was right or wrong (Row). This space will be reserved 
                  for the content that people will post.</Text>
                </View>

                <View style={styles.bodyIconsBar}>
                  <TouchableOpacity onPress={this.sendVotedLocalNotification}><Image source={cross} style={[styles.bodyIcons, {height: 43, width: 43, marginTop: 4}]}/></TouchableOpacity>
                  <TouchableOpacity onPress={this.sendVotedLocalNotification}><Image source={tick} style={[styles.bodyIcons, {height: 50, width: 50,}]}/></TouchableOpacity>
                </View>

                <View style={styles.bodyActionBar}>
                  <TouchableOpacity onPress={this.sendLikedLocalNotification}><Image source={heart} style={[styles.bodyActionIcons, {height: 28, width: 28, marginHorizontal: 3, marginTop: 7}]}/></TouchableOpacity>
                  <TouchableOpacity onPress={() => this.props.navigation.navigate("UserPostComment")}><Image source={comment} style={[styles.bodyActionIcons, {height: 30, width: 30, marginHorizontal: 3}]}/></TouchableOpacity>
                </View>
                
                <PostCommentBox
                  icon={profilegirl}
                  user={"mayy"}
                  profileNavigation={() => this.props.navigation.navigate("User1ProfilePosts")}
                  text={"This section is for comments or for users to ask any queries they have."}/>

                <PostCommentBox
                  icon={profilegirl}
                  user={"brendantan"}
                  profileNavigation={() => this.props.navigation.navigate("User2ProfilePosts")}
                  text={"This section is for comments or for users to ask any queries they have."}/>

                <PostCommentBox
                  icon={profilegirl}
                  user={"mayy"}
                  profileNavigation={() => this.props.navigation.navigate("User1ProfilePosts")}
                  text={"This section is for comments or for users to ask any queries they have."}/>
              </View>            
            </View>
          </ScrollView>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  imageBackground:{
    width:"100%",
    height:"100%",
    alignItems: 'center',
  },

  topBar:{
    width: "100%",
    top: 0,
    height: 40,
    backgroundColor: "rgb(255,255,255)",
    borderBottomWidth: 1
  },

  topBarText:{
    fontSize: 15,
    fontFamily: 'rocksalt',
    textAlign: "center",
    marginTop: 2,
  },

  back:{
    height: 40, 
    width: 40, 
    alignSelf: 'flex-end', 
    marginTop: 60
  },

  shadowBox:{
    height: 'auto',
    width: 350,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 20
  },

  body:{
    height: 'auto',
    paddingBottom: 10,
    width: 300,
    backgroundColor: "rgb(255, 255, 255)",
    borderRadius: 15,
    marginTop:'6%',
    alignItems: 'center',
  },

  bodyTopBar:{
    height: 60,
    width: "80%",
    marginTop:'3%',
    borderBottomWidth: 1,
    borderBottomColor: "rgb(0, 0, 0)",
    alignSelf: 'center'
  },

  bodyProfileBar:{
    height: 45,
    width: "90%",
    marginTop: "5%",
    borderRadius: 50,
    borderColor: "rgb(0, 0, 0)",
    borderWidth: 1,
    backgroundColor: "#D7F1FF",
    flexDirection: "row",
  },

  bodyProfileIcon:{
    height: 35,
    width: 35,
    marginLeft: "5%",
    marginTop: "2%",
    paddingRight: 10
  },

  bodyProfileBarText:{
    height: 30,
    fontSize: 20,
    marginLeft: "3%",
    marginTop: "3%",
    fontFamily: 'Montserrat-Regular',
  },

  bodyTitle:{
    fontSize: 25,
    textAlign: "center",
    marginTop:'5%',
    marginLeft: 3,
    fontFamily: 'Montserrat-Regular',
  },  

  bodyText:{
    fontSize: 17,
    fontFamily: 'Montserrat-Regular',
    marginTop:'5%',
    paddingLeft: 30,
    paddingRight: 30,
  },

  bodyIconsBar:{
    height: 40,
    width: "100%",
    flexDirection: "row",
    marginBottom: 20,
    marginTop: 10,
  },

  bodyIcons:{
    marginHorizontal: 53,
    alignSelf: 'center'
  },

  bodyActionBar:{
    height: 40,
    width: "90%",
    backgroundColor: "rgb(255, 255, 255)",
    flexDirection: "row",
    borderTopColor: "rgb(0, 0, 0)",
    borderTopWidth: 1,
  },

  bodyActionIcons:{
    marginLeft: 10,
    marginTop: 5,
  },
});