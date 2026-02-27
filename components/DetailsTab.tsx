import { Text, View, StyleSheet, TouchableOpacity, ScrollView, Linking, Animated} from "react-native"
import { Station } from "@/types/station"
import MapView, { Marker } from "react-native-maps"
import { useState, useRef } from "react"


type DetailsTabProp = {
    station: Station
}

export default function DetailsTab({ station }: DetailsTabProp) {
    const animatedHeight = useRef(new Animated.Value(100)).current;
    const [isExpanded, setIsExpanded] = useState(false)
    const [activeFilter, setActiveFilter] = useState("All")
    function toggleExpand() {
  setIsExpanded(!isExpanded);
  Animated.timing(animatedHeight, {
    toValue: isExpanded ? 100 : 220,
    duration: 300,
    useNativeDriver: false,
  }).start();
}

    function openGoogleMaps() {
        const url = `https://www.google.com/maps?q=${station.latitude},${station.longitude}`
        Linking.openURL(url)
    }

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <Text style={styles.sectionTitle}>Location Details</Text>
            <View style={[
                styles.locationRow,
                { flexDirection: isExpanded ? 'column' : 'row' }
            ]}>
                <View style={styles.mapWrapper}>
                    <TouchableOpacity activeOpacity={1} onPress={openGoogleMaps}>
                         <Animated.View style={{ height: animatedHeight, width: '100%' }}>
                        <MapView
                            style={[styles.miniMap, { height: isExpanded ? 200 : 100 }]}
                            initialRegion={{
                                latitude: station.latitude,
                                longitude: station.longitude,
                                latitudeDelta: 0.002,
                                longitudeDelta: 0.002
                            }}
                            scrollEnabled={false}
                            zoomEnabled={false}
                        >
                            <Marker
                                coordinate={{
                                    latitude: station.latitude,
                                    longitude: station.longitude
                                }}
                            />
                        </MapView>
                        </Animated.View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.expandButton}
                        onPress={toggleExpand }
                        activeOpacity={0.8}
                    >
                        <Text style={styles.expandIcon}>{isExpanded ? '⊡' : '⛶'}</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.addressContainer}>
                    <Text style={styles.fullAddress}>{station.address}</Text>
                    <View style={styles.divider} />
                    <Text style={styles.landmark}>Landmark - Jagatpura Flyover</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Amenities</Text>
            <View style={styles.amenitiesRow}>
                {station.amenities.map(function (amenity) {
                    return (
                        <View key={amenity} style={styles.amenityBadge}>
                            <Text style={styles.amenityText}>{amenity}</Text>
                        </View>
                    )
                })}
            </View>

            <Text style={styles.sectionTitle}>Explore Nearby Places</Text>
            <View style={styles.filterRow}>
                {["All", "Restaurant", "Mall", "Cafe"].map(function (filter) {
                    return (
                        <TouchableOpacity
                            key={filter}
                            onPress={function () { setActiveFilter(filter) }}
                            activeOpacity={0.8}
                            style={[styles.filterChip, activeFilter === filter && styles.activeFilterChip]}
                        >
                            <Text style={[styles.filterText, activeFilter === filter && styles.activeFilterText]}>
                                {filter}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 1

    },
    sectionTitle: {
        fontSize: 15,
        fontWeight: "700",
        color: "#1a1a1a",
        marginTop: 16,
        marginBottom: 10
    },
    locationRow: {
        flexDirection: "row",
        gap: 12
    },
    mapWrapper: {
        flex: 1,
        borderRadius: 12,
        overflow: "hidden",
        position: "relative"
    },
    miniMap: {
        width: "100%"
    },
    expandButton: {
        position: "absolute",
        top: 6,
        right: 6,
        backgroundColor: "white",
        padding: 5,
        borderRadius: 6,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2
    },
    expandIcon: {
        fontSize: 14,
        color: '#1a1a1a'
    },
    addressContainer: {
        flex: 1,
        gap: 6
    },
    fullAddress: {
        fontSize: 13,
        color: '#1a1a1a',
        fontWeight: '600',
        lineHeight: 20
    },
    divider: {
        height: 1,
        backgroundColor: '#e2e8f0'
    },
    landmark: {
        fontSize: 12,
        color: '#888'
    },
    amenitiesRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8
    },
    amenityBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#e2e8f0',
    },
    amenityText: {
        fontSize: 13,
        color: '#000000'
    },
    filterRow: {
        flexDirection: "row",
        gap: 8,
        flexWrap: "wrap"
    },
    filterChip: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: '#f1f5f9',
        borderWidth: 1,
        borderColor: '#e2e8f0'
    },
    activeFilterChip: {
        backgroundColor: '#1a1a1a',
        borderColor: '#1a1a1a'
    },
    filterText: {
        fontSize: 13,
        color: '#334155',
        fontWeight: '500'
    },
    activeFilterText: {
        color: 'white',
        fontWeight: '600'
    },
})