import { createStackNavigator } from 'react-navigation-stack';
import UserPost from '../screens/post';
import UserPostComment from '../screens/postComment';
import Timeline from '../screens/timeline';
import Timeline2 from '../screens/timeline2';
import Timeline3 from '../screens/timeline3';
import User1ProfilePosts from '../screens/user1ProfilePosts';
import User1ProfileLikes from '../screens/user1ProfileLikes';
import User2ProfilePosts from '../screens/user2ProfilePosts';
import User2ProfileLikes from '../screens/user2ProfileLikes';

const TimelineTab = createStackNavigator({
    Timeline: {screen: Timeline},
    Timeline2: {screen: Timeline2},
    Timeline3: {screen: Timeline3},
    UserPost: {screen: UserPost},
    UserPostComment: {screen: UserPostComment},
    User1ProfilePosts: {screen: User1ProfilePosts},
    User1ProfileLikes: {screen: User1ProfileLikes},
    User2ProfilePosts: {screen: User2ProfilePosts},
    User2ProfileLikes: {screen: User2ProfileLikes},
},{
    headerMode:'none',
});

export default TimelineTab;