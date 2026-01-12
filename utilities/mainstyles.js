import { StyleSheet, Dimensions, StatusBar } from 'react-native';


const screenWidth = Dimensions.get("window")


export const appStyles = StyleSheet.create({

    wrapper:{
        flex:1,
        justifyContent:"space-between",
        alignItems:"center",
        paddingBottom:80,
        height:StatusBar.currentHeight
        

    },
    headerText:{
        fontSize:44,
        fontWeight:"800",  
        letterSpacing:1.5,
        color:"beige"


    },
    img:{
        resizeMode:"cover",

    },
    imgView:{

        height:350,
        width:screenWidth,
        justifyContent:"center",
        alignItems:"center"

    },

    imgtext:{
    
        textAlign:"center",
        fontSize:16,
       // marginTop:15,
        fontWeight:"400",
        color:"beige"

    },
    getstartedView:{
        width:300,
        height:60,
        backgroundColor:"purple",
        justifyContent:"center",
        alignItems:"center",
        borderRadius:16,

    },







})