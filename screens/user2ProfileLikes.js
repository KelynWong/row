import React from 'react';
import {StyleSheet, View, Text, Image, Dimensions, ImageBackground, TouchableOpacity, ScrollView} from 'react-native';

const { width, height } = Dimensions.get("window");
const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');
const list = require('../images/list.png');
const heart = require('../images/heart.png');
const back = require('../images/back.png') 

export default class User2ProfileLikes extends React.Component {
  render() {
    return (
      <View>
        <ImageBackground source={background} style={[styles.background, { justifyContent: 'center' }]} >
          <View style={[styles.background, { backgroundColor: 'rgba(0,0,0,0.3)' }]}>

          <View style={styles.topBar}>
            <Text style={styles.topBarText}>ROW</Text>
          </View>

            <ScrollView>            
              <View style = {{position: 'absolute', zIndex: 1, alignSelf: 'flex-end'}}>
                <TouchableOpacity onPress={() => this.props.navigation.goBack()}><Image source={back} style ={styles.back} /></TouchableOpacity>
              </View>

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
                  <Text style={styles.text}>brendantan</Text>
                  <Text style={styles.text}>Hi! I am Brendan Tan Zhi Jie and I am loving life! This year has been amazing and I am really looking for more good moments!</Text>
                </View>
              </View>

              <View style={{ flexDirection: 'row', width: width, height: 42, backgroundColor: 'rgb(255,255,255)', paddingBottom: 10 }}>
                <TouchableOpacity style={{ width: width/2, height: 42, borderWidth: 0.5, paddingTop: 5}} onPress={()=>this.props.navigation.navigate("User2ProfilePost")}>
                  <Image source={list} style={{ height: 28, width: 28, alignSelf: 'center', marginTop: 1 }} />
                </TouchableOpacity>

                <TouchableOpacity style={{ width: width/2, height: 42, borderWidth: 0.5, paddingTop: 5, backgroundColor: 'rgb(155, 155, 155)' }} onPress={()=>this.props.navigation.navigate("User2ProfileLikes")}>
                  <Image source={heart} style={{ height: 30, width: 30, alignSelf: 'center' }} />
                </TouchableOpacity>
              </View>


              <View style={{ flexDirection: 'row', width: width, height: 'auto', paddingHorizontal: 30, marginTop: 10, paddingBottom: 100 }}>
                <View style={{ flex: 1, flexDirection: 'column' }}>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Likes</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>If I Do</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Matterity</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Maturity</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Just Asking</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                </View>

                <View style={{ flex: 1, flexDirection: 'column' }}>
                <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Personality</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Zodiac</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>What Name</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Birthday</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>

                  <TouchableOpacity style={styles.contentTitleBox} onPress={() => this.props.navigation.navigate("UserPost")}>
                    <Text style={styles.contentTitle}>Works</Text>
                    <Image source={heart} style={styles.contentHeartIcon} />
                  </TouchableOpacity>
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

  back:{
    height: 35, 
    width: 35,
    marginTop: 5
  },
});
