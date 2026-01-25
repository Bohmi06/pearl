import { View, Text, } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { appStyles } from "../../utilities/mainstyles";
import { appColors } from "../../utilities/apptheme";
import Ionicons from '@expo/vector-icons/Ionicons';

export default function Settings() {
    const date = new Date()//.toDateString(); 
    const formattedDate = `${date.getDate()} ${date.toLocaleString("en-US", {
        month: "short",
      })} ${date.getFullYear()}`;
  
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <View>
                    <View style={appStyles.setHead}>
                        <View style={appStyles.SHCon1}>
                        <Ionicons name="person-circle-outline" size={24} color={appColors.purple} />
                            <Text style={appStyles.SHText1}>Hi Praise</Text>
                        </View>
                        <View>
                            <Text style={appStyles.SHText2}>{formattedDate}</Text>
                        </View>
                    </View>



                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )

} 