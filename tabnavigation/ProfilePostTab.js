import { createStackNavigator } from 'react-navigation-stack';
import ProfilePost from '../screens/profilePost';
import ProfileLike from '../screens/profileLike';
import ProfileNotification from '../screens/profileNotification';
import ProfileEdit from '../screens/profileEdit';
import UserPost from '../screens/post';
import UserPostComment from '../screens/postComment';

const ProfilePostTab = createStackNavigator({
    ProfilePost: {screen: ProfilePost},
    ProfileLike: {screen: ProfileLike},
    ProfileNotification: {screen: ProfileNotification},
    ProfileEdit: {screen: ProfileEdit},
    UserPost: {screen: UserPost},
    UserPostComment: {screen: UserPostComment}
},{
    headerMode:'none'
});

export default ProfilePostTab;