import React from 'react';
import {Image, StyleSheet} from 'react-native';

import ExploreTab from './tabnavigation/ExploreTab';
import TimelineTab from './tabnavigation/TimelineTab';
import CreatePostTab from './tabnavigation/CreatePostTab';
import ProfilePostTab from './tabnavigation/ProfilePostTab';

import { createAppContainer } from 'react-navigation';
import { createBottomTabNavigator } from 'react-navigation-tabs';

const home = require('./images/home.png');
const add = require('./images/add.png');
const profile = require('./images/profile.png');
const search = require('./images/search.png');

const TabNavigator = createBottomTabNavigator({
  TimelineTab: {screen: TimelineTab,
    navigationOptions: {
      tabBarIcon: () => {
          return <Image source={home} style={[styles.navBarIcons, { marginTop: 1 }]} />
      },
      tabBarLabel: 'Timeline'
    }
  },
  ExploreTab: {screen: ExploreTab,
    navigationOptions: {
      tabBarIcon: () => {
          return <Image source={search} style={[styles.navBarIcons, { marginTop: 5 }]} />
      },
      tabBarLabel: 'Explore'
    }
  },
  CreatePostTab: {screen: CreatePostTab,
    navigationOptions: {
      tabBarIcon: () => {
          return <Image source={add} style={[styles.navBarIcons, { marginTop: 5 }]} />
      },
      tabBarLabel: 'Post',
    }
  },
  ProfilePostTab: {screen: ProfilePostTab,
    navigationOptions: {
      tabBarIcon: () => {
          return <Image source={profile} style={[styles.navBarIcons, { marginTop: 5 }]} />
      },
      tabBarLabel: 'Profile',
    },
  },
}, {
  initialRouteName: "TimelineTab",
  tabBarOptions: {style:{height:55}
 }
});

const styles = StyleSheet.create({
  navBarIcons: {
    height: 30,
    width: 30,
  },
});

export default createAppContainer(TabNavigator);