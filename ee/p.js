fetch('planets.json')
  .then(response => {
    if (!response.ok) {
      throw new Error('Ошибка загрузки JSON');
    }
    return response.json();
  })
  .then(data => {
    const list = document.getElementById('planetList');
    list.innerHTML = ''; // очищаем "Загрузка данных..."
    
    // Проходим по каждой планете и добавляем в список
    data.forEach(planet => {
      const li = document.createElement('li');
      li.textContent = ${planet.name}: радиус ${planet.radius} км, расстояние ${planet.distance} млн км от Солнца;
      list.appendChild(li);
    });
  })
  .catch(error => {
    document.getElementById('planetList').textContent = 'Ошибка загрузки данных.';
    console.error(error);
  });