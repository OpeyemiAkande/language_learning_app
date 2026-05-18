import {Tabs} from "expo-router";
import React from "react";

import {HapticTab} from "@/components/haptic-tab";
import {IconSymbol} from "@/components/ui/icon-symbol";
import {Colors} from "@/constants/theme";
import {useColorScheme} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function TabLayout() {
  const colorScheme = useColorScheme();
  console.log(colorScheme);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme ?? "light"].background,
          borderTopColor: Colors.borderColor
        },
        tabBarButton: HapticTab
      }}
    >
      <Tabs.Screen
        name="lessons"
        options={{
          title: "Lessons",
          tabBarIcon: ({color}) => (
            <Ionicons size={28} name="school" color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="conversation"
        options={{
          title: "Conversations",
          tabBarIcon: ({color}) => (
            <Ionicons size={28} name="chatbubbles-sharp" color={color} />
          )
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({color}) => (
            <Ionicons name="person" size={28} color={color} />
          )
        }}
      />
    </Tabs>
  );
}
