const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/coordinador.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const saveData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => res.json(readData());

exports.getById = (req, res) => {
  const data = readData();
  const item = data.coordinador.find((u) => u.ID === req.params.id);
  if (!item) return res.status(404).json({ message: "No encontrado" });
  res.json(item);
};

exports.create = (req, res) => {
  const data = readData();
  data.coordinador.push(req.body);
  saveData(data);
  res.status(201).json(req.body);
};

exports.update = (req, res) => {
  const data = readData();
  const index = data.coordinador.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  data.coordinador[index] = { ...data.coordinador[index], ...req.body };
  saveData(data);
  res.json(data.coordinador[index]);
};

exports.remove = (req, res) => {
  const data = readData();
  const index = data.coordinador.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  const eliminado = data.coordinador.splice(index, 1);
  saveData(data);
  res.json(eliminado);
};
