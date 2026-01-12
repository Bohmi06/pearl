import { Text, View, Image,TouchableOpacity, ImageBackground } from "react-native";
import { appStyles} from "../utilities/mainstyles"


export default function Index() {
  return (
   <View style={appStyles.wrapper}>
      {/*header*/}
      <ImageBackground source={require("../assets/images/homepage.jpg")} 
       style={appStyles.imgView}>

      <View>
        <Text style={appStyles.headerText}>Pearl Hospitality</Text>
      </View>
      
      <View>
        <Text style={appStyles.imgtext}>Pearl Hospitality your comfort is our priority. Enjoy a luxurious stay with us.</Text>
      </View>
      </ImageBackground>

      {/*bottom*/}
     
      <TouchableOpacity>
        <View style={appStyles.getstartedView}>
          <Text style={appStyles.imgtext}>Get Started</Text>
        </View>
      </TouchableOpacity>

  





   </View>
  );
}
