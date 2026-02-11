import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { WeatherData } from '@/services/weatherService';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface WeatherCardProps {
    weather: WeatherData | null;
    loading: boolean;
    error: string | null;
}

export function WeatherCard({ weather, loading, error }: WeatherCardProps) {
    const colorScheme = useColorScheme();

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color={Colors[colorScheme ?? 'light'].tint} />
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.container}>
                <ThemedText type="subtitle" style={{ color: '#FF6B6B' }}>
                    {error}
                </ThemedText>
            </View>
        );
    }

    if (!weather) {
        return (
            <View style={styles.container}>
                <ThemedText type="subtitle">No data available</ThemedText>
            </View>
        );
    }

    return (
        <View style={[styles.container, styles.card]}>
            <View style={styles.iconSection}>
                <ThemedText style={styles.icon}>{weather.icon}</ThemedText>
            </View>

            <View style={styles.tempSection}>
                <ThemedText style={styles.temperature}>
                    {weather.temp}°
                </ThemedText>
            </View>

            <View style={styles.infoSection}>
                <ThemedText style={styles.city}>
                    {weather.city}
                </ThemedText>
                <ThemedText style={styles.description}>
                    {weather.description}
                </ThemedText>
            </View>

            <View style={styles.spacer} />

            <View style={styles.feelsLikeRow}>
                <ThemedText style={styles.label}>Feels like:</ThemedText>
                <ThemedText style={styles.value}>{weather.feelsLike}°C</ThemedText>
            </View>

            <View style={styles.spacer} />

            <View style={styles.detailsContainer}>
                <View style={styles.detailBox}>
                    <ThemedText style={styles.detailLabel}>💧</ThemedText>
                    <ThemedText style={styles.detailValue}>{weather.humidity}%</ThemedText>
                </View>

                <View style={styles.detailBox}>
                    <ThemedText style={styles.detailLabel}>💨</ThemedText>
                    <ThemedText style={styles.detailValue}>{weather.windSpeed}</ThemedText>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 0,
        marginVertical: 0,
    },
    card: {
        borderRadius: 16,
        padding: 10,
        marginHorizontal: 4,
        marginVertical: 6,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    iconSection: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 140,
        marginBottom: 10,
        padding: 10,
    },
    icon: {
        fontSize: 90,
        lineHeight: 110,
    },
    tempSection: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 95,
        marginBottom: 2,
        paddingVertical: 8,
    },
    temperature: {
        fontSize: 48,
        fontWeight: '900',
        lineHeight: 60,
    },
    infoSection: {
        alignItems: 'center',
        marginBottom: 12,
        minHeight: 70,
        justifyContent: 'center',
        paddingVertical: 4,
    },
    city: {
        fontSize: 20,
        fontWeight: '700',
        marginBottom: 4,
        textAlign: 'center',
    },
    description: {
        fontSize: 14,
        fontWeight: '500',
        opacity: 0.8,
        textAlign: 'center',
    },
    spacer: {
        height: 6,
    },
    feelsLikeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 12,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 10,
        marginBottom: 8,
        minHeight: 45,
    },
    label: {
        fontSize: 14,
        opacity: 0.8,
        fontWeight: '500',
    },
    value: {
        fontSize: 16,
        fontWeight: '700',
    },
    divider: {
        height: 0,
        backgroundColor: 'rgba(0,0,0,0.1)',
        marginVertical: 0,
    },
    detailsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 8,
    },
    detailBox: {
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 14,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 10,
        flex: 1,
        minHeight: 95,
        justifyContent: 'center',
    },
    detailLabel: {
        fontSize: 32,
        marginBottom: 6,
        lineHeight: 40,
    },
    detailValue: {
        fontSize: 16,
        fontWeight: '700',
        textAlign: 'center',
    },
});
