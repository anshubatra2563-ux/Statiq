import { useLocalSearchParams } from "expo-router"
import { View, Text, StyleSheet, Touchable, TouchableOpacity } from "react-native"
import StationData from "@/assets/data/station.json"
import { Station } from "@/types/station"
import { SafeAreaView } from "react-native-safe-area-context"
import { useState, useRef } from "react"
import PagerView from "react-native-pager-view"
import DetailsTab from "@/components/DetailsTab"

const stations = StationData as Station[]

export default function StationDetailScreen() {
    const [activeTab, setActiveTab] = useState<'charger' | 'details' | 'reviews'>('charger');
    const pagerRef = useRef<PagerView>(null)
    const { id } = useLocalSearchParams()

    const station = stations.find(function (s) {
        return s.id === id
    })
    console.log(station)
    console.log(station?.name)
    console.log(activeTab)
    if (!station) {
        return <View style={styles.container}>
            <Text>Station not found</Text>
        </View>
    }
    return (
        <View style={styles.container}>

            {/* Station Name + Rating */}
            <View style={styles.topRow}>
                <Text style={styles.stationName}>{station.name}</Text>
                <View style={styles.ratingBadge}>
                    <Text style={styles.ratingText}>{station.rating} ★</Text>
                </View>
            </View>

            <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
                {/* Address */}
                <Text style={styles.address}>📍 {station.address}</Text>
                {/* Total Ratings */}
                <Text style={styles.totalRatings}>{station.totalRatings} Reviews</Text>
            </View>

            {/* Open Now Badge */}
            <View style={styles.openRow}>
                <View style={styles.openBadge}>
                    <Text style={styles.openText}>● Open Now</Text>
                </View>
                <Text style={styles.hours}>• {station.operatingHours}</Text>
            </View>

            <View style={styles.tabBar}>
                {["charger", "details", "reviews"].map(function (tab, index) {
                    return (
                        <TouchableOpacity
                            key={tab}
                            onPress={function () {
                                setActiveTab(tab as any)
                                pagerRef.current?.setPage(index)
                            }}
                            style={[styles.tab,
                            activeTab === tab && styles.activeTab
                            ]}
                        >
                            <Text style={[
                                styles.tabText,
                                activeTab === tab && styles.activeTabText
                            ]}>
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                            </Text>
                        </TouchableOpacity>
                    )
                })}
            </View>

            <PagerView
                ref={pagerRef}
                style={{ flex: 1 }}
                initialPage={0}
                onPageSelected={function (e) {
                    const tabs = ['charger', 'details', 'reviews'];
                    setActiveTab(tabs[e.nativeEvent.position] as any);
                }}
            >
                <View key="0" style={{ flex: 1, padding: 16 }}>
                    <Text>Charger Tab</Text>
                </View>
                <View key="1" style={{ flex: 1, padding: 16 }}>
                    <DetailsTab station={station}/>
                </View>
                <View key="2" style={{ flex: 1, padding: 16 }}>
                    <Text>Reviews Tab</Text>
                </View>
            </PagerView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: 'white'
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    stationName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1a1a1a',
        flex: 1
    },
    ratingBadge: {
        borderWidth: 1,
        borderColor: '#0d8b3b',
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 4,
        backgroundColor: "#eff4f1"
    },
    ratingText: {
        color: '#0d8b3b',
        fontWeight: '600'
    },
    totalRatings: {
        color: '#888',
        fontSize: 13
    },
    address: {
        color: '#555',
        fontSize: 12
    },
    openRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
        gap: 8
    },
    openBadge: {
        backgroundColor: '#e5fcf0',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 4,
        borderWidth: 0.7,
        borderColor: '#0d8b3b'
    },
    openText: {
        color: '#37c586',
        fontWeight: '600',
        fontSize: 13
    },
    hours: {
        color: '#555',
        fontSize: 13
    },
    tabBar: {
        flexDirection: "row",
        marginTop: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#e5e7eb'
    },
    tab: {
        flex: 1,
        paddingVertical: 8,
        alignItems: "center"
    },
    tabText: {
        fontSize: 14,
        color: "#888",
        fontWeight: "500",
        textTransform: "capitalize"
    },
    activeTab: {
        borderBottomWidth: 2,
        borderBottomColor: "#d95133"
    },
    activeTabText: {
        color: "#d95133",
        fontWeight: "700"
    }
});



