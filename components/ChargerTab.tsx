import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Station } from "@/types/station";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useState } from "react";

type ChargerTabProps = {
  station: Station;
};

type ConnectorType = {
  type: string;
  power: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  priceLabel: string;
};

const CONNECTOR_INFO: Record<string, ConnectorType> = {
  AC: {
    type: "AC Charging",
    power: "22 kW",
    icon: "lightning-bolt-outline",
    color: "#3b82f6",
    priceLabel: "Standard",
  },
  DC: {
    type: "DC Fast Charging",
    power: "50–150 kW",
    icon: "lightning-bolt",
    color: "#f59e0b",
    priceLabel: "Fast",
  },
};

// Generate mock slot data based on station
function generateSlots(station: Station) {
  const slots = [];
  for (let i = 1; i <= station.totalSlots; i++) {
    slots.push({
      id: i,
      label: `Slot ${String(i).padStart(2, "0")}`,
      type: station.chargerTypes[i % station.chargerTypes.length],
      isAvailable: i <= station.availableSlots,
    });
  }
  return slots;
}

export default function ChargerTab({ station }: ChargerTabProps) {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const slots = generateSlots(station);
  const availabilityPercent = Math.round(
    (station.availableSlots / station.totalSlots) * 100
  );

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.content}
    >
      {/* Availability Overview */}
      <View style={styles.overviewCard}>
        <View style={styles.overviewRow}>
          <View style={styles.overviewItem}>
            <Text style={styles.overviewNum}>{station.availableSlots}</Text>
            <Text style={styles.overviewLabel}>Available</Text>
          </View>
          <View style={styles.overviewDivider} />
          <View style={styles.overviewItem}>
            <Text style={[styles.overviewNum, { color: "#ef4444" }]}>
              {station.totalSlots - station.availableSlots}
            </Text>
            <Text style={styles.overviewLabel}>In Use</Text>
          </View>
          <View style={styles.overviewDivider} />
          <View style={styles.overviewItem}>
            <Text style={styles.overviewNum}>{station.totalSlots}</Text>
            <Text style={styles.overviewLabel}>Total</Text>
          </View>
        </View>

        {/* Progress bar */}
        <View style={styles.progressBg}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${availabilityPercent}%`,
                backgroundColor:
                  availabilityPercent > 50
                    ? "#22c55e"
                    : availabilityPercent > 20
                    ? "#f59e0b"
                    : "#ef4444",
              },
            ]}
          />
        </View>
        <Text style={styles.progressLabel}>{availabilityPercent}% slots free</Text>
      </View>

      {/* Charger Types */}
      <Text style={styles.sectionTitle}>Charger Types</Text>
      <View style={styles.chargerTypesRow}>
        {station.chargerTypes.map((type) => {
          const info = CONNECTOR_INFO[type];
          if (!info) return null;
          return (
            <View key={type} style={styles.chargerTypeCard}>
              <View
                style={[
                  styles.chargerIconWrap,
                  { backgroundColor: info.color + "18" },
                ]}
              >
                <MaterialCommunityIcons
                  name={info.icon}
                  size={24}
                  color={info.color}
                />
              </View>
              <Text style={styles.chargerTypeName}>{info.type}</Text>
              <Text style={styles.chargerTypePower}>{station.powerOutput}</Text>
              <View
                style={[
                  styles.chargerTypePill,
                  { backgroundColor: info.color + "18" },
                ]}
              >
                <Text style={[styles.chargerTypePillText, { color: info.color }]}>
                  {info.priceLabel}
                </Text>
              </View>
            </View>
          );
        })}
      </View>

      {/* Pricing */}
      <Text style={styles.sectionTitle}>Pricing</Text>
      <View style={styles.pricingCard}>
        <View style={styles.pricingRow}>
          <MaterialCommunityIcons name="currency-inr" size={16} color="#1E3A5F" />
          <Text style={styles.pricingLabel}>Per Unit (kWh)</Text>
          <Text style={styles.pricingValue}>₹{station.pricePerUnit}</Text>
        </View>
        <View style={styles.pricingDivider} />
        <View style={styles.pricingRow}>
          <MaterialCommunityIcons name="clock-outline" size={16} color="#1E3A5F" />
          <Text style={styles.pricingLabel}>Parking Charges</Text>
          <Text style={styles.pricingValue}>Free</Text>
        </View>
        <View style={styles.pricingDivider} />
        <View style={styles.pricingRow}>
          <MaterialCommunityIcons name="tag-outline" size={16} color="#1E3A5F" />
          <Text style={styles.pricingLabel}>Session Fee</Text>
          <Text style={styles.pricingValue}>₹0</Text>
        </View>
      </View>

      {/* Slot Grid */}
      <Text style={styles.sectionTitle}>Select a Slot</Text>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#22c55e" }]} />
          <Text style={styles.legendText}>Available</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#e2e8f0" }]} />
          <Text style={styles.legendText}>In Use</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#d95133" }]} />
          <Text style={styles.legendText}>Selected</Text>
        </View>
      </View>

      <View style={styles.slotGrid}>
        {slots.map((slot) => {
          const isSelected = selectedSlot === slot.id;
          const bgColor = isSelected
            ? "#d95133"
            : slot.isAvailable
            ? "#e5fcf0"
            : "#f1f5f9";
          const borderColor = isSelected
            ? "#d95133"
            : slot.isAvailable
            ? "#9bebcc"
            : "#e2e8f0";
          const textColor = isSelected
            ? "white"
            : slot.isAvailable
            ? "#166534"
            : "#94a3b8";

          return (
            <TouchableOpacity
              key={slot.id}
              style={[styles.slotCard, { backgroundColor: bgColor, borderColor }]}
              onPress={() => {
                if (!slot.isAvailable) return;
                setSelectedSlot(isSelected ? null : slot.id);
              }}
              activeOpacity={slot.isAvailable ? 0.7 : 1}
            >
              <MaterialCommunityIcons
                name={
                  isSelected
                    ? "check-circle"
                    : slot.isAvailable
                    ? "ev-plug-type2"
                    : "ev-plug-type2"
                }
                size={20}
                color={textColor}
              />
              <Text style={[styles.slotLabel, { color: textColor }]}>
                {slot.label}
              </Text>
              <Text style={[styles.slotType, { color: textColor, opacity: isSelected ? 0.85 : 0.7 }]}>
                {slot.type}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Book Button */}
      {selectedSlot !== null && (
        <TouchableOpacity style={styles.bookBtn} activeOpacity={0.85}>
          <MaterialCommunityIcons name="flash" size={18} color="white" />
          <Text style={styles.bookBtnText}>
            Book {slots.find((s) => s.id === selectedSlot)?.label}
          </Text>
        </TouchableOpacity>
      )}

      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 5, paddingVertical: 10, gap: 4 },

  // Overview
  overviewCard: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    gap: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
    marginBottom: 4,
  },
  overviewRow: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  overviewItem: { alignItems: "center", gap: 2 },
  overviewNum: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E3A5F",
  },
  overviewLabel: { fontSize: 11, color: "#888", fontWeight: "600" },
  overviewDivider: {
    width: 1,
    backgroundColor: "#e2e8f0",
    marginVertical: 4,
  },
  progressBg: {
    height: 7,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: { height: "100%", borderRadius: 4 },
  progressLabel: { fontSize: 11, color: "#888", textAlign: "right" },

  // Section title
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#1a1a1a",
    marginTop: 16,
    marginBottom: 10,
  },

  // Charger types
  chargerTypesRow: { flexDirection: "row", gap: 12 },
  chargerTypeCard: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
    gap: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  chargerIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  chargerTypeName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1a1a1a",
    textAlign: "center",
  },
  chargerTypePower: { fontSize: 12, color: "#888" },
  chargerTypePill: {
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  chargerTypePillText: { fontSize: 11, fontWeight: "700" },

  // Pricing
  pricingCard: {
    backgroundColor: "white",
    borderRadius: 14,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  pricingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
  },
  pricingLabel: { flex: 1, fontSize: 13, color: "#555", fontWeight: "500" },
  pricingValue: { fontSize: 14, fontWeight: "700", color: "#1E3A5F" },
  pricingDivider: { height: 1, backgroundColor: "#f1f5f9" },

  // Legend
  legend: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 10,
  },
  legendItem: { flexDirection: "row", alignItems: "center", gap: 5 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 12, color: "#555" },

  // Slot grid
  slotGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  slotCard: {
    width: "30%",
    borderRadius: 12,
    borderWidth: 1.5,
    padding: 12,
    alignItems: "center",
    gap: 5,
  },
  slotLabel: { fontSize: 13, fontWeight: "700" },
  slotType: { fontSize: 10, fontWeight: "600" },

  // Book button
  bookBtn: {
    marginTop: 20,
    backgroundColor: "#d95133",
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    shadowColor: "#d95133",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
  },
  bookBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },
});