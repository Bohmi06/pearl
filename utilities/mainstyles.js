import { StyleSheet, Dimensions, StatusBar } from 'react-native';
import { appColors } from "../utilities/apptheme"



const screenWidth = Dimensions.get("window");


export const appStyles = StyleSheet.create({

    wrapper: {
        flex: 1,
        justifyContent: "space-between",
        alignItems: "center",
        paddingBottom: 40,
        height: StatusBar.currentHeight

    },
    headerView: {

    },
    HeaderText: {
        fontSize: 54,
        fontWeight: "800",
        letterSpacing: 1.5,
        color: "beige"
    },
    img: {
        resizeMode: "cover",

    },
    imgView: {
        height: 500,
        width: screenWidth.width,
        justifyContent: "center",
        alignItems: "center"
    },
    imgtext: {
        textAlign: "center",
        fontSize: 16,
        // marginTop:15,
        fontWeight: "400",
        color: "beige",
    },
    getstartedView: {
        width: 300,
        height: 60,
        backgroundColor: "purple",
        justifyContent: "center",
        alignItems: "center",
        borderRadius: 16
    },
    headerView: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",

    },
    HeaderText2: {
        fontSize: 32,
        fontWeight: "400",
        letterSpacing: 3.5,
        fontFamily: "Relyne-Regular"
    },

    card: {
        paddingHorizontal: 20,

    },
    SearchInput: {
        flex: 1,
        borderWidth: 2,
        borderRadius: 50,
        borderColor: appColors.purple,
        paddingHorizontal: 15,

    },
    headerText3: {
        fontSize: 20,
        fontFamily: "Chubsy Snack"

    },
    flatimg: {
        width: screenWidth.width,
        height: 290,
        //paddingBottom:50,



    },
    flatimgView: {
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        overflow: "hidden"

    },
    propView: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 12,
        
    },
    roomtype: {
        fontSize: 18,
        fontWeight: "600",
        fontFamily: "Chubsy Snack",
        color:"white",

    },
    price: {
        fontSize: 18,
        fontWeight: "600",
        fontFamily: "Chubsy Snack",
        color:"white",

    },
    desc: {
        fontSize: 13,
        fontWeight: "30",
        fontFamily: "",
        textAlign: "justify",
        color:"white",


    },
    cardView: {
        flex: 1,
        backgroundColor:"grey",
        borderRadius: 15,
        height: 420,
        overflow: "hidden",

    },
    ctaView: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 12,
        marginTop:42


    },
    ctabtn: {
        backgroundColor: appColors.purple,
        justifyContent: "center",
        alignItems: "center",
        height: 30,
        width: 100,
        borderRadius: 10,
        


    },

    //settings

    SWrapper: {
        paddingHorizontal: 7,
    },
    SHeadCon: {
        height: 90,
        width: "100%",
        backgroundColor: appColors.purple,
        borderRadius: 20,
        display: "flex",
        flexDirection: "row",
        justifyContent: "flex-start",
        alignItems: "center",
        paddingHorizontal: 7,
        gap: 2,

    },
    SHeadText: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 110,
    },

    SHText1: {
        fontSize: 20,
        fontWeight: "600",
        fontFamily: "Relyne-Regular",
        color: "white"

    },

    SHText2: {
        fontSize: 20,
        fontWeight: "600",
        fontFamily: "Chubsy Snack",
        color: "white"

    },

    //signup
    AGcontainer: {
        padding: 20,
    },
    AGheader: {
        marginBottom: 30,
    },
    AGtitle: {
        fontSize: 26,
        fontWeight: "700",
        fontFamily: "Relyne-Regular",
        
    },
    AGsubtitle: {
        fontSize: 18,
        fontFamily: "Chubsy Snack",
        color: "#6B7280",
        marginTop: 5,
    },
    form: {
        backgroundColor: "#FFFFFF",
        padding: 20,
        borderRadius: 15,
        shadowColor: "#000", // iOS shadow
        shadowOpacity: 0.1,
        shadowRadius: 10,
        shadowOffset: { width: 0, height: 5 },
    },
    Finput: {
        height: 50,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 15,
        backgroundColor: "#FAFAFA",
        fontFamily: "Chubsy Snack",
    },
    Fbutton: {
        backgroundColor:appColors.purple,
        paddingVertical: 15,
        borderRadius: 8,
        alignItems: "center",
        marginTop: 10,
    },
    FbuttonText: {
        color: "white",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: "Chubsy Snack",
    },
});