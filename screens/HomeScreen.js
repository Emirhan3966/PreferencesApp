import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { PreferencesContext } from '../context/PreferencesContext';

export default function HomeScreen({ navigation }) {
  const { isDarkMode } = useContext(PreferencesContext);

  return (
    <View style={[styles.container, { backgroundColor: isDarkMode ? '#333' : '#fff' }]}>
      <Text style={[styles.text, { color: isDarkMode ? '#fff' : '#000' }]}>
        Ana Sayfa
      </Text>
      
      {/* Senin Bilgilerin */}
      <Text style={[styles.studentInfo, { color: isDarkMode ? '#ccc' : '#555' }]}>
        Ad: Emirhan Daldal
      </Text>
      <Text style={[styles.studentInfo, { color: isDarkMode ? '#ccc' : '#555' }]}>
        Öğrenci No: 210408022
      </Text>

      <View style={styles.buttonContainer}>
        <Button 
          title="Ayarlara Git" 
          onPress={() => navigation.navigate('Settings')} 
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  text: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  studentInfo: { fontSize: 18, marginBottom: 10, fontWeight: '500'},
  buttonContainer: { marginTop: 30 }
});