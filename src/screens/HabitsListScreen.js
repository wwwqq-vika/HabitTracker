import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, Button, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native'; // <-- Важно!
import { saveHabits, loadHabits } from '../storage/storage';

export default function HabitsListScreen({ navigation }) {
  const [habits, setHabits] = useState([]);

  // Загружаем данные каждый раз, когда экран становится активным
  useFocusEffect(
    useCallback(() => {
      loadHabits().then(setHabits);
    }, [])
  );

  const toggle = async (id) => {
    const upd = habits.map(h => h.id === id ? { ...h, completed: !h.completed } : h);
    setHabits(upd);
    await saveHabits(upd);
  };

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <FlatList
        data={habits}
        keyExtractor={i => i.id.toString()}
        renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', alignItems: 'center', padding: 10, borderBottomWidth: 1, borderColor: '#eee' }}>
            <TouchableOpacity onPress={() => toggle(item.id)} style={{ width: 30, height: 30, borderWidth: 2, borderColor: '#4CAF50', marginRight: 10, justifyContent: 'center', alignItems: 'center', backgroundColor: item.completed ? '#4CAF50' : 'transparent' }}>
              {item.completed && <Text style={{ color: '#fff' }}>✓</Text>}
            </TouchableOpacity>
            <Text style={{ flex: 1, fontSize: 16 }}>{item.name}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign: 'center', marginTop: 50, color: '#999' }}>Пусто. Добавь привычку!</Text>}
      />
      <Button title="➕ Добавить" onPress={() => navigation.navigate('Add')} />
    </View>
  );
}