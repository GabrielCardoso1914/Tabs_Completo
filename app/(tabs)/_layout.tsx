import { AntDesign, Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { screenOptionsFactory } from "expo-router/build/useScreens";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
      tabBarStyle:{
        backgroundColor:"#1e293b",
        height:100,
      },
      tabBarLabelStyle:{
        fontSize:14,
        fontWeight:"bold",
      },
        headerShown: true,
        tabBarActiveTintColor: '#3b82f6', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
      }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Seja Bem-Vindo",
            tabBarIcon: ({ color }) => <AntDesign name="car" size={24} color="black" />,
            tabBarBadge: "10",
          }}
      />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "Perfil", 
            tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }}
      />
    </Tabs>
  );
}