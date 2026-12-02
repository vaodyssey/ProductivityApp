import { SCREEN_HEIGHT, SCREEN_WIDTH } from "@/constants/dimensions";
import { isListAvailable } from "@/utils/array";
import React, { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import Pagination from "./Pagination";
import { HorizontalSwiperProps } from "./types";

export default function HorizontalSwiper({
  pages,
  style,
  usePagination = false,
  paginationLabels = [],
}: HorizontalSwiperProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  useEffect(() => {
    scrollRef.current?.scrollTo({
      x: currentIndex * SCREEN_HEIGHT * 0.8,
      animated: true,
    });
  }, [currentIndex]);

  const updateIndex = (x: number) => {
    const index = Math.round(x / (SCREEN_WIDTH * 0.8));
    setCurrentIndex((prev) => (prev === index ? prev : index));
  };
  return (
    <View>
      <ScrollView
        horizontal
        ref={scrollRef}
        nestedScrollEnabled={true}
        style={style ?? styles.defaultContainerStyle}
        contentContainerStyle={styles.contentContainer}
        showsHorizontalScrollIndicator={false}
        snapToInterval={SCREEN_WIDTH * 0.8} // 👈 Tells ScrollView where to stop
        snapToAlignment="center"
        decelerationRate="fast"
        onMomentumScrollEnd={(event) =>
          updateIndex(event.nativeEvent.contentOffset.x)
        }
      >
        {pages.map((page) => (
          <View key={page.key} style={{ width: SCREEN_WIDTH * 0.8 }}>
            {page.component}
          </View>
        ))}
      </ScrollView>
      {usePagination && isListAvailable(paginationLabels) && (
        <Pagination
          currentIndex={currentIndex}
          labels={paginationLabels}
          onPrev={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
          onNext={() =>
            setCurrentIndex((prev) => Math.min(prev + 1, pages.length - 1))
          }
        />
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  defaultContainerStyle: {
    flex: 1,
    width: SCREEN_WIDTH * 0.8,
  },
  contentContainer: {
    alignItems: "center",
  },
});
