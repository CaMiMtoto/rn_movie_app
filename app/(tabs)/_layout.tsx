import {Tabs} from "expo-router";
import React, {JSX} from "react";
import {StyleSheet, Text, View} from "react-native";
import Feather from '@expo/vector-icons/Feather';
import {LinearGradient} from "expo-linear-gradient";

type TabIconProps = {
    focused: boolean;
    icon: JSX.Element; // full icon element
    title: string;
};

const TabIcon = ({focused, icon, title}: TabIconProps) => {
    if (focused) {
        return (
            <>
                <LinearGradient
                    colors={["#AB8BFF", "#8f67f5"]} // example accent gradient
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    className="flex flex-row w-full flex-1 min-w-[112px] min-h-[51px] mt-4 justify-center items-center rounded-full overflow-hidden"
                >
                    {React.cloneElement(icon, {
                        color: "#151312",
                    })}
                    <Text className="text-secondary text-base font-semibold ml-2">
                        {title}
                    </Text>
                </LinearGradient>
            </>
        );
    } else {
        return (
            <View className="size-full justify-center items-center mt-4 rounded-full">
                {React.cloneElement(icon, {
                    color: "#A8B5DB",
                })}
            </View>
        );
    }
};

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: "100%",
                    height: "100%",
                    justifyContent: "center",
                    alignItems: "center",
                },
                tabBarStyle: {
                    backgroundColor: "#0f0D23",
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    position: "absolute",
                    overflow: "hidden",
                    borderWidth: 1,
                    borderColor: "#0f0d23",
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            title="Home"
                            icon={<Feather name="home" size={20}/>}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="search"
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            title="Search"
                            icon={<Feather name="search" size={20}/>}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="saved"
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            title="Saved"
                            icon={<Feather name="heart" size={20}/>}
                        />
                    ),
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({focused}) => (
                        <TabIcon
                            focused={focused}
                            title="Profile"
                            icon={<Feather name="user" size={20}/>}
                        />
                    ),
                }}
            />
        </Tabs>
    );
};

export default _layout;

const styles = StyleSheet.create({});
