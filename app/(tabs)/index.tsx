import { View, Text, StyleSheet } from "react-native";

export default function Index() {
  return(
    <View style={{flex:1,justifyContent:"space-between"}} >
      /*top*/
        <View style={{display:"flex",justifyContent:"center",alignItems:"center", marginTop:50}}>
          <Text style={{color:"gray",fontSize:20}}>About my first app</Text>
        </View>
      /*body*/
        <View>
          <Text style={{color:"gray",fontSize:20}}> This is an hospitality managment app</Text>
        </View>
      /*bottom*/
        <View>
          <Text style={{color:"gray",fontSize:20}}>Get started</Text>
        </View>

    </View>
  )
}