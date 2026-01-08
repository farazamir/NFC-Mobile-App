import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useNavigation } from '@react-navigation/native';
import { Feather } from '@expo/vector-icons';
import LogoutIcon from '../../assets/images/logout.svg'
import Products from '../../assets/images/my_products.svg'
import History from '../../assets/images/my_history.svg'
import AccountEdit from '../../assets/images/edit_icon.svg'

export default function AccountScreen() {
  const navigation = useNavigation();



  // Mock user data
  const userData = {
    name: 'Aisler V.',
    username: '@aislervee',
    profileImage: 'https://api.a0.dev/assets/image?text=AV&aspect=1:1&seed=user123',
  };

  const handleNavigation = (screen: string) => {
    // Navigate to specific screens within the app
    navigation.navigate(screen as never);
  };

  const handleLogout = () => {
    // In a real app, perform logout operations
    Alert.alert(
      'Logout',
      'Are you sure you want to log out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => navigation.navigate('Welcome' as never)
        }
      ]
    );
  };

  const handleEditProfile = () => {
    // In a real app, navigate to edit profile screen
    // For now, just show an alert
    navigation.navigate('EditProfile')
    // Alert.alert(
    //   'Edit Profile',
    //   'This feature will be available in the next update.'
    // );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Account</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 10 }}>

            <Image
              source={{ uri: userData.profileImage }}
              style={styles.profileImage}
            />
            <View>

              <Text style={styles.userName}>{userData.name}</Text>
              <Text style={styles.userHandle}>{userData.username}</Text>
            </View>
          </View>
          <TouchableOpacity

            onPress={handleEditProfile}
          >
            <View style={styles.menuProfile}>
              <AccountEdit />
            </View>

          </TouchableOpacity>
        </View>

        <View style={styles.menuSection}>
          {/* My Products */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleNavigation('Inventory')}
          >
            <View style={styles.menuIconContainer}>
              <Products />
            </View>
            <Text style={styles.menuText}>My Products</Text>
          </TouchableOpacity>

          {/* Transfer History */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Transfer History', 'This feature will be available in the next update.')}
          >
            <View style={styles.menuIconContainer}>
              <History />
            </View>
            <Text style={styles.menuText}>Transfer History</Text>
          </TouchableOpacity>

          {/* Edit Profile */}


          {/* Log Out */}
        </View>
        <TouchableOpacity
          style={styles.logoutItem}
          onPress={handleLogout}
        >
          <View style={styles.menuIconContainer}>
            <LogoutIcon />
          </View>
          <Text style={styles.menuText}>Log Out</Text>
        </TouchableOpacity>


      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  header: {
    padding: 16,
    marginBottom: 8,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 32,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 50,

  },
  userName: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  userHandle: {
    color: '#AAAAAA',
    fontSize: 16,
  },
  menuSection: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    padding: 8,
    marginBottom: 24,
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 5
  },
  menuItem: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'center',
    width: "49%",
    borderWidth: 1,
    borderColor: "#555",


  },
  logoutItem: {
    flexDirection: 'column',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    justifyContent: 'center',
    width: "98%",
    borderWidth: 1,
    borderColor: "#555",
    gap: 5,
    borderRadius: 5

  },
  menuIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.01)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  menuProfile: {
    padding:20,
    borderRadius: 50,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',

  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  footerSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  versionText: {
    color: '#555555',
    marginBottom: 4,
  },
  copyright: {
    color: '#444444',
    fontSize: 12,
  },
});