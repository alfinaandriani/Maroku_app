import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { Fonts } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";

const qrCells = [
  "111111100100001111111",
  "100000101001001000001",
  "101110101110101011101",
  "101110100111001011101",
  "101110101011101011101",
  "100000100010101000001",
  "111111101010101111111",
  "000000001111100000000",
  "101101111000011011101",
  "001101001111001001001",
  "111000111010111000111",
  "010101001111010101010",
  "111010111000111010111",
  "001001000110001001001",
  "101111101001111101101",
  "000000001110000000000",
  "111111101001111111111",
  "100000100110100000001",
  "101110101101101011101",
  "101110100010101011101",
  "101110101111101011101",
  "100000101000101000001",
  "111111101101101111111",
];

export default function PembayaranScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams();
  const productId = String(params.id || "");
  const productName = String(params.name || "");
  const productImage = params.image as any;

  const priceNumber = Number(params.price ?? 0);
  const shippingCost = Number(params.shipping ?? 0);
  const deliveryType = String(params.delivery ?? "pickup");

  const totalPrice =
    deliveryType === "delivery" ? priceNumber + shippingCost : priceNumber;

  const formatPrice = (price: number) => `Rp${price.toLocaleString("id-ID")}`;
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
        <Text style={styles.headerTitle}>Pembayaran QRIS</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.content}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalAmount}>{formatPrice(totalPrice)}</Text>
        </View>
        <Text style={styles.timerText}>
          Selesaikan pembayaran dalam{" "}
          <Text style={styles.timerAccent}>14 menit : 59 detik</Text>
        </Text>

        <View style={styles.qrContainer}>
          <Image
            source={require("@/assets/images/barcode.png")}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
          />
        </View>

        <Text style={styles.hintText}>Unduh atau screenshot gambar QRIS</Text>

        <TouchableOpacity activeOpacity={0.88} style={styles.downloadButton}>
          <Text style={styles.downloadButtonText}>Unduh Gambar QRIS</Text>
        </TouchableOpacity>
      </View>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 12) }]}
      >
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.primaryFooterButton}
          onPress={() =>
            router.push({
              pathname: "/order/detail",
              params: {
                id: productId, // WAJIB
              },
            })
          }
        >
          <Text style={styles.primaryFooterButtonText}>
            Konfirmasi Pembayaran
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FEFEFE",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingTop: 15,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#dcdcdc",
    backgroundColor: "#FEFEFE",
    marginBottom: 20,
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
    color: "#2f2f2f",
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  headerSpacer: {
    width: 24,
    height: 24,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: 12,
    paddingHorizontal: 12,
    gap: 20,
  },
  totalLabel: {
    color: "#2d2d2d",
    fontSize: 16,
    fontFamily: Fonts.bold,
    gap: 5,
  },
  totalAmount: {
    color: "#0b4a87",
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  totalContainer: {
    alignItems: "center",
    gap: 5,
  },
  timerText: {
    color: "#4b4b4b",
    fontSize: 11,
    fontFamily: Fonts.regular,
  },
  timerAccent: {
    color: "#0b4a87",
    fontFamily: Fonts.semibold,
  },
  qrContainer: {
    width: 230,
    height: 230,
    backgroundColor: "#ffffff",
  },
  qrRow: {
    flexDirection: "row",
  },
  qrCell: {
    width: 8.7,
    height: 8.7,
  },
  qrCellDark: {
    backgroundColor: "#111111",
  },
  qrCellLight: {
    backgroundColor: "#ffffff",
  },
  hintText: {
    color: "#2d2d2d",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  downloadButton: {
    marginTop: 12,
    borderRadius: 7,
    backgroundColor: "#0b4a87",
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  downloadButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontFamily: Fonts.semibold,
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
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: -4 },
    elevation: 5,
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
