// Используем встроенное хранилище браузера
const HABITS_KEY = 'my_habits_key';

export const saveHabits = async (habits) => {
  try {
    localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    console.log('✅ Данные сохранены');
  } catch (e) {
    console.error('Ошибка сохранения:', e);
  }
};

export const loadHabits = async () => {
  try {
    const data = localStorage.getItem(HABITS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Ошибка загрузки:', e);
    return [];
  }
};