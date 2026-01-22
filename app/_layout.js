import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { SafeAreaProvider} from "react-native-safe-area-context";
import { ActivityIndicator } from "react-native";


export default function RootLayout() {

  const [myFonts]=useFonts({

    "Chiqueta-Regular":require("../assets/fonts/Chiqueta-Regular.ttf"),
    "Chubsy Snack":require("../assets/fonts/Chubsy Snack.otf"),
    "LORINE":require("../assets/fonts/LORINE.ttf"), 
    "Relyne-Regular":require("../assets/fonts/Relyne-Regular.ttf"),
    "Scrakers":require("../assets/fonts/Scrakers.otf")

  });

  if (!myFonts) {
    return <ActivityIndicator size={"small"} color={"purpel"} style={{justifyContent:"center"}}/>
    
  }



  return(
    <SafeAreaProvider>
        
      <Stack>
        <Stack.Screen
        name="(tabs)"
          options={{
            title:"tabs",
            headerShown:false
          }}
        />

        <Stack.Screen
          name="index"
          options={{
            title:"Landing Screen",
            headerShown:false
          }}
        />


      </Stack>
    </SafeAreaProvider>


  )
}
