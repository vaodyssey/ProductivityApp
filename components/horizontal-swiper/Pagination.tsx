import { COLOR_PRIMARY } from "@/constants/colors";
import { SCREEN_WIDTH } from "@/constants/dimensions";
import FONT_STYLES from "@/constants/text";
import { SCREEN_HEIGHT } from "@gorhom/bottom-sheet";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Button from "../ui/button";

interface PaginationProps {
  currentIndex: number;
  labels: { key: string; text: string }[];
  onPrev: () => void;
  onNext: () => void;
}

const Pagination: React.FC<PaginationProps> = ({
  currentIndex,
  labels,
  onPrev,
  onNext,
}) => {
  const currentLabel = labels[currentIndex]?.text || "";
  const sharedIconProps = {
    size: SCREEN_HEIGHT * 0.05,
    color: COLOR_PRIMARY,
  };
  return (
    <View style={styles.container}>
      <Button
        style={styles.button}
        onPress={onPrev}
        iconProps={{
          icon: "arrow-back-circle-outline",
          ...sharedIconProps,
        }}
      />

      <Text style={[styles.label, FONT_STYLES.H3_STYLE]}>{currentLabel}</Text>

      <Button
        style={styles.button}
        onPress={onNext}
        iconProps={{
          icon: "arrow-forward-circle-outline",
          ...sharedIconProps,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: SCREEN_WIDTH * 0.8,
    marginVertical: 16,
  },
  button: {
    width: SCREEN_WIDTH * 0.12,
    height: SCREEN_WIDTH * 0.12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "transparent",
  },
  buttonText: {
    fontSize: 20,
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  label: {
    paddingHorizontal: SCREEN_WIDTH * 0.06,
    textAlign: "center",
  },
});

export default Pagination;
