import { Station } from "@/types/station";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { CARD_WIDTH } from '@/constants/layout';
type StationCardProps = {
  station: Station;
  onPress?: () => void;
};

export default function StationCard({ station, onPress }: StationCardProps) {
  return (
    <TouchableOpacity onPress={onPress} style={styles.card}  activeOpacity={1}>

      {/* Top Row - Network initial, Name, Rating */}
      <View style={styles.topRow}>
        <View style={styles.networkBadge}>
          <Text style={styles.networkInitial}>
            {station.network.charAt(0)}
          </Text>
        </View>
        <Text style={styles.stationName} numberOfLines={1}>
          {station.name}
        </Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>{station.rating} ★</Text>
        </View>
      </View>

      {/* Address */}
      <Text style={styles.address} numberOfLines={1}>
        {station.address}
      </Text>

      {/* Bottom Row - Available status + Charger types */}
      <View style={styles.bottomRow}>
        <View style={[
          styles.availableBadge,
          { borderColor: station.isAvailable ? '#9bebcc' : '#ef4444' }
        ]}>
          <Text style={[
            styles.availableText,
            { color: station.isAvailable ? '#37c586' : '#ef4444' }
          ]}>
            {station.isAvailable ? 'Available ✓' : 'Unavailable'}
          </Text>
        </View>

        <View style={styles.chargerTypes}>
          {station.chargerTypes.map(function(type) {
            return (
              <View key={type} style={styles.chargerBadge}>
                <Text style={styles.chargerText}>{type}</Text>
              </View>
            );
          })}
        </View>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH,
    backgroundColor: 'white',
    borderRadius: 13,
    padding: 12,
    gap: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  networkBadge: {
    width: 20,
    height: 20,
    borderRadius: 16,
    backgroundColor: '#1E3A5F',
    justifyContent: 'center',
    alignItems: 'center',
  },
  networkInitial: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },
  stationName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  ratingBadge: {
    borderWidth: 0.5,
    borderColor: '#0d8b3b',
    backgroundColor: '#eff4f1',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  ratingText: {
    color: '#0d8b3b',
    fontSize: 10,
    fontWeight: '600',
  },
  address: {
    fontSize: 13,
    color: '#666',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  availableBadge: {
    borderWidth: 0.8,
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#e5fcf0'
  },
  availableText: {
    fontSize: 13,
    fontWeight: '600',
  },
  chargerTypes: {
    flexDirection: 'row',
    gap: 6,
  },
  chargerBadge: {
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  chargerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
});