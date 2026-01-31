import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { 
  StyleSheet, 
  Text, 
  View, 
  TouchableOpacity, 
  ScrollView,
  Image,
  Platform,
  Alert
} from 'react-native';
import * as Haptics from 'expo-haptics';
import * as Location from 'expo-location';
import * as ImagePicker from 'expo-image-picker';
import { Accelerometer, Gyroscope } from 'expo-sensors';

const Tab = createBottomTabNavigator();

// Home Screen
function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚀 Expo Demo App</Text>
        <Text style={styles.subtitle}>Expoの基本機能をデモします</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📱 このアプリについて</Text>
        <Text style={styles.cardText}>
          このアプリはExpoの様々な機能を体験できるデモアプリです。
          下のタブから各機能をお試しください。
        </Text>
      </View>

      <View style={styles.featureList}>
        <Text style={styles.featureItem}>✅ 触覚フィードバック (Haptics)</Text>
        <Text style={styles.featureItem}>✅ 位置情報 (Location)</Text>
        <Text style={styles.featureItem}>✅ センサー (Accelerometer/Gyroscope)</Text>
        <Text style={styles.featureItem}>✅ 画像ピッカー (Image Picker)</Text>
      </View>
    </ScrollView>
  );
}

// Haptics Screen
function HapticsScreen() {
  const triggerHaptic = async (type) => {
    switch(type) {
      case 'light':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'success':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'error':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.screenTitle}>📳 触覚フィードバック</Text>
      
      <TouchableOpacity style={styles.button} onPress={() => triggerHaptic('light')}>
        <Text style={styles.buttonText}>Light Impact</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.buttonMedium]} onPress={() => triggerHaptic('medium')}>
        <Text style={styles.buttonText}>Medium Impact</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.buttonHeavy]} onPress={() => triggerHaptic('heavy')}>
        <Text style={styles.buttonText}>Heavy Impact</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.buttonSuccess]} onPress={() => triggerHaptic('success')}>
        <Text style={styles.buttonText}>Success ✓</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.buttonError]} onPress={() => triggerHaptic('error')}>
        <Text style={styles.buttonText}>Error ✗</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Location Screen
function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const getLocation = async () => {
    setLoading(true);
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('位置情報の権限が拒否されました');
        setLoading(false);
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});
      setLocation(loc);
      setErrorMsg(null);
    } catch (error) {
      setErrorMsg('位置情報の取得に失敗しました');
    }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.screenTitle}>📍 位置情報</Text>
      
      <TouchableOpacity style={styles.button} onPress={getLocation} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? '取得中...' : '現在地を取得'}</Text>
      </TouchableOpacity>
      
      {errorMsg && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{errorMsg}</Text>
        </View>
      )}
      
      {location && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>現在地</Text>
          <Text style={styles.locationText}>緯度: {location.coords.latitude.toFixed(6)}</Text>
          <Text style={styles.locationText}>経度: {location.coords.longitude.toFixed(6)}</Text>
          <Text style={styles.locationText}>精度: {location.coords.accuracy?.toFixed(2)}m</Text>
          <Text style={styles.locationText}>高度: {location.coords.altitude?.toFixed(2)}m</Text>
        </View>
      )}
    </ScrollView>
  );
}

// Sensors Screen
function SensorsScreen() {
  const [accelData, setAccelData] = useState({ x: 0, y: 0, z: 0 });
  const [gyroData, setGyroData] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    Gyroscope.setUpdateInterval(100);
    
    const accelSub = Accelerometer.addListener(data => setAccelData(data));
    const gyroSub = Gyroscope.addListener(data => setGyroData(data));

    return () => {
      accelSub.remove();
      gyroSub.remove();
    };
  }, []);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.screenTitle}>🎛️ センサー</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>加速度センサー</Text>
        <Text style={styles.sensorText}>X: {accelData.x.toFixed(3)}</Text>
        <Text style={styles.sensorText}>Y: {accelData.y.toFixed(3)}</Text>
        <Text style={styles.sensorText}>Z: {accelData.z.toFixed(3)}</Text>
      </View>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>ジャイロスコープ</Text>
        <Text style={styles.sensorText}>X: {gyroData.x.toFixed(3)}</Text>
        <Text style={styles.sensorText}>Y: {gyroData.y.toFixed(3)}</Text>
        <Text style={styles.sensorText}>Z: {gyroData.z.toFixed(3)}</Text>
      </View>
      
      <Text style={styles.hintText}>端末を動かしてみてください</Text>
    </ScrollView>
  );
}

// Image Picker Screen
function ImageScreen() {
  const [image, setImage] = useState(null);

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('カメラの権限が必要です');
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.screenTitle}>🖼️ 画像ピッカー</Text>
      
      <TouchableOpacity style={styles.button} onPress={pickImage}>
        <Text style={styles.buttonText}>ライブラリから選択</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.buttonSecondary]} onPress={takePhoto}>
        <Text style={styles.buttonText}>カメラで撮影</Text>
      </TouchableOpacity>
      
      {image && (
        <View style={styles.imageContainer}>
          <Image source={{ uri: image }} style={styles.image} />
        </View>
      )}
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          tabBarActiveTintColor: '#6366f1',
          tabBarInactiveTintColor: '#9ca3af',
          tabBarStyle: {
            backgroundColor: '#1f2937',
            borderTopColor: '#374151',
          },
          headerStyle: {
            backgroundColor: '#1f2937',
          },
          headerTintColor: '#fff',
        }}
      >
        <Tab.Screen 
          name="ホーム" 
          component={HomeScreen}
          options={{ tabBarIcon: () => <Text>🏠</Text> }}
        />
        <Tab.Screen 
          name="触覚" 
          component={HapticsScreen}
          options={{ tabBarIcon: () => <Text>📳</Text> }}
        />
        <Tab.Screen 
          name="位置" 
          component={LocationScreen}
          options={{ tabBarIcon: () => <Text>📍</Text> }}
        />
        <Tab.Screen 
          name="センサー" 
          component={SensorsScreen}
          options={{ tabBarIcon: () => <Text>🎛️</Text> }}
        />
        <Tab.Screen 
          name="画像" 
          component={ImageScreen}
          options={{ tabBarIcon: () => <Text>🖼️</Text> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#9ca3af',
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 24,
    marginTop: 10,
  },
  card: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 14,
    color: '#d1d5db',
    lineHeight: 22,
  },
  featureList: {
    backgroundColor: '#1f2937',
    borderRadius: 16,
    padding: 20,
  },
  featureItem: {
    fontSize: 16,
    color: '#10b981',
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
  },
  buttonMedium: {
    backgroundColor: '#8b5cf6',
  },
  buttonHeavy: {
    backgroundColor: '#7c3aed',
  },
  buttonSuccess: {
    backgroundColor: '#10b981',
  },
  buttonError: {
    backgroundColor: '#ef4444',
  },
  buttonSecondary: {
    backgroundColor: '#374151',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorCard: {
    backgroundColor: '#7f1d1d',
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  errorText: {
    color: '#fecaca',
    fontSize: 14,
  },
  locationText: {
    fontSize: 16,
    color: '#d1d5db',
    marginBottom: 8,
  },
  sensorText: {
    fontSize: 18,
    color: '#60a5fa',
    fontFamily: Platform.OS === 'ios' ? 'Menlo' : 'monospace',
    marginBottom: 4,
  },
  hintText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 20,
  },
  imageContainer: {
    marginTop: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 16,
  },
});
