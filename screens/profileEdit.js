import React from 'react';
import {StyleSheet, View, Text, Image, Dimensions, ImageBackground, TouchableOpacity, TextInput, Alert, AsyncStorage} from 'react-native';
import PushNotification from 'react-native-push-notification';

const {width, height} = Dimensions.get("window");

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const back = require('../images/back.png');

export default class ProfileEdit extends React.Component{
  constructor(props){
    super(props); // why do i super props
    this.state={
      nameData: "David Lim Jun Jie",
      usernameData: "davidlimm",
      bioData: "The space here will be for their bio. Where they will input their description.",
    }
    this.handleChangeName = this.handleChangeName.bind(this);
    this.handleChangeUsername = this.handleChangeUsername.bind(this);
    this.handleChangeBio = this.handleChangeBio.bind(this);
    this.startUp = this.startUp.bind(this);
  }

  handleChangeName(updatedNameData){
    this.setState({
      nameData: updatedNameData
    })
  } // set updated name value

  handleChangeUsername(updatedUsernameData){
    this.setState({
      usernameData: updatedUsernameData
    })
  } // set updated username value
  
  handleChangeBio(updatedBioData){
    this.setState({
      bioData: updatedBioData
    })
  } // set updated bio value

  sendPostedLocalNotification() {
    PushNotification.localNotification({
      subText:"Success",
      title: "Updated!",
      message: "You have successfully updated your profile",
      color: "green",
    }); // to display notification
  }

  sendErrorLocalNotification() {
    PushNotification.localNotification({
      subText:"Error",
      title: "Request Unsuccessful.",
      message:"Function unavailable.",
      color: "#eb3434"
    });
  }
 
  displayAlert(title, message) {
    Alert.alert(title, message);          
  } // to display alert

  async getAndStoreData(updatedNameData, updatedUsernameData, updatedBioData) {
    try {
      await AsyncStorage.multiSet([['updatedNameData', updatedNameData],['updatedUsernameData', updatedUsernameData], ['updatedBioData', updatedBioData]]);      
      const nameData = await AsyncStorage.getItem('updatedNameData');
      console.log(nameData); // confirm item is stored
      const usernameData = await AsyncStorage.getItem('updatedUsernameData');
      console.log(usernameData); // confirm item is stored
      const bioData = await AsyncStorage.getItem('updatedBioData');
      console.log(bioData); // confirm item is stored.
      if (nameData !== null && usernameData !== null && bioData !== null){        
        this.sendPostedLocalNotification();
      }else{
        this.displayAlert("Error", "One of the data might be empty.");      
      }
    } catch (error) {
      this.displayAlert("Error", error.toString());      
    }
  }

  async startUp(){
    try {
      const nameData = await AsyncStorage.getItem('updatedNameData');
      console.log(nameData); // confirm item is stored
      const usernameData = await AsyncStorage.getItem('updatedUsernameData');
      console.log(usernameData); // confirm item is stored
      const bioData = await AsyncStorage.getItem('updatedBioData');
      console.log(bioData); // confirm item is stored.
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

  componentDidMount(){
    this.startUp();
  }
  
  render(){
    return (
      <View>
        <ImageBackground source={background} style={[styles.background, {justifyContent: 'center'}]} >
          <View style={[styles.background, {backgroundColor: 'rgba(0,0,0,0.3)'}]}>
            <View style={styles.topBar}>
              <Text style={styles.topBarText}>ROW</Text>
            </View>
            
            <View style = {{position: 'absolute', zIndex: 1, width: "97%"}}>
              <TouchableOpacity onPress={() => this.props.navigation.goBack()}><Image source={back} style ={styles.back} /></TouchableOpacity>
            </View>

            <View style = {{width: width, height: 'auto', padding: 10}}>
              
              <View style = {{flexDirection: "column"}}>
                <Image source={profilegirl} style={{height: 70, width: 70, marginTop: 25, alignSelf: 'center'}}/>
                <TouchableOpacity onPress={this.sendErrorLocalNotification}><Text style = {[styles.text, {alignSelf: 'center', textDecorationLine: 'underline'}]}>Change profile picture</Text></TouchableOpacity>
              </View>

              <View style = {styles.line}>
              </View>
            
              <View style = {{marginTop: 20, marginLeft: 30}}>
                <View style = {{flexDirection: 'row'}}>
                  <Text style = {[styles.text, {textDecorationLine: 'underline'}]}>Name: {"\t\t\t\t\t\t\t\t\t\t\t\t"}</Text>
                  <TextInput 
                    style = {[styles.text, {width: width, marginTop: -14}]}
                    defaultValue = {this.state.nameData}
                    onChangeText = {this.handleChangeName}
                    multiline={false}
                    maxLength = {20}
                    />
                </View>

                <View style = {{flexDirection: 'row'}}>
                  <Text style = {[styles.text, {textDecorationLine: 'underline'}]}>Username: {"\t\t\t\t\t\t"}</Text>
                  <TextInput 
                    style = {[styles.text, {width: width, marginTop: -14}]}
                    defaultValue = {this.state.usernameData}
                    maxLength = {10}
                    onChangeText = {this.handleChangeUsername}
                    />
                </View>

                <View style = {{flexDirection: 'row', marginTop: 10}}>
                  <Text style = {[styles.text, {textDecorationLine: 'underline', marginTop: 7}]}>Bio:</Text>
                  <View style = {[styles.box, {marginTop: -0, marginLeft: 15}]}>
                  <TextInput 
                    style = {[styles.text, {width: 230, marginTop: -12, marginHorizontal: 30, textAlignVertical: "top"}]}
                    defaultValue = {this.state.bioData}
                    multiline={true}
                    maxLength={3000}
                    onChangeText = {this.handleChangeBio}
                  />
                  </View>
                </View>

                <TouchableOpacity style={{width: 60, height: 30, backgroundColor: 'rgb(255,255,255)', borderRadius: 10, justifyContent: 'center', alignSelf: 'flex-end', marginRight: 30}} onPress={() => this.props.navigation.navigate("ProfilePost")}>
                  <Text style = {{color:'rgb(0,0,0)', fontFamily: 'Montserrat-Medium', alignSelf:'center'}} onPress={()=>this.getAndStoreData(this.state.nameData, this.state.usernameData, this.state.bioData)}>Save</Text>
              </TouchableOpacity>
              </View>
              
            </View>
          </View>
        </ImageBackground>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  background:{
    width: width,
    height: height,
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
  
  line:{
    width: width/1.5, 
    height: 1, 
    backgroundColor: 'rgb(255,255,255)', 
    alignSelf: 'center', 
    marginTop: 10
  },

  text:{
    color:"rgb(255,255,255)", 
    fontFamily: 'Montserrat-Medium',
  },

  navigationBar:{
    height: 40, 
    width: 40, 
    marginHorizontal: 30,
  },

  box:{
    width: 290, 
    height: 250, 
    backgroundColor: 'rgba(0,0,0, 0.5)', 
    margin: 10, 
    borderRadius: 10, 
    paddingTop: 10
  },
});
