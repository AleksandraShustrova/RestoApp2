import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedDishes, setSelectedDishes] = useState([]);
  const [customerData, setCustomerData] = useState({
    name: '',
    phone: '',
    date: '',
    guestCount: ''
  });

  // Цены за персону
  const packagePrices = {
    'Classic': 45,
    'Premium': 80
  };

  // Данные блюд по категориям
  const dishCategories = {
    'Фуршет': [
      { id: 1, name: 'Корзиночка с кремом из нежного лосося' },
      { id: 2, name: 'Классический валован с печеночным кремом' },
      { id: 3, name: 'Козий сыр с грушей' },
      { id: 4, name: 'Эстонский сморреброд с сельдью' },
      { id: 5, name: 'Валован с икорным кремом' },
      { id: 6, name: 'Шпажка с моцареллой и томатом черри' },
      { id: 7, name: 'Шпажка с креветкой и дыней' }
    ],
    'Холодные закуски': [
      { id: 8, name: 'Мясная коллекция' },
      { id: 9, name: 'Рыбная коллекция' },
      { id: 10, name: 'Сырная коллекция' },
      { id: 11, name: 'Рулет из ростбифа с корнишоном' },
      { id: 12, name: 'Микс из маринованных овощей' },
      { id: 13, name: 'Микс из оливок' },
      { id: 14, name: 'Соленые огурцы с мёдом' }
    ],
    'Салаты': [
      { id: 15, name: 'Салат с копчёной рыбой и перепелиным яйцом' },
      { id: 16, name: 'А\'ля Капрезе с ветчиной крудо' },
      { id: 17, name: 'Оливье с ростбифом' },
      { id: 18, name: 'Греческий салат с фета' },
      { id: 19, name: 'Цезарь с курицей и пармезаном' }
    ],
    'Основное блюдо': [
      { id: 20, name: 'Стейк из молодой говядины с соусом чимичурри (G, L)' },
      { id: 21, name: 'Свиное филе с черносливом и пармезаном в винном соусе (G, L)' },
      { id: 22, name: 'Утиная ножка конфи в портвейне (G, L)' },
      { id: 23, name: 'Филе кукурузной курицы в медово-апельсиновом соусе (G)' },
      { id: 24, name: 'Филе лосося с лимонно-укропным соусом (G, L)' },
      { id: 25, name: 'Филе судака с Чудского озера с соусом из креветок (G)' },
      { id: 26, name: 'Овощи-гриль с запечённым тофу и соусом понзу (G, L, V)' }
    ],
    'Гарнир': [
      { id: 27, name: 'Драники' },
      { id: 28, name: 'Вареный картофель с укропом' },
      { id: 29, name: 'Ковбой-картофель с чесноком' },
      { id: 30, name: 'Фри из батата' },
      { id: 31, name: 'Овощи на пару' },
      { id: 32, name: 'Рис с паприкой и апельсиновой цедрой' }
    ],
    'Десерт': [
      { id: 33, name: 'Popcake с глазурью (шоколад / манго) (L, V)' },
      { id: 34, name: 'Шоколадное мини-пироженое (G, L, V)' },
      { id: 35, name: 'Панна Котта с малиной (G)' },
      { id: 36, name: 'Фруктовая тарелка (G, L, V)' },
      { id: 37, name: 'Торт на заказ' }
    ]
  };

  // Лимиты по категориям для каждого пакета
  const packageLimits = {
    'Classic': {
      'Фуршет': 1,
      'Холодные закуски': 2,
      'Салаты': 1,
      'Основное блюдо': 1,
      'Гарнир': 2,
      'Десерт': 1
    },
    'Premium': {
      'Фуршет': 4,
      'Холодные закуски': 4,
      'Салаты': 2,
      'Основное блюдо': 2,
      'Гарнир': 2,
      'Десерт': 2
    }
  };

  // Расчет общей стоимости
  const calculateTotal = () => {
    const guestCount = parseInt(customerData.guestCount) || 0;
    const pricePerPerson = packagePrices[selectedPackage] || 0;
    return guestCount * pricePerPerson;
  };

  // Получить названия выбранных блюд
  const getSelectedDishNames = () => {
    const selectedNames = [];
    Object.entries(dishCategories).forEach(([category, dishes]) => {
      dishes.forEach(dish => {
        if (selectedDishes.includes(dish.id)) {
          selectedNames.push({ category, name: dish.name });
        }
      });
    });
    return selectedNames;
  };

  const handleDishToggle = (dishId, category) => {
    const currentLimit = packageLimits[selectedPackage][category];
    const dishesInCategory = selectedDishes.filter(id => 
      dishCategories[category].some(dish => dish.id === id)
    );

    if (selectedDishes.includes(dishId)) {
      setSelectedDishes(prev => prev.filter(id => id !== dishId));
    } else {
      if (dishesInCategory.length >= currentLimit) {
        alert(`Максимум ${currentLimit} блюд из категории "${category}" для пакета ${selectedPackage}`);
        return;
      }
      setSelectedDishes(prev => [...prev, dishId]);
    }
  };

  const handleInputChange = (field, value) => {
    setCustomerData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOrder = () => {
    alert('Заказ принят! Мы свяжемся с вами в ближайшее время.');
    setCurrentScreen(1);
    setSelectedPackage('');
    setSelectedDishes([]);
    setCustomerData({ name: '', phone: '', date: '', guestCount: '' });
  };

  // Экран 1 - Добро пожаловать
  if (currentScreen === 1) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Добро пожаловать</h1>
          <div className="w-32 h-32 bg-gray-200 rounded-lg mx-auto mb-6 flex items-center justify-center">
            <span className="text-gray-500">📸 Фото</span>
          </div>
          <p className="text-gray-600 mb-6">Создайте идеальное банкетное меню для вашего мероприятия</p>
          <button 
            onClick={() => setCurrentScreen(2)}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg w-full transition duration-200"
          >
            Выбрать меню
          </button>
          <div className="mt-6 text-sm text-gray-500">
            <p>Контакты: +7 (123) 456-78-90</p>
          </div>
        </div>
      </div>
    );
  }

  // Экран 2 - Выбор пакета и блюд
  if (currentScreen === 2) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Выберите пакет</h2>
            
            {!selectedPackage && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <button
                  onClick={() => setSelectedPackage('Classic')}
                  className="bg-gray-100 hover:bg-blue-100 border-2 hover:border-blue-300 rounded-lg p-6 transition duration-200 text-left"
                >
                  <h3 className="font-bold text-xl mb-3">Classic</h3>
                  <p className="text-blue-600 font-semibold mb-2 text-lg">от 45 €/персона</p>
                  <p className="text-gray-600 mb-2">Традиционное меню для уютного торжества</p>
                  <p className="text-sm text-gray-500">Сбалансированное количество блюд из всех категорий</p>
                </button>

                <button
                  onClick={() => setSelectedPackage('Premium')}
                  className="bg-gradient-to-br from-gray-100 to-yellow-50 hover:from-blue-100 hover:to-yellow-100 border-2 border-yellow-300 hover:border-blue-300 rounded-lg p-6 transition duration-200 text-left relative"
                >
                  <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                    🎁 Подарок
                  </div>
                  <h3 className="font-bold text-xl mb-3">Premium</h3>
                  <p className="text-blue-600 font-semibold mb-2 text-lg">от 80 €/персона</p>
                  <p className="text-gray-600 mb-2">Изысканные блюда для особого случая</p>
                  <p className="text-sm text-gray-500">Богатый выбор + торт в подарок</p>
                </button>
              </div>
            )}

            {selectedPackage && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-blue-600">
                    Выбран: {selectedPackage}
                  </h3>
                  <button
                    onClick={() => {
                      setSelectedPackage('');
                      setSelectedDishes([]);
                      setCustomerData(prev => ({ ...prev, guestCount: '' }));
                    }}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    Изменить
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="flex-1">
                      <label className="block text-blue-800 font-medium mb-2">Количество гостей</label>
                      <input
                        type="number"
                        value={customerData.guestCount}
                        onChange={(e) => handleInputChange('guestCount', e.target.value)}
                        className="w-full border border-blue-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Введите количество"
                        min="1"
                      />
                    </div>
                    {customerData.guestCount && (
                      <div className="text-right">
                        <p className="text-sm text-blue-600">Стоимость банкета:</p>
                        <p className="text-2xl font-bold text-blue-800">{calculateTotal()}€</p>
                        <p className="text-xs text-blue-500">для {customerData.guestCount} гостей</p>
                      </div>
                    )}
                  </div>
                </div>

                <h4 className="text-lg font-medium mb-4">Выберите блюда по категориям:</h4>
                <div className="space-y-6 mb-6">
                  {Object.entries(dishCategories).map(([category, dishes]) => {
                    const dishesInCategory = selectedDishes.filter(id => 
                      dishes.some(dish => dish.id === id)
                    );
                    const limit = packageLimits[selectedPackage][category];
                    
                    return (
                      <div key={category} className="border rounded-lg p-4">
                        <div className="flex justify-between items-center mb-3">
                          <h5 className="font-semibold text-gray-800">{category}</h5>
                          <span className="text-sm text-gray-500">
                            {dishesInCategory.length}/{limit}
                          </span>
                        </div>
                        <div className="space-y-2">
                          {dishes.map((dish) => (
                            <label key={dish.id} className="flex items-center space-x-3 cursor-pointer">
                              <input
                                type="checkbox"
                                checked={selectedDishes.includes(dish.id)}
                                onChange={() => handleDishToggle(dish.id, category)}
                                className="w-5 h-5 text-blue-500 rounded"
                              />
                              <span className="text-gray-700">{dish.name}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                  <p className="text-green-800 text-sm">
                    ✅ <strong>Включено в стоимость:</strong> чай, кофе, вода, морс
                  </p>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setCurrentScreen(1)}
                    className="bg-gray-300 hover:bg-gray-400 text-gray-700 py-2 px-4 rounded-lg"
                  >
                    Назад
                  </button>
                  <button
                    onClick={() => setCurrentScreen(3)}
                    disabled={selectedDishes.length === 0 || !customerData.guestCount}
                    className={`py-2 px-6 rounded-lg font-semibold ${
                      selectedDishes.length > 0 && customerData.guestCount
                        ? 'bg-blue-500 hover:bg-blue-600 text-white'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {customerData.guestCount 
                      ? `Далее (${selectedDishes.length} блюд, ${calculateTotal()}€)`
                      : `Далее (${selectedDishes.length} блюд)`
                    }
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Экран 3 - Оформление заказа
  if (currentScreen === 3) {
    const selectedDishNames = getSelectedDishNames();
    
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-lg mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Оформление заказа</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Имя</label>
                <input
                  type="text"
                  value={customerData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Введите ваше имя"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Телефон</label>
                <input
                  type="tel"
                  value={customerData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+372 ___-____"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Дата мероприятия</label>
                <input
                  type="date"
                  value={customerData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">Количество гостей</label>
                <input
                  type="number"
                  value={customerData.guestCount}
                  onChange={(e) => handleInputChange('guestCount', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                  placeholder="0"
                  min="1"
                  readOnly
                />
                <p className="text-xs text-gray-500 mt-1">Можно изменить на предыдущем экране</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="font-medium text-gray-800 mb-3">Ваш заказ:</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Пакет:</span>
                  <span className="text-sm font-medium">{selectedPackage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Количество гостей:</span>
                  <span className="text-sm font-medium">{customerData.guestCount}</span>
                </div>
                
                <div className="mt-3">
                  <p className="text-sm text-gray-600 mb-2">Выбранные блюда ({selectedDishes.length}):</p>
                  <div className="max-h-32 overflow-y-auto bg-white rounded p-2 border">
                    {selectedDishNames.map((item, index) => (
                      <div key={index} className="text-xs text-gray-700 mb-1">
                        <span className="font-medium text-blue-600">{item.category}:</span> {item.name}
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="my-3" />
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-800">Итого:</span>
                  <span className="text-lg font-bold text-blue-600">{calculateTotal()}€</span>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setCurrentScreen(2)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-semibold"
              >
                Назад
              </button>
              <button
                onClick={handleOrder}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold"
              >
                Заказать
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default App;