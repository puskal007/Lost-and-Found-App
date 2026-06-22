import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import HomeStackNavigator from "./HomeStackNavigator";
import MyPostsScreen from "../screens/MyPostsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();

const tabIcon = (name) => ({ focused }) => {
  const icons = { Home: "??", MyPosts: "??", Profile: "??" };
  const opacity = focused ? 1 : 0.45;
  return <Text style={{ fontSize: 22, opacity }}>{icons[name]}</Text>;
};

export default function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: "#fff", borderTopColor: "#eee", height: 60, paddingBottom: 8 },
        tabBarActiveTintColor: "#003B6F",
        tabBarInactiveTintColor: "#aaa",
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ title: "Browse", tabBarIcon: tabIcon("Home") }}
      />
      <Tab.Screen
        name="MyPosts"
        component={MyPostsScreen}
        options={{ title: "My Posts", tabBarIcon: tabIcon("MyPosts") }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ title: "Profile", tabBarIcon: tabIcon("Profile") }}
      />
    </Tab.Navigator>
  );
}
