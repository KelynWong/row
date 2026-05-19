import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TextInput, ScrollView, Alert, AsyncStorage} from 'react-native';
import ExploreSuggestions from '../components//exploreSuggestions';
import ExploreBox from '../components/exploreBox';

const background = require('../images/background.jpg');
const profilegirl = require('../images/profilegirl.png');

export default class Explore extends React.Component {
  constructor(props){
    super(props);
    this.state = {
      searchData: "",
      usernameData: "davidlimm",
    }
    this.handleSuggestionsOnPress = this.handleSuggestionsOnPress.bind(this);
    this.startUp = this.startUp.bind(this);
  }

  handleSuggestionsOnPress(value){
    this.setState({
      searchData: value
    })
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
          
          <ScrollView vertical>
            <View>
              <View style={styles.searchBar}>
                <TextInput
                  style={[styles.searchText, { marginTop: -5, marginHorizontal: 20 }]}
                  placeholder="Search"
                  placeholderTextColor='rgb(255,255,255)'
                  value={this.state.searchData}/>
              </View>

              <View style={styles.suggestionBar}>

                <View style={{ flexDirection: 'row' }}>
                  <ExploreSuggestions 
                  text={"Travel"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("Travel")}/>
                  <ExploreSuggestions 
                  text={"Studies"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("Studies")}/>
                  <ExploreSuggestions 
                  text={"Drama"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("Drama")}/>
                </View>

                <View style={{ flexDirection: 'row', marginTop: 5 }}>
                  <ExploreSuggestions 
                  text={"Food"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("Food")}/>
                  <ExploreSuggestions 
                  text={"Sports"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("Sports")}/>
                  <ExploreSuggestions 
                  text={"News"} 
                  onPressAction={()=>this.handleSuggestionsOnPress("News")}/>
                </View>
              </View>

            </View>

            <View style={styles.shadowBox}>

              <ExploreBox 
              icon={profilegirl}
              user={this.state.usernameData}
              title={"Content Title"}
              text={`Row is basically an application for people to post their queries and doubts and let others justify if their action was right or wrong (Row).`}
              profileNavigation={() => this.props.navigation.navigate("ProfilePostTab")}
              postNavigation={() => this.props.navigation.navigate("UserPost")}/>

              <ExploreBox 
              icon={profilegirl}
              user={"maryyy"}
              title={"Content Title"}
              text={`Row is basically an application for people to post their queries and doubts and let others justify if their action was right or wrong (Row).`}
              profileNavigation={() => this.props.navigation.navigate("User1ProfilePosts")}
              postNavigation={() => this.props.navigation.navigate("UserPost")}/>

              <ExploreBox 
              icon={profilegirl}
              user={"brendantan"}
              title={"Content Title"}
              text={`Row is basically an application for people to post their queries and doubts and let others justify if their action was right or wrong (Row).`}
              profileNavigation={() => this.props.navigation.navigate("User2ProfilePosts")}
              postNavigation={() => this.props.navigation.navigate("UserPost")}/>

             
            </View>
          </ScrollView>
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

  searchBar: {
    height: 40,
    width: 350,
    backgroundColor: "rgba(80,80,80,0.8)",
    borderRadius: 40,
    marginTop: '5%'
  },

  searchText: {
    fontSize: 17,
    fontFamily: 'Montserrat-Regular',
    color: 'rgb(255, 255, 255)'
  },

  suggestionBar: {
    height: 70,
    width: 350,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 10,
    flexDirection: 'column',
    alignContent: 'center',
    marginTop: 5,
    paddingTop: 8
  },

  shadowBox: {
    height: 'auto',
    width: 350,
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: 10,
    marginTop: 10,
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 20
  },
});