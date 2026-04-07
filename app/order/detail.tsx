import { Image } from "expo-image";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { findCatalogProductById } from "@/constants/catalog-data";

import { FigmaIcon, type FigmaIconName } from "@/components/ui/figma-icon";
import { Fonts } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";

const statusSteps = [
  { key: "payment", label: "Pembayaran", icon: "stepPayment" as FigmaIconName },
  { key: "process", label: "Diproses", icon: "stepProcess" as FigmaIconName },
  { key: "delivery", label: "Dikirim", icon: "stepDelivery" as FigmaIconName },
  { key: "done", label: "Selesai", icon: "stepDone" as FigmaIconName },
];

export default function DetailPesananScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const [deliveryType, setDeliveryType] = useState<"pickup" | "delivery">(
    "delivery",
  );
  const productId = useMemo(() => {
    if (Array.isArray(params.id)) {
      return params.id[0];
    }
    return params.id;
  }, [params.id]);

  const product = productId ? findCatalogProductById(productId) : undefined;

  if (!product) return null;

  const priceNumber = product.price;

  // Calculate shipping cost
  const shippingCost = deliveryType === "delivery" ? 15000 : 0;

  // Calculate total
  const totalPrice = priceNumber + shippingCost;

  const formatPrice = (price: number) => {
    return `Rp${price.toLocaleString("id-ID")}`;
  };

  return (
    <SafeAreaView edges={["top", "bottom"]} style={styles.safeArea}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.86}
        >
          <Ionicons name="chevron-back" size={16} color="#2f2f2f" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detail Pesanan</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.stepperRow}>
        {statusSteps.map((step, index) => (
          <View key={step.key} style={styles.stepItem}>
            <View style={styles.stepIconCircle}>
              <FigmaIcon name={step.icon} size={28} />
            </View>
            <Text style={styles.stepLabel}>{step.label}</Text>
            {index < statusSteps.length - 1 ? (
              <View style={styles.stepConnector} />
            ) : null}
          </View>
        ))}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: insets.bottom + 116 },
        ]}
      >
        <View style={[styles.sectionCard, styles.doneCard]}>
          <View style={styles.doneBadge}>
            <FigmaIcon name="stepDone" size={24} />
          </View>
          <Text style={styles.doneTitle}>Pesanan Anda Selesai</Text>
          <Text style={styles.mutedText}>16 Februari 2026 12:15</Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Dikirim ke</Text>
          <Text style={styles.boldText}>Rumah</Text>
          <Text style={styles.mutedText}>Feen - 081234567890</Text>
          <Text style={styles.mutedText}>
            Jl. Gatot Subroto No.7, Randusari, Kec. Gadingrejo, Kota Pasuruan,
            Jawa Timur.
          </Text>
          <View style={styles.noteBox}>
            <Text style={styles.noteLabel}>Catatan</Text>
            <View style={styles.noteRow}>
              <FigmaIcon name="note" size={12} />
              <Text style={styles.mutedText}>-</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Waktu Pengiriman</Text>
          <View style={styles.inputRow}>
            <View style={styles.inputLeft}>
              <FigmaIcon name="calendar" size={14} />
              <Text style={styles.inputText}>16 Februari 2026 | 12:00</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Pesanan</Text>
          <View style={styles.orderItemRow}>
            <Image
              source={product.image}
              contentFit="cover"
              style={styles.orderImage}
            />
            <View style={styles.orderContent}>
              <Text style={styles.orderName}>{product.name}</Text>
              <Text style={styles.mutedText}>Catatan Tambahan: -</Text>
              <Text style={styles.mutedText}>1x</Text>
            </View>
          </View>
        </View>
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Metode Pembayaran</Text>
          <TouchableOpacity activeOpacity={0.9} style={styles.inputRow}>
            <View style={styles.inputLeft}>
              <Image
                source={require("@/assets/icon/qris.png")}
                style={styles.paymentIcon}
              />
              <Text style={styles.inputText}>QRIS</Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color="#2f2f2f" />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Rincian Pembayaran</Text>

          <View style={styles.rincianRow}>
            <Text style={styles.rincianLabel}>Harga</Text>
            <Text style={styles.rincianValue}>{formatPrice(priceNumber)}</Text>
          </View>

          {deliveryType === "delivery" && (
            <View style={styles.rincianRow}>
              <Text style={styles.rincianLabel}>Ongkos kirim</Text>
              <Text style={styles.rincianValue}>
                {formatPrice(shippingCost)}
              </Text>
            </View>
          )}

          <View style={styles.rincianDivider} />

          <View style={styles.rincianRow}>
            <Text style={styles.rincianTotal}>Total Pembayaran</Text>
            <Text style={styles.rincianTotalValue}>
              {formatPrice(totalPrice)}
            </Text>
          </View>

          <View style={styles.rincianDivider} />
        </View>
      </ScrollView>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.primaryFooterButton}
          onPress={() => router.push("/")}
        >
          <Text style={styles.primaryFooterButtonText}>Pesan Lagi</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#EFEFEF",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: 8,
    paddingBottom: 3,
    backgroundColor: "#FEFEFE",
  },
  backButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#555555",
    alignItems: "center",
    justifyContent: "center",
  },
  backButtonText: {
    color: "#2f2f2f",
    fontSize: 15,
    fontFamily: Fonts.semibold,
    marginLeft: -1,
    marginTop: -1,
  },
  headerTitle: {
    color: "#2e2e2e",
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  headerSpacer: {
    width: 24,
    height: 50,
  },
  stepperRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: 5,
    paddingBottom: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#dcdcdc",
    backgroundColor: "#FEFEFE",
  },
  stepItem: {
    alignItems: "center",
    position: "relative",
    flex: 1,
  },
  stepIconCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  stepLabel: {
    marginTop: 4,
    color: "#0b4a87",
    fontSize: 10,
    fontFamily: Fonts.medium,
  },
  stepConnector: {
    position: "absolute",
    top: 14,
    right: -16,
    width: 32,
    height: 2,
    backgroundColor: "#0b4a87",
  },
  contentContainer: {
    paddingHorizontal: 12,
    paddingTop: 10,
  },
  sectionCard: {
    borderRadius: 11,
    backgroundColor: "#fefefe",
    padding: 20,
    marginBottom: 20,
  },
  doneCard: {
    alignItems: "center",
    paddingVertical: 16,
  },
  doneBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  doneTitle: {
    color: "#0b4a87",
    fontSize: 13,
    fontFamily: Fonts.bold,
    marginBottom: 2,
  },
  sectionTitle: {
    color: "#2d2d2d",
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginBottom: 10,
  },
  boldText: {
    color: "#363636",
    fontSize: 12,
    fontFamily: Fonts.semibold,
    marginBottom: 2,
  },
  mutedText: {
    color: "#7a7a7a",
    fontSize: 11,
    lineHeight: 14,
    fontFamily: Fonts.regular,
  },
  noteBox: {
    marginTop: 8,
    borderRadius: 10,
    backgroundColor: "#EFEFEF",
    padding: 10,
  },
  noteLabel: {
    color: "#868686",
    fontSize: 11,
    marginBottom: 4,
    fontFamily: Fonts.regular,
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  inputRow: {
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 10,
    backgroundColor: "#fefefe",
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  inputLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  inputText: {
    color: "#2f2f2f",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  paymentIcon: {
    width: 24,
    height: 8,
  },
  rincianRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 5,
  },
  rincianLabel: {
    color: "#6a6a6a",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  rincianValue: {
    color: "#2f2f2f",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  rincianTotal: {
    color: "#2d2d2d",
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  rincianTotalValue: {
    color: "#2d2d2d",
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  rincianDivider: {
    height: 1,
    backgroundColor: "#DCDCDC",
    marginVertical: 6,
  },
  orderItemRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  orderImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: "#d9d9d9",
  },
  orderContent: {
    marginLeft: 10,
    flex: 1,
  },
  orderName: {
    color: "#2f2f2f",
    fontSize: 13,
    fontFamily: Fonts.semibold,
    marginBottom: 2,
  },
  footer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 20,
    paddingTop: 20,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    backgroundColor: "#FEFEFE",
  },
  primaryFooterButton: {
    borderRadius: 15,
    paddingVertical: 20,
    backgroundColor: "#0b4a87",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryFooterButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
});
