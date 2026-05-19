import { createStackNavigator } from 'react-navigation-stack';
import CreatePost from '../screens/createPost';

const CreatePostTab = createStackNavigator({
    CreatePost: {screen: CreatePost},
},{
    headerMode:'none',
});

export default CreatePostTab;