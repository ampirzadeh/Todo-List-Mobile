import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 15,
    maxWidth: 1000,
  },
  logo: {
    height: 125,
    width: 125,
    borderRadius: 16,
    marginHorizontal: 'auto',
  },
  fab: {
    position: 'absolute',
    right: 0,
  },
})
