import { Tabs } from "expo-router"
import  { MaterialCommunityIcons, FontAwesome6 } from '@expo/vector-icons';


export default function TabsLayout() {
    return <Tabs screenOptions={{headerShown: false}}>
        <Tabs.Screen 
            name="index"
            options={{
                title: "Maps",
                tabBarIcon : ({color}) => (
                    <MaterialCommunityIcons name="map-search-outline" size={24} color={color} />
                )
            }}
        />

        <Tabs.Screen 
            name="wallet"
            options={{
                title: "Wallet",
                tabBarIcon : ({color}) => (
                    <MaterialCommunityIcons name="wallet-outline" size={24} color={color} />
                )
            }}
        />

        <Tabs.Screen 
            name="trips"
            options={{
                title: "Trips",
                tabBarIcon : ({color}) => (
                    <FontAwesome6 name="route" size={24} color={color} />
                )
            }}
        />

        <Tabs.Screen 
            name="bookings"
            options={{
                title: "Bookings",
                tabBarIcon : ({color}) => (
                    <MaterialCommunityIcons name="clipboard-check-outline" size={24} color={color} />
                )
            }}
        />

    </Tabs>
}