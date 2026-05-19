import React from 'react';
import {StyleSheet, View, Text, TextInput, Image, Dimensions, ImageBackground, TouchableOpacity, ScrollView, Alert, AsyncStorage} from 'react-native';
import ProfileLikesBox from '../components/profileLikesBox';

const { width, height } = Dimensions.get("window");
const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const list = require('../images/list.png');
const heart = require('../images/heart.png');
const notification = require('../images/notification.png');

export default class ProfileLike extends React.Component {
  constructor(props){
    super(props);
    this.state ={
        nameData: "David Lim Jun Jie",
        usernameData: "davidlimm",
        bioData: "The space here will be for their bio. Where they will input their description.",
    }
    this.startUp = this.startUp.bind(this);
  }

  displayAlert(title, message) {
    Alert.alert(title, message);          
  } // to display alert

  async startUp(){
    try {
      const nameData = await AsyncStorage.getItem('updatedNameData');
      const usernameData = await AsyncStorage.getItem('updatedUsernameData');
      const bioData = await AsyncStorage.getItem('updatedBioData');
      if (nameData != null && usernameData != null && bioData != null){        
        this.setState({
            nameData: nameData,
            usernameData: usernameData,
            bioData: bioData,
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
        <ImageBackground source={background} style={[styles.background, { justifyContent: 'center' }]} >
          <View style={[styles.background, { backgroundColor: 'rgba(0,0,0,0.3)' }]}>

          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

            <ScrollView>

              <View style={{ flexDirection: "column", width: width, height: 210, padding: 10 }}>

                <View style={{ flexDirection: 'row' }}>
                  <Image source={profilegirl} style={{ height: 70, width: 70, marginTop: 25, marginLeft: 20 }} />

                  <View style={{ flexDirection: 'column' }}>
                    <View style={{ flexDirection: 'row', marginLeft: 50, marginTop: 30 }}>
                      <Text style={styles.header}>Rows</Text>
                      <Text style={styles.header}>Following</Text>
                      <Text style={styles.header}>Followers</Text>
                    </View>

                    <View style={{ flexDirection: 'row', marginLeft: 50, marginTop: 10 }}>
                      <Text style={[styles.text, { marginHorizontal: 17 }]}>10</Text>
                      <Text style={[styles.text, { marginHorizontal: 30 }]}>248</Text>
                      <Text style={[styles.text, { marginHorizontal: 20 }]}>127</Text>
                    </View>
                  </View>
                </View>

                <View style={{ marginTop: 10, marginLeft: 15 }}>
                  <TextInput 
                  editable = {false}
                  style={[styles.text, {marginTop: -15, marginBottom: -15, marginLeft: -4}]}
                  value={this.state.usernameData}/>
                  <TextInput 
                  editable = {false}
                  multiline = {true}
                  style={[styles.text, {marginTop: -10, marginBottom: -10, marginLeft: -4}]}
                  value={this.state.bioData}/>      
                </View>

                <TouchableOpacity style={{ width: 60, height: 30, backgroundColor: 'rgb(255,255,255)', borderRadius: 10, justifyContent: 'center', alignSelf: 'flex-end', marginRight: 20 }} onPress={()=>this.props.navigation.navigate("ProfileEdit")}>
                  <Text style={{ color: 'rgb(0,0,0)', fontFamily: 'Montserrat-Medium', alignSelf: 'center' }}>Edit</Text>
                </TouchableOpacity>

              </View>

              <View style={{ flexDirection: 'row', width: width, height: 42, backgroundColor: 'rgb(255,255,255)', paddingBottom: 10 }}>
                  <TouchableOpacity style={{ width: width / 3, height: 42, borderWidth: 0.5, paddingTop: 5 }} onPress={()=>this.props.navigation.navigate("ProfilePost")}>
                      <Image source={list} style={{ height: 28, width: 28, alignSelf: 'center', marginTop: 1 }} />
                  </TouchableOpacity>

                  <TouchableOpacity style={{ width: width / 3, height: 42, borderWidth: 0.5, paddingTop: 5, backgroundColor: 'rgb(155, 155, 155)' }} onPress={()=>this.props.navigation.navigate("ProfileLike")}>
                      <Image source={heart} style={{ height: 30, width: 30, alignSelf: 'center' }} />
                  </TouchableOpacity>

                  <TouchableOpacity style={{ width: width / 3, height: 42, borderWidth: 0.5, paddingTop: 5 }} onPress={()=>this.props.navigation.navigate("ProfileNotification")}>
                      <Image source={notification} style={{ height: 30, width: 30, alignSelf: 'center', marginTop: 1 }} />
                  </TouchableOpacity>

              </View>


              <View style={{ flexDirection: 'row', width: width, height: 'auto', paddingHorizontal: 30, marginTop: 10, paddingBottom: 100 }}>
                <View style={{ flex: 1, flexDirection: 'column' }}>
                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Likes"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"If I Do"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Maturity"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Just Asking"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"School"}
                  icon={heart}/>
                </View>

                <View style={{ flex: 1, flexDirection: 'column' }}>
                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Personality"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Zodiac"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"What Name"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Birthday"}
                  icon={heart}/>

                  <ProfileLikesBox
                  postNavigation={() => this.props.navigation.navigate("UserPost")}
                  title={"Works"}
                  icon={heart}/>
                </View>
              </View>
            </ScrollView>
          </View>
        </ImageBackground>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  background: {
    width: width,
    height: height,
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

  header: {
    color: "rgb(255,255,255)",
    fontFamily: 'Montserrat-Medium',
    marginHorizontal: 5,
  },

  text: {
    color: "rgb(255,255,255)",
    fontFamily: 'Montserrat-Medium',
  },
});