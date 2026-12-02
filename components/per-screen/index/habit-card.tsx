import { LinearGradientBackground } from "@/components/linear-gradient-bg";
import Button from "@/components/ui/button";
import {
  COLOR_BLACK_1,
  COLOR_WHITE,
  LINEAR_GRADIENT_1,
} from "@/constants/colors";
import {
  HABIT_CARD_HEIGHT,
  HABIT_CARD_WIDTH,
} from "@/constants/per-screen/index/constants";
import FONT_STYLES from "@/constants/text";
import { CompletionLogWithImage } from "@/models/completion-log";
import Ionicons from "@expo/vector-icons/Ionicons";
import { SCREEN_WIDTH } from "@gorhom/bottom-sheet";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  TextStyle,
  View,
} from "react-native";
import Animated, {
  interpolate,
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

interface HabitCardProps {
  completionLog: CompletionLogWithImage;
  onCompletion: (completionLogId: string) => void;
}

interface HabitCardSideProps extends HabitCardProps {
  progress: SharedValue<number>;
  onPress: () => void;
}

const BackgroundOverlay = ({
  completionLog,
  onCompletion,
  onPress,
}: Omit<HabitCardSideProps, "progress">) => {
  const completionRate = completionLog.completionRate;
  const habitSubInfo: TextStyle = {
    color: completionRate < 0.7 ? COLOR_WHITE : COLOR_BLACK_1, //TODO: Enhance image background color detection here
  };
  return (
    <View
      style={[
        styles.backgroundOverlay,
        { backgroundColor: `rgba(0, 0, 0, ${1 - completionRate})` },
      ]}
    >
      <Pressable
        onPress={onPress}
        android_ripple={null}
        style={{ height: HABIT_CARD_HEIGHT * 0.7 }}
      >
        {completionLog.completed ? (
          <View style={styles.completeCheckMark}>
            <Ionicons
              name="checkmark-circle-outline"
              size={100}
              color="white"
            />
          </View>
        ) : (
          <View style={styles.habitInfo}>
            <Text style={[habitSubInfo, FONT_STYLES.H3_STYLE]}>
              {completionLog.goodHabitName}
            </Text>
            <Text style={[habitSubInfo, FONT_STYLES.H5_STYLE]}>
              {completionLog.dateTime}
            </Text>
          </View>
        )}
      </Pressable>
      <Button
        onPress={() => onCompletion(completionLog.id)}
        iconProps={{ icon: "checkmark-circle-outline" }}
        label={"Complete"}
      />
    </View>
  );
};

const Frontside = ({
  completionLog,
  onCompletion,
  progress,
  onPress,
}: HabitCardSideProps) => {
  const frontStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(progress.value, [0, 1], [0, 180])}deg` },
    ],
  }));

  return (
    <Animated.View style={[styles.frontSide, styles.cardContainer, frontStyle]}>
      <Image
        source={{
          uri: completionLog.goodImageUrl ?? "@/assets/images/mascot.png",
        }}
        style={styles.imageStyle}
      />

      <BackgroundOverlay
        completionLog={completionLog}
        onCompletion={onCompletion}
        onPress={onPress}
      />
    </Animated.View>
  );
};

const Backside = ({
  progress,
  completionLog,
  onPress,
}: Omit<HabitCardSideProps, "onCompletion">) => {
  const backStyle = useAnimatedStyle(() => ({
    transform: [
      { perspective: 1000 },
      { rotateY: `${interpolate(progress.value, [0, 1], [180, 360])}deg` },
    ],
  }));

  return (
    <Pressable onPress={onPress} android_ripple={null}>
      <Animated.View style={[styles.backSide, styles.cardContainer, backStyle]}>
        <LinearGradientBackground
          colors={LINEAR_GRADIENT_1}
          start={{ x: 0.6, y: 0.3 }}
          end={{ x: 1, y: 1 }}
          style={{
            width: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ ...FONT_STYLES.H2_STYLE, color: COLOR_WHITE }}>
            {completionLog.description}
          </Text>
        </LinearGradientBackground>
      </Animated.View>
    </Pressable>
  );
};

const HabitCard: React.FC<HabitCardProps> = ({
  completionLog,
  onCompletion,
}) => {
  const [flipped, setFlipped] = useState(false);
  const progress = useSharedValue(0); // 0 = front, 1 = back

  const onPress = () => {
    const next = flipped ? 0 : 1;
    setFlipped(!flipped);
    progress.value = withTiming(next, { duration: 500 });
  };

  return (
    <>
      <Frontside
        completionLog={completionLog}
        onCompletion={onCompletion}
        progress={progress}
        onPress={onPress}
      />
      <Backside
        completionLog={completionLog}
        progress={progress}
        onPress={onPress}
      />
    </>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    width: HABIT_CARD_WIDTH,
    height: HABIT_CARD_HEIGHT,
    borderRadius: 12,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    backfaceVisibility: "hidden",
  },
  frontSide: { position: "absolute", zIndex: 1 },
  backSide: {
    zIndex: 2,
  },
  backgroundOverlay: {
    flex: 1,
    padding: SCREEN_WIDTH * 0.05,
    justifyContent: "space-between", // Pushes name to top and button to bottom
    position: "absolute",
    width: "100%",
    height: "100%",
  },
  completeCheckMark: {
    flex: 1,
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  habitInfo: {
    flex: 1,
    flexDirection: "column",
  },
  imageStyle: {
    width: "100%",
    height: "100%",
  },
});

export default HabitCard;
