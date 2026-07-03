import { Provider } from "react-redux";
import { store } from "./store/store";
import { UserPreferencesProvider } from "./context/UserPreferencesContext";
import AppRouter from "./routes/AppRouter";

export default function App() {
  return (
    <Provider store={store}>
      <UserPreferencesProvider>
        <AppRouter />
      </UserPreferencesProvider>
    </Provider>
  );
}
