# Expo Bare Workflow NFC App 📱⚡

A high-performance React Native application built on top of the **Expo Bare Workflow**, featuring native integration with **NFC (Near Field Communication)** technology to read, write, and manage passive NFC tags.

---

## 🚀 Key Features
* **Bare Workflow Performance:** Full access to native iOS (`Objective-C/Swift`) and Android (`Java/Kotlin`) directories while preserving Expo's development speed.
* **NFC Tag Management:** Direct hardware access using `react-native-nfc-manager` to interact with NDEF and Mifare tags.
* **Cross-Platform Compatibility:** Unified JavaScript API handling background dispatching, tag scanning, and payloads for both iOS and Android.

---

## 🛠️ Prerequisites
Before starting, ensure your machine and device meet these criteria:
* **Node.js:** v18 or newer
* **Package Manager:** `bun`, `pnpm`, or `npm`
* **Development Hardware:** A physical iOS or Android device with a functioning NFC chip (NFC testing **does not** work on simulators or emulators).
* **Mac OS (Optional):** Required only if compiling the iOS native application via Xcode.

---

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   cd your-nfc-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Generate Native Folders (`/ios` and `/android`):**
   Since this is a bare/prebuild setup, generate your platform-specific native directories by running:
   ```bash
   npx expo prebuild
   ```

---

## 🔒 Native NFC Configurations

Because this application interacts directly with phone hardware, the native project layers require explicit permissions. 

### 🤖 Android Setup
Verify that `android/app/src/main/AndroidManifest.xml` includes the hardware requirement and permissions:
```xml
<uses-permission android:name="android.permission.NFC" />
<uses-feature android:name="android.hardware.nfc" android:required="true" />
```

### 🍏 iOS Setup
1. Open the project in Xcode (`open ios/yourAppName.xcworkspace`).
2. Navigate to your target settings under **Signing & Capabilities**.
3. Click `+ Capability` and add **Near Field Communication Tag Reading**.
4. Ensure your `ios/yourAppName/Info.plist` contains the usage description:
   ```xml
   <key>NFCReaderUsageDescription</key>
   <string>This app requires NFC access to scan and write to physical tags.</string>
   ```

---

## 🏃 Running the Application

Because this app utilizes custom native code (`react-native-nfc-manager`), you **cannot** run it inside the standard Expo Go client app. You must build your own custom development binary.

### Android Development Build
```bash
npx expo run:android
```

### iOS Development Build
```bash
npx expo run:ios
```

---

## 💡 Basic NFC Implementation Quickstart

Here is how the core architecture handles an NDEF tag read session using hooks inside your app components:

```javascript
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';

// Pre-initialize the native module
NfcManager.start();

export default function App() {
  async function readNfcTag() {
    try {
      // Request technology scan session
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const tag = await NfcManager.getTag();
      console.warn('NFC Tag Discovered:', tag);
    } catch (ex) {
      console.warn('NFC Read Exception:', ex);
    } finally {
      // Clean up hardware listener session 
      NfcManager.cancelTechnologyRequest();
    }
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={readNfcTag}>
        <Text style={styles.text}>Scan NFC Tag</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  button: { backgroundColor: '#007AFF', padding: 15, borderRadius: 8 },
  text: { color: '#FFF', fontWeight: 'bold' }
});
```

---

## 📄 License
This project is licensed under the [MIT License](https://opensource.org).
