import { StyleSheet, RefreshControl, ScrollView, View, TouchableOpacity, FlatList, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState, useEffect } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WeatherCard } from '@/components/weather-card';
import { fetchWeather, WeatherData } from '@/services/weatherService';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

const CITIES = ['Warsaw', 'London', 'New York', 'Tokyo', 'Paris', 'Sydney', 'Berlin', 'Toronto', 'Dubai', 'Singapore'];

export default function HomeScreen() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCity, setSelectedCity] = useState('Warsaw');
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const colorScheme = useColorScheme();

  const loadWeather = async (city: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err) {
      setError('Failed to fetch weather.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadWeather(selectedCity);
  }, [selectedCity]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadWeather(selectedCity);
    setRefreshing(false);
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setDropdownVisible(false);
  };

  const bgColor = colorScheme === 'dark' ? '#0a0e27' : '#e8f4f8';
  const textColor = colorScheme === 'dark' ? '#fff' : '#000';
  const pickerBackgroundColor = colorScheme === 'dark' ? '#1a1f3a' : '#f0f0f0';
  const dropdownBg = colorScheme === 'dark' ? '#1a1f3a' : '#fff';

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: bgColor }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors[colorScheme ?? 'light'].tint}
          />
        }>
        <View style={styles.header}>
          <ThemedText type="title" style={styles.title}>
            Weather in {selectedCity}
          </ThemedText>
        </View>

        <View style={[styles.pickerContainer, { backgroundColor: pickerBackgroundColor }]}>
          <ThemedText style={styles.pickerLabel}>Select City:</ThemedText>
          <TouchableOpacity
            style={[styles.pickerButton, { borderColor: textColor }]}
            onPress={() => setDropdownVisible(true)}
          >
            <ThemedText style={styles.pickerButtonText}>{selectedCity}</ThemedText>
          </TouchableOpacity>
        </View>

        <Modal
          visible={dropdownVisible}
          transparent={true}
          animationType="fade"
          onRequestClose={() => setDropdownVisible(false)}
        >
          <TouchableOpacity
            style={styles.modalOverlay}
            onPress={() => setDropdownVisible(false)}
            activeOpacity={1}
          >
            <View style={[styles.dropdownList, { backgroundColor: dropdownBg }]}>
              <FlatList
                data={CITIES}
                keyExtractor={(item) => item}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.dropdownItem,
                      { borderBottomColor: textColor },
                      selectedCity === item && { backgroundColor: 'rgba(135, 206, 250, 0.3)' }
                    ]}
                    onPress={() => handleCitySelect(item)}
                  >
                    <ThemedText style={{ fontSize: 16, color: textColor }}>
                      {item}
                    </ThemedText>
                  </TouchableOpacity>
                )}
                scrollEnabled={false}
              />
            </View>
          </TouchableOpacity>
        </Modal>

        <WeatherCard weather={weather} loading={loading} error={error} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: 0,
    paddingBottom: 20,
  },
  header: {
    marginTop: 20,
    marginBottom: 12,
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
  },
  pickerContainer: {
    marginHorizontal: 16,
    marginVertical: 12,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  pickerLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  pickerButton: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
  },
  pickerButtonText: {
    fontSize: 16,
    fontWeight: '500',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdownList: {
    width: '80%',
    borderRadius: 12,
    maxHeight: 300,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  dropdownItem: {
    padding: 12,
    borderBottomWidth: 1,
  },
});
