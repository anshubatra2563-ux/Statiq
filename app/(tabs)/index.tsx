import { FlatList, StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import * as Location from 'expo-location';
import { useState, useEffect, useRef } from 'react';
import StationData from "@/assets/data/station.json"
import { Station } from "@/types/station"
import * as Linking from "expo-linking";
import StationCard from '@/components/StationCard';
import { CARD_WIDTH } from '@/constants/layout';
import { router } from "expo-router"

const stations = StationData as Station[]

export default function MapScreen() {
  const mapRef = useRef<MapView>(null)
  const flatListRef = useRef<FlatList>(null)
  const [selectedStation, setSelectedStation] = useState<Station>(stations[0])
  const [userLocation, setUserLocation] = useState({
    latitude: 26.8946,
    longitude: 75.7855,
  });

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    console.log("Permission status:", status);
    if (status !== "granted") {
      alert("Location permission denied. Please enable it from settings.");

      Linking.openSettings();

      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setUserLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });
  };

  function onMarkerPress(station: Station, index: number) {
    setSelectedStation(station)
    mapRef.current?.animateToRegion({
      latitude: station.latitude,
      longitude: station.longitude,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    }, 500)
    flatListRef.current?.scrollToIndex({ index, animated: true })
  }

  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        region={{
          latitude: userLocation.latitude,
          longitude: userLocation.longitude,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
        showsUserLocation={true}
        showsMyLocationButton={true}
      >
        {stations.map((station, index) => (
          <Marker
            key={station.id}
            coordinate={{
              latitude: station.latitude,
              longitude: station.longitude
            }}
            pinColor={station.isAvailable ? "green" : "red"}
            onPress={function () { onMarkerPress(station, index) }}
          />
        ))}
      </MapView>
      <FlatList
        ref={flatListRef}
        data={stations}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={function (item) { return item.id; }}
        renderItem={function ({ item, index }) {
          return (
            <StationCard
              station={item}
              onPress={function () { 
                router.push(`/station-detail/${item.id}`)
              }}
            />
          )
        }}
        snapToInterval={CARD_WIDTH + 10}
        decelerationRate="fast"
        onScrollToIndexFailed={function (info) {
          flatListRef.current?.scrollToOffset({
            offset: info.averageItemLength * info.index,
            animated: true,
          });
        }}
        onMomentumScrollEnd={function(e) {
          const index = Math.round(
            e.nativeEvent.contentOffset.x / (CARD_WIDTH + 10)
          )
          const station = stations[index]
          setSelectedStation(station)
          mapRef.current?.animateToRegion({
            latitude: station.latitude,
            longitude: station.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05
          },500)
        }}
        style={styles.flatList}
        contentContainerStyle={styles.flatListContent}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  flatList: {
    position: 'absolute',
    bottom: 5,
  },
  flatListContent: {
    paddingHorizontal: 10,
    gap: 10,
  }
});