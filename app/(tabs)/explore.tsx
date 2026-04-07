import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { catalogCategories, catalogSections } from "@/constants/catalog-data";
import { Fonts } from "@/constants/theme";

export default function CatalogScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState(catalogCategories[0]);
  const headAnim = useRef(new Animated.Value(0)).current;
  const tabsAnim = useRef(new Animated.Value(0)).current;
  const listAnim = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);
  const categoryScrollRef = useRef<ScrollView>(null);
  const sectionPositions = useRef<{ [key: string]: number }>({}).current;
  const categoryPositions = useRef<{ [key: string]: number }>({}).current;

  const handleCategoryPress = (category: string) => {
    setActiveCategory(category);
    const position = sectionPositions[category];
    if (position !== undefined && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ y: position, animated: true });
    }
    // Scroll category menu to show active category
    const categoryPos = categoryPositions[category];
    if (categoryPos !== undefined && categoryScrollRef.current) {
      categoryScrollRef.current.scrollTo({ x: categoryPos, animated: true });
    }
  };

  useEffect(() => {
    Animated.stagger(110, [
      Animated.timing(headAnim, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(tabsAnim, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(listAnim, {
        toValue: 1,
        duration: 320,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [headAnim, listAnim, tabsAnim]);

  const reveal = (value: Animated.Value) => ({
    opacity: value,
    transform: [
      {
        translateY: value.interpolate({
          inputRange: [0, 1],
          outputRange: [16, 0],
        }),
      },
    ],
  });

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <Animated.View style={[styles.headerFixed, reveal(headAnim)]}>
        <Text style={styles.pageTitle}>Katalog</Text>
        <View style={styles.filterRow}>
          <TouchableOpacity activeOpacity={0.88} style={styles.dateChip}>
            <Image
              source={require("@/assets/icon/kalender.png")}
              contentFit="contain"
              style={styles.calendarIcon}
            />
            <Text style={styles.dateText}>16 Februari 2026 | 12:00</Text>
            <Ionicons name="chevron-down" size={16} color="#2d2d2d" />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.88} style={styles.sortButton}>
            <Image
              source={require("@/assets/icon/filter.png")}
              contentFit="contain"
              style={styles.filterIcon}
            />
          </TouchableOpacity>
        </View>
      </Animated.View>

      <Animated.View style={[styles.categoryFixed, reveal(tabsAnim)]}>
        <ScrollView
          ref={categoryScrollRef}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryContainer}
        >
          {catalogCategories.map((category, index) => {
            const active = category === activeCategory;
            return (
              <TouchableOpacity
                key={category}
                activeOpacity={0.9}
                onPress={() => handleCategoryPress(category)}
                onLayout={(event) => {
                  const { x } = event.nativeEvent.layout;
                  categoryPositions[category] = x;
                }}
                style={styles.categoryButton}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.categoryTextActive,
                  ]}
                >
                  {category}
                </Text>
                {active ? <View style={styles.categoryLine} /> : null}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </Animated.View>

      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View style={reveal(listAnim)}>
          {catalogSections.map((section) => (
            <View
              key={section.id}
              style={styles.sectionBlock}
              onLayout={(event) => {
                const { y } = event.nativeEvent.layout;
                sectionPositions[section.title] = y;
              }}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.productGroup}>
                {section.items.map((item, itemIndex) => {
                  const isLastItem = itemIndex === section.items.length - 1;
                  return (
                    <TouchableOpacity
                      key={item.id}
                      activeOpacity={0.86}
                      onPress={() =>
                        router.push({
                          pathname: "/product/[id]",
                          params: { id: item.id },
                        })
                      }
                      style={[
                        styles.productRow,
                        isLastItem && styles.productRowLast,
                      ]}
                    >
                      <Image
                        source={item.image}
                        contentFit="cover"
                        style={styles.productImage}
                      />
                      <View style={styles.productContentWrapper}>
                        <View style={styles.productInfo}>
                          <Text style={styles.productName}>{item.name}</Text>
                          <Text style={styles.productStock}>{item.stock}</Text>
                          <Text style={styles.productPrice}>
                            Rp{item.price.toLocaleString("id-ID")}
                          </Text>
                        </View>
                        <View style={styles.addButton}>
                          <Text style={styles.addButtonText}>+</Text>
                        </View>
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          ))}
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FEFEFE",
  },
  headerFixed: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FEFEFE",
    paddingHorizontal: 16,
    paddingBottom: 0,
    zIndex: 20,
    paddingTop: 16,
  },
  categoryFixed: {
    position: "absolute",
    top: 146,
    left: 0,
    right: 0,
    backgroundColor: "#FEFEFE",
    zIndex: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  contentContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 160,
  },
  pageTitle: {
    marginTop: 25,
    color: "#2d2d2d",
    fontSize: 20,
    fontFamily: Fonts.bold,
  },
  filterRow: {
    marginTop: 15,
    marginBottom: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dateChip: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DCDCDC",
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    gap: 17,
    paddingHorizontal: 20,
    height: 45,
  },
  calendarIcon: {
    width: 14,
    height: 15,
  },
  filterIcon: {
    width: 18,
    height: 18,
  },
  dateText: {
    flex: 1,
    color: "#2d2d2d",
    fontSize: 12,
    fontFamily: Fonts.medium,
  },
  sortButton: {
    width: 45,
    height: 45,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#DCDCDC",
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
  chevronText: {
    color: "#24364f",
    fontSize: 12,
    fontFamily: Fonts.semibold,
    marginTop: -1,
  },
  categoryContainer: {
    marginTop: 0,
    gap: 5,
    paddingHorizontal: 16,
  },
  categoryButton: {
    marginRight: 18,
  },
  categoryText: {
    color: "#BDBDBD",
    fontSize: 15,
    fontFamily: Fonts.bold,
    paddingBottom: 5,
  },
  categoryTextActive: {
    color: "#0b4a87",
  },
  categoryLine: {
    marginTop: 7,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#0b4a87",
  },
  sectionBlock: {
    marginTop: 16,
  },
  sectionTitle: {
    color: "#2d2d2d",
    fontSize: 18,
    fontFamily: Fonts.bold,
  },
  productGroup: {
    borderRadius: 12,
    backgroundColor: "#ffffff",

    borderColor: "#d8e3ef",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 0,
    borderBottomWidth: 1,
    borderBottomColor: "#e5ebf2",
    gap: 15,
  },
  productRowLast: {
    borderBottomWidth: 0,
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 10,
    flexShrink: 0,
  },
  productContentWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    padding: 0,
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    color: "#2a3547",
    fontSize: 16,
    fontFamily: Fonts.bold,
  },
  productStock: {
    marginTop: 2,
    color: "#8a98a8",
    fontSize: 12,
    fontFamily: Fonts.regular,
  },
  productPrice: {
    marginTop: 3,
    color: "#013A70",
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 8,
    backgroundColor: "#013A70",
    justifyContent: "center",
    alignItems: "center",
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 18,
    lineHeight: 18,
    fontFamily: Fonts.bold,
    marginTop: -1,
  },
});
