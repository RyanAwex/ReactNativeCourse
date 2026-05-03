import { Link } from "expo-router";
import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-4xl font-sans-extrabold text-primary">
        Welcome to Nativewind!
      </Text>
      <Link href={"/(tabs)/subscriptions"}>Go to subscriptions</Link>
      <Link
        href={{
          pathname: "/subscriptions",
          params: { id: "Claude" },
        }}
      ></Link>
    </SafeAreaView>
  );
}
