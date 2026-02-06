import { COLORS } from "@/src/constants/colors";
import { auth } from "@/src/services/firebase";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { useEffect, useRef } from "react";
import { Animated, Easing, Image, StyleSheet, Text, View } from "react-native";

export default function Splash() {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.92)).current;
  const bar = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        tension: 60,
        useNativeDriver: true,
      }),
    ]).start();

    Animated.timing(bar, {
      toValue: 1,
      duration: 900,
      easing: Easing.inOut(Easing.quad),
      useNativeDriver: false,
    }).start();

    const go = async () => {
      try {
        if (auth.currentUser) {
          await signOut(auth);
        }
      } catch {}

      setTimeout(() => {
        router.replace("/(auth)/login");
      }, 200);
    };

    go();
  }, [opacity, scale, bar]);

  const barWidth = bar.interpolate({
    inputRange: [0, 1],
    outputRange: ["20%", "88%"],
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity, transform: [{ scale }] }]}>
        <Image
          source={require("../assets/images/MonexiaLogo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Monexia</Text>
        <Text style={styles.subtitle}>Personal Finance for Students</Text>

        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: barWidth }]} />
        </View>

        <Text style={styles.hint}>Preparing your workspace...</Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    alignItems: "center",
    width: "100%",
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 6,
    color: COLORS.muted,
    fontWeight: "700",
    textAlign: "center",
  },
  progressTrack: {
    marginTop: 18,
    height: 10,
    width: "72%",
    backgroundColor: "#DCFCE7",
    borderRadius: 999,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#BBF7D0",
  },
  progressFill: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 999,
  },
  hint: {
    marginTop: 10,
    fontWeight: "700",
    color: COLORS.muted,
    fontSize: 12,
  },
});
