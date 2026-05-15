import React, {useState} from 'react';
import {View, TextInput, Button, StyleSheet, Alert} from 'react-native';
import {saveHabits, loadHabits} from '../storage/storage';

export default function AddHabitScreen({navigation}) {
  const [name, setName] = useState('');
  const add = async () => {
    if(!name.trim()) return Alert.alert('Ошибка', 'Введите название');
    const list = await loadHabits();
    await saveHabits([...list, {id: Date.now(), name: name.trim(), completed: false}]);
    Alert.alert('Готово', 'Добавлено!', [{text:'OK', onPress:()=>navigation.goBack()}]);
  };
  return (
    <View style={{flex:1, padding:20}}>
      <TextInput style={{borderWidth:1, padding:15, marginBottom:20, borderColor:'#ccc'}} placeholder="Название привычки" value={name} onChangeText={setName} autoFocus />
      <Button title="Сохранить" onPress={add} />
    </View>
  );
}