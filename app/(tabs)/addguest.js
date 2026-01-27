import React from "react";
import { View, Text, KeyboardAvoidingView, ScrollView, TextInput, TouchableOpacity, Platform, } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { appStyles } from "../../utilities/mainstyles";
import { appColors } from "../../utilities/apptheme";

export default function Addguest() {
    return (
        <SafeAreaProvider>
            <SafeAreaView>
                <KeyboardAvoidingView>
                    <ScrollView>
                        <View style={appStyles.AGcontainer}>
                            {/* Header */}
                            <View style={appStyles.AGheader}>
                                <Text style={appStyles.AGtitle}>Add Guest</Text>
                                <Text style={appStyles.AGsubtitle}>
                                    Please enter guest information correctly
                                </Text>
                            </View>

                            {/* Form */}
                            <View style={appStyles.form}>
                                <TextInput
                                    placeholder="First Name"
                                    style={appStyles.Finput}
                                    placeholderTextColor="#999"
                                />

                                <TextInput
                                    placeholder="Last Name"
                                    style={appStyles.Finput}
                                    placeholderTextColor="#999"
                                    keyboardType="email-address"
                                />


                                <TextInput
                                    placeholder="Email Address"
                                    style={appStyles.Finput}
                                    placeholderTextColor="#999"
                                    keyboardType="email-address"
                                />

                                <TextInput
                                    placeholder="Phone Number"
                                    style={appStyles.Finput}
                                    placeholderTextColor="#999"
                                    keyboardType="phone-pad"
                                />

                                <TextInput
                                    placeholder="Room Type"
                                    style={appStyles.Finput}
                                    placeholderTextColor="#999"
                                />

                                {/* Submit Button */}
                                <TouchableOpacity style={appStyles.Fbutton}>
                                    <Text style={appStyles.FbuttonText}>Add Guest</Text>
                                </TouchableOpacity>
                            </View>

                        </View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </SafeAreaProvider>
    );
}
