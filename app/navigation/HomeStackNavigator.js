import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import ReportScreen from "../screens/ReportScreen";
import ItemDetailScreen from "../screens/ItemDetailScreen";

const Stack = createNativeStackNavigator();

const headerStyle = {
  headerStyle: { backgroundColor: "#003B6F" },
  headerTintColor: "#fff",
  headerTitleStyle: { fontWeight: "bold" },
  headerBackTitleVisible: false,
};

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen
        name="Report"
        component={ReportScreen}
        options={({ route }) => ({
          ...headerStyle,
          headerShown: true,
          title: route.params?.type === "lost" ? "Report Lost Item" : "Report Found Item",
        })}
      />
      <Stack.Screen
        name="ItemDetail"
        component={ItemDetailScreen}
        options={{
          ...headerStyle,
          headerShown: true,
          title: "Item Details",
        }}
      />
    </Stack.Navigator>
  );
}
