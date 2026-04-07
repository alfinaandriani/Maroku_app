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

import { FigmaIcon } from "@/components/ui/figma-icon";
import { Fonts } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";

export default function KonfirmasiPesananScreen() {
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
        <Text style={styles.headerTitle}>Konfirmasi Pesanan</Text>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.switchWrapper}>
        <View style={styles.deliverySwitch}>
          <TouchableOpacity
            activeOpacity={0.86}
            style={[
              styles.switchOption,
              deliveryType === "pickup" && styles.switchOptionActive,
            ]}
            onPress={() => setDeliveryType("pickup")}
          >
            <Text
              style={[
                styles.switchText,
                deliveryType === "pickup" && styles.switchTextActive,
              ]}
            >
              Ambil di Toko
            </Text>
            <Image
              source={require("@/assets/icon/pickup.png")}
              contentFit="contain"
              style={styles.pickupIcon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[
              styles.switchOption,
              deliveryType === "delivery" && styles.switchOptionActive,
            ]}
            onPress={() => setDeliveryType("delivery")}
          >
            <Text
              style={[
                styles.switchText,
                deliveryType === "delivery" && styles.switchTextActive,
              ]}
            >
              Dikirim
            </Text>
            <Image
              source={require("@/assets/icon/Motor.png")}
              contentFit="contain"
              style={styles.pickupIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.contentContainer,
          { paddingBottom: insets.bottom + 116 },
        ]}
      >
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Alamat Pengiriman</Text>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.smallActionButton}
            >
              <Text style={styles.smallActionButtonText}>Ubah Alamat</Text>
            </TouchableOpacity>
          </View>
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
          <TouchableOpacity activeOpacity={0.9} style={styles.inputRow}>
            <View style={styles.inputLeft}>
              <FigmaIcon name="calendar" size={14} />
              <Text style={styles.inputText}>16 Februari 2026 | 12:00</Text>
            </View>
            <FigmaIcon name="pencil" size={13} />
          </TouchableOpacity>
        </View>

        <View style={styles.sectionCard}>
          <View style={styles.sectionHeaderRow}>
            <Text style={styles.sectionTitle}>Pesanan</Text>
            <TouchableOpacity
              activeOpacity={0.9}
              style={styles.smallActionButton}
            >
              <Text style={styles.smallActionButtonText}>Tambah Pesanan</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.orderItemRow}>
            <Image
              source={product.image}
              contentFit="cover"
              style={styles.orderImage}
            />

            <View style={styles.orderContent}>
              <View style={styles.orderNameContainer}>
                <Text style={styles.orderName}>{product.name}</Text>
                <Text style={styles.orderNote}>Catatan Tambahan: -</Text>
              </View>
            </View>
          </View>
          <View style={styles.orderActionRow}>
            <View style={styles.iconActionGroup}>
              <TouchableOpacity
                activeOpacity={0.88}
                style={styles.iconActionButton}
              >
                <FigmaIcon name="pencil" size={16} style={styles.iconTint} />
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.88}
                style={styles.iconActionButton}
              >
                <FigmaIcon name="trash" size={16} style={styles.iconTint} />
              </TouchableOpacity>
            </View>
            <View style={styles.qtyControl}>
              <TouchableOpacity activeOpacity={0.88} style={styles.qtyButton}>
                <Text style={styles.qtyButtonText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>1</Text>
              <TouchableOpacity
                activeOpacity={0.88}
                style={[styles.qtyButton, styles.qtyButtonAdd]}
              >
                <Text style={[styles.qtyButtonText, styles.qtyButtonAddText]}>
                  +
                </Text>
              </TouchableOpacity>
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
          onPress={() =>
            router.push({
              pathname: "/order/pembayaran",
              params: {
                id: product.id, // ← WAJIB
                name: product.name,
                image: product.image,
                price: product.price.toString(),
                shipping: shippingCost.toString(),
                delivery: deliveryType,
              },
            })
          }
        >
          <Text style={styles.primaryFooterButtonText}>
            Bayar - {formatPrice(totalPrice)}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 25,
    paddingBottom: 10,
    borderBottomColor: "#dddddd",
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
    height: 24,
  },
  contentContainer: {
    paddingHorizontal: 12,
    paddingTop: 9,
  },
  switchWrapper: {
    backgroundColor: "#ffffff",
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#DCDCDC",
  },
  deliverySwitch: {
    borderWidth: 1,
    borderColor: "#DCDCDC",
    borderRadius: 10,
    padding: 5,
    flexDirection: "row",
    backgroundColor: "#fefefe",
  },
  switchOption: {
    flex: 1,
    height: 40,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 5,
    backgroundColor: "#FEFEFE",
  },
  switchOptionActive: {
    backgroundColor: "#0b4a87",
  },
  switchText: {
    color: "#2d2d2d",
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  switchTextActive: {
    color: "#ffffff",
  },
  pickupIcon: {
    width: 18.45,
    height: 15,
  },
  sectionCard: {
    borderRadius: 11,
    backgroundColor: "#fefefe",
    padding: 20,
    marginBottom: 20,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
    gap: 8,
  },
  sectionTitle: {
    color: "#2d2d2d",
    fontSize: 14,
    fontFamily: Fonts.bold,
    marginBottom: 10,
  },
  smallActionButton: {
    borderRadius: 6,
    backgroundColor: "#0b4a87",
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  smallActionButtonText: {
    color: "#fefefe",
    fontSize: 12,
    fontFamily: Fonts.semibold,
  },
  boldText: {
    color: "#363636",
    fontSize: 12,
    fontFamily: Fonts.semibold,
    marginBottom: 2,
  },
  mutedText: {
    color: "#7C7C7C",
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
    color: "#7C7C7C",
    fontSize: 11,
    marginBottom: 4,
    fontFamily: Fonts.regular,
  },
  noteRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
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
    gap: 17,
  },
  inputText: {
    color: "#2d2d2d",
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  paymentIcon: {
    width: 24,
    height: 8,
  },
  orderItemRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 15,
  },
  orderImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    backgroundColor: "#d9d9d9",
    flexShrink: 0,
  },
  orderContent: {
    flex: 1,
    gap: 10,
  },
  orderNameContainer: {
    gap: 2,
  },
  orderName: {
    color: "#2d2d2d",
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  orderNote: {
    color: "#7C7C7C",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  orderActionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    justifyContent: "flex-end",
  },
  iconActionGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  iconActionButton: {
    width: 26,
    height: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  iconTint: {
    tintColor: "#5a5a5a",
  },
  qtyControl: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  qtyButton: {
    width: 22,
    height: 22,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#b8b8b8",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyButtonAdd: {
    backgroundColor: "#0b4a87",
    borderColor: "#0b4a87",
  },
  qtyButtonText: {
    color: "#6f6f6f",
    fontSize: 15,
    lineHeight: 15,
    fontFamily: Fonts.semibold,
    marginTop: -1,
  },
  qtyButtonAddText: {
    color: "#ffffff",
  },
  qtyValue: {
    color: "#2f2f2f",
    fontSize: 13,
    minWidth: 10,
    textAlign: "center",
    fontFamily: Fonts.semibold,
  },
  chevronText: {
    color: "#3b3b3b",
    fontSize: 13,
    fontFamily: Fonts.semibold,
    marginTop: -1,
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
  rincianDivider: {
    height: 1,
    backgroundColor: "#DCDCDC",
    marginVertical: 6,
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
