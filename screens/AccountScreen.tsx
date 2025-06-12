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
    Alert.alert(
      'Edit Profile',
      'This feature will be available in the next update.'
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Account</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <Image
            source={{ uri: userData.profileImage }}
            style={styles.profileImage}
          />
          <Text style={styles.userName}>{userData.name}</Text>
          <Text style={styles.userHandle}>{userData.username}</Text>
        </View>

        <View style={styles.menuSection}>
          {/* My Products */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => handleNavigation('Inventory')}
          >
            <View style={styles.menuIconContainer}>
              <Feather name="box" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.menuText}>My Products</Text>
          </TouchableOpacity>

          {/* Transfer History */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={() => Alert.alert('Transfer History', 'This feature will be available in the next update.')}
          >
            <View style={styles.menuIconContainer}>
              <Feather name="clock" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.menuText}>Transfer History</Text>
          </TouchableOpacity>

          {/* Edit Profile */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleEditProfile}
          >
            <View style={styles.menuIconContainer}>
              <Feather name="edit-2" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.menuText}>Edit Profile</Text>
          </TouchableOpacity>

          {/* Log Out */}
          <TouchableOpacity
            style={styles.menuItem}
            onPress={handleLogout}
          >
            <View style={styles.menuIconContainer}>
              <Feather name="log-out" size={28} color="#FFFFFF" />
            </View>
            <Text style={styles.menuText}>Log Out</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.footerSection}>
          <Text style={styles.versionText}>VLORE App v1.0.0</Text>
          <Text style={styles.copyright}>© 2024 VLORE. All rights reserved.</Text>
        </View>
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
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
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
    width: "45%",
    borderWidth:1,
    borderColor:"#555",
    gap:5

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