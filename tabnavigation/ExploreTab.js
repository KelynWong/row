import { createStackNavigator } from 'react-navigation-stack';
import UserPost from '../screens/post';
import Explore from '../screens/explore';
import UserPostComment from '../screens/postComment';
import User1ProfilePosts from '../screens/user1ProfilePosts';
import User1ProfileLikes from '../screens/user1ProfileLikes';
import User2ProfilePosts from '../screens/user2ProfilePosts';
import User2ProfileLikes from '../screens/user2ProfileLikes';

const ExploreTab = createStackNavigator({
    Explore: {screen: Explore},
    UserPost: {screen: UserPost},
    UserPostComment: {screen: UserPostComment},
    User1ProfilePosts: {screen: User1ProfilePosts},
    User1ProfileLikes: {screen: User1ProfileLikes},
    User2ProfilePosts: {screen: User2ProfilePosts},
    User2ProfileLikes: {screen: User2ProfileLikes},
},{
    headerMode:'none',
});

export default ExploreTab;