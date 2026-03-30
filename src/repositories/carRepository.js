const pool = require('../config/mysql');

// Criar
async function createCar(car) {
  const [result] = await pool.query(
    'INSERT INTO carros (modelo, marca, ano) VALUES (?, ?, ?)',
    [car.modelo, car.marca, car.ano]
  );
  return { id: result.insertId, ...car };
}

// Atualizar
async function updateCar(id, car) {
  await pool.query(
    'UPDATE carros SET modelo = ?, marca = ?, ano = ? WHERE id = ?',
    [car.modelo, car.marca, car.ano, id]
  );
  return { id, ...car };
}

// DELETE
async function deleteCar(id) {
  await pool.query('DELETE FROM carros WHERE id = ?', [id]);
  return { message: 'Carro deletado com sucesso' };
}

module.exports = {
  createCar,
  updateCar,
  deleteCar
};