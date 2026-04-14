import { StatusBar } from "expo-status-bar";

import { AppProviders } from "./src/app-providers";
import { FeedScreen } from "./src/features/feed/FeedScreen";

export default function App() {
  return (
    <AppProviders>
      <StatusBar style="dark" />
      <FeedScreen />
    </AppProviders>
  );
}
