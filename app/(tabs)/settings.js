import { View, Text, TouchableOpacity } from "react-native";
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
                <View style={appStyles.SWrapper}>
                    <View style={appStyles.SHeadCon}>

                        <View>
                            <TouchableOpacity>
                                <Ionicons name="person-circle-outline" size={44} color={appColors.lielac} />
                            </TouchableOpacity>
                        </View>

                        <View style={appStyles.SHeadText}>
                            <Text style={appStyles.SHText1}>Hi Praise</Text>
                            <Text style={appStyles.SHText2}>{formattedDate}</Text>
                        </View>



                    </View>

                </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )

} 