import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Toaster } from 'sonner-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

// Import screens
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import InventoryScreen from "./src/screens/InventoryScreen";
import TransferScreen from "./src/screens/TransferScreen";
import AccountScreen from "./src/screens/AccountScreen";
import LogoIcon from './assets/images/logo.svg';
import LogoGreen from './assets/images/logo-green.svg';
import DashboardIcon from './assets/images/dashboard.svg';
import DashboardGreen from './assets/images/dashboard-green.svg'
import TransferIcon from './assets/images/transfer.svg'
import TransferGreen from './assets/images/transfer-green.svg'
import AccountIcon from './assets/images/account.svg'
import AccountGreen from './assets/images/account-green.svg'
import SettingsScreen from './src/components/SettingsScreen';
import EditProfileScreen from './src/components/EditProfileScreen';
import NotificationsScreen from './src/components/Notification';
const Stack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const AccountStack = createNativeStackNavigator();


function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#ffffff',
        tabBarInactiveTintColor: '#666666',
        tabBarStyle: {
          backgroundColor: '#000000',
          borderTopWidth: 0,
          paddingTop: 5
        },
        tabBarIconStyle: {
          marginBottom: -4
        }
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}

        options={{
          tabBarIcon: ({ color, size, focused }) => (
            !focused ? <LogoIcon width={30} height={30} /> : <LogoGreen width={30} height={30} />

          ),
          title: ""
        }}
      />
      <Tab.Screen
        name="Inventory"
        component={InventoryScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            !focused ? <DashboardIcon width={30} height={30} /> : <DashboardGreen width={30} height={30} />
          ),
          title: ""
        }}
      />
      <Tab.Screen
        name="Transfer"
        component={TransferScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            !focused ? <TransferIcon width={30} height={30} /> : <TransferGreen width={30} height={30} />
          ),
          title: ""
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountStackNavigator}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            !focused ? <AccountIcon width={30} height={30} /> : <AccountGreen width={30} height={30} />
          ),
          title: ""
        }}
      />
    </Tab.Navigator>
  );
}

function RootStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="MainApp" component={MainTabs} />
    </Stack.Navigator>
  );
}
function AccountStackNavigator() {
  return (
    <AccountStack.Navigator screenOptions={{ headerShown: false }}>
      <AccountStack.Screen name="AccountHome" component={AccountScreen} />

      <AccountStack.Screen name="EditProfile" component={EditProfileScreen} />
    </AccountStack.Navigator>
  );
}
function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="Notificaiton" component={NotificationsScreen} />
      <HomeStack.Screen name="EditProfile" component={EditProfileScreen} />
      <AccountStack.Screen name="Settings" component={SettingsScreen} />
    </HomeStack.Navigator>
  );
}


export default function App() {
  return (
    <SafeAreaProvider style={styles.container}>
      <Toaster />
      <NavigationContainer>
        <RootStack />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    userSelect: "none"
  }
});
//  npm config --location=project set legacy-peer-deps=true