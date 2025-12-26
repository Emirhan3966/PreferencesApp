import React, { useContext } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { PreferencesContext } from '../context/PreferencesContext';

export default function SettingsScreen() {
  const { isDarkMode, toggleTheme } = useContext(PreferencesContext);

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#333' : '#fff' }]}>
      <Text style={[styles.text, { color: isDarkMode ? '#fff' : '#000' }]}>
        Karanlık Mod
      </Text>
      
      <Switch 
        value={isDarkMode} 
        onValueChange={toggleTheme}
        trackColor={{ false: "#767577", true: "#81b0ff" }}
        thumbColor={isDarkMode ? "#f5dd4b" : "#f4f3f4"}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', flexDirection: 'row' },
  text: { fontSize: 22, marginRight: 15 },
});