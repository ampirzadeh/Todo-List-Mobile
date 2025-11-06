import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  authScreen: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 15,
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
  homeScreen: {
    flex: 1,
    alignContent: 'center',
    gap: 20,
    paddingVertical: 15,
    paddingLeft: 15,
    paddingRight: 0
  }
})
