const carRepository = require('../repositories/carRepository');

// POST
async function createCar(req, res) {
  try {
    const { modelo, marca, ano } = req.body;

    if (!modelo || !marca || !ano) {
      return res.status(400).json({ erro: 'Dados incompletos' });
    }

    const newCar = await carRepository.createCar({ modelo, marca, ano });
    res.status(201).json(newCar);

  } catch (err) {
    res.status(500).json({ erro: 'Erro ao criar carro' });
  }
}

// PUT
async function updateCar(req, res) {
  try {
    const { id } = req.params;
    const { modelo, marca, ano } = req.body;

    const updatedCar = await carRepository.updateCar(id, { modelo, marca, ano });
    res.json(updatedCar);

  } catch (err) {
    res.status(500).json({ erro: 'Erro ao atualizar carro' });
  }
}

// DELETE
async function deleteCar(req, res) {
  try {
    const { id } = req.params;

    const result = await carRepository.deleteCar(id);
    res.json(result);

  } catch (err) {
    res.status(500).json({ erro: 'Erro ao deletar carro' });
  }
}

module.exports = {
  createCar,
  updateCar,
  deleteCar
};