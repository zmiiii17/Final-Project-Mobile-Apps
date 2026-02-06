import { COLORS } from "@/src/constants/colors";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { TouchableOpacity } from "react-native";
import Animated, { ZoomIn } from "react-native-reanimated";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerTitleAlign: "center",
        headerStyle: { 
          backgroundColor: COLORS.primary,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: "white",
        headerTitleStyle: { 
          fontWeight: "900",
          fontSize: 20,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: "#94A3B8",
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopColor: COLORS.border,
          height: 65,
          paddingBottom: 10,
          paddingTop: 8,
          borderTopWidth: 1,
        },
        tabBarLabelStyle: {
          fontWeight: "800",
          fontSize: 12,
        },
        tabBarButton: (props) => (
          <TouchableOpacity
            {...props}
            activeOpacity={0.7}
          />
        ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          headerTitle: "Monexia",
          tabBarIcon: ({ color, size, focused }) => (
            <Animated.View key={focused ? 'active' : 'inactive'} entering={focused ? ZoomIn.duration(200) : undefined}>
              <Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />
            </Animated.View>
          ),
        }}
      />

      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          headerTitle: "Statistics",
          tabBarIcon: ({ color, size, focused }) => (
            <Animated.View key={focused ? 'active' : 'inactive'} entering={focused ? ZoomIn.duration(200) : undefined}>
              <Ionicons name={focused ? "pie-chart" : "pie-chart-outline"} size={size} color={color} />
            </Animated.View>
          ),
        }}
      />

      <Tabs.Screen
        name="add"
        options={{
          title: "Add",
          headerTitle: "Add Transaction",
          tabBarIcon: ({ color, size, focused }) => (
            <Animated.View key={focused ? 'active' : 'inactive'} entering={focused ? ZoomIn.duration(200) : undefined}>
              <Ionicons 
                name={focused ? "add-circle" : "add-circle-outline"} 
                size={size} 
                color={color} 
              />
            </Animated.View>
          ),
        }}
      />

      <Tabs.Screen
        name="setting"
        options={{
          title: "Settings",
          headerTitle: "Settings",
          tabBarIcon: ({ color, size, focused }) => (
            <Animated.View key={focused ? 'active' : 'inactive'} entering={focused ? ZoomIn.duration(200) : undefined}>
              <MaterialCommunityIcons name={focused ? "cog" : "cog-outline"} size={size} color={color} />
            </Animated.View>
          ),
        }}
      />
    </Tabs>
  );
}