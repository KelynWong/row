import React, {Component} from 'react';
import {StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity, TextInput, AsyncStorage, Alert} from 'react-native';
import PushNotification from 'react-native-push-notification';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');

export default class Post extends Component {
  constructor(){
    super();
    this.state={
        postData: "",
        usernameData: "davidlimm"
    }
    this.handleChangeText = this.handleChangeText.bind(this);
    this.startUp = this.startUp.bind(this);
}

handleChangeText(updatedPostData){
this.setState({
    postData: updatedPostData
    })
} // set updated value

sendPostedLocalNotification(updatedPostData) {
    PushNotification.localNotification({
        subText:"Success",
        title: "Posted!",
        message: "You posted \"" + updatedPostData + "\"",
        color: "green",
    }); // to display notification
}

displayAlert(title, message) {
    Alert.alert(title, message);          
} // to display alert

async storeData(updatedPostData) {
    try {
        await AsyncStorage.setItem('updatedPostData', updatedPostData);      
    } catch (error) {
        this.displayAlert("Error", error.toString());
    }
}

async getData(updatedPostData) {
    try {
        this.storeData(updatedPostData)
        const postData = await AsyncStorage.getItem('updatedPostData');
        console.log(postData); // confirm item is stored.
        if (postData !== null){        
        this.sendPostedLocalNotification(postData);
        }else{
        this.displayAlert("Error", "You have not entered anything.");      
        }
    } catch (error) {
        console.log("Data is empty.")
        this.displayAlert("Error", error.toString());      
    }
}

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

          <View style={{marginTop: 120}}>
            <View style={styles.shadowBox}> 
              <View style={styles.body}>
                  <View style={styles.bodyProfileBar}>
                  <Image source={profilegirl} style={styles.bodyProfileIcon}/>
                  <Text style={styles.bodyProfileBarText}>{this.state.usernameData}</Text>
                  </View>

                  <TouchableOpacity>
                      <TextInput
                      style={[styles.bodyText, { marginTop: 5, marginHorizontal: 15, maxHeight: 130}]}
                      placeholder="Begin typing what you would like to ask your followers. You might want to provide a backstory and question."
                      placeholderTextColor='rgb(0,0,0)'
                      textAlignVertical={'top'}
                      multiline= {true}
                      maxLength = {150}
                      numberOfLines = {5}
                      defaultValue = {this.state.postData}
                      onChangeText = {this.handleChangeText}/>
                  </TouchableOpacity>

                  <View style={styles.bodyDoneBar}>
                  <TouchableOpacity onPress={()=>this.getData(this.state.postData)} style = {{backgroundColor: '#ffb3b3', padding: 10, borderRadius: 8}}><Text style={{color:'#FFFFFF', alignSelf:'center', marginRight: 10}}>Done</Text></TouchableOpacity>
                  </View>
              </View>         
            </View>
          </View>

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
    height: 260,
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

  bodyDoneBar:{
    height: 40,
    width: "90%",
    marginBottom: 10,
    marginTop: 20,
    alignSelf: 'center',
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
