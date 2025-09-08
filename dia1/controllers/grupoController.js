const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/grupo.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const saveData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => res.json(readData());

exports.getById = (req, res) => {
  const data = readData();
  const item = data.grupo.find((u) => u.ID === req.params.id);
  if (!item) return res.status(404).json({ message: "No encontrado" });
  res.json(item);
};

exports.create = (req, res) => {
  const data = readData();
  data.grupo.push(req.body);
  saveData(data);
  res.status(201).json(req.body);
};

exports.update = (req, res) => {
  const data = readData();
  const index = data.grupo.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  data.grupo[index] = { ...data.grupo[index], ...req.body };
  saveData(data);
  res.json(data.grupo[index]);
};

exports.remove = (req, res) => {
  const data = readData();
  const index = data.grupo.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  const eliminado = data.grupo.splice(index, 1);
  saveData(data);
  res.json(eliminado);
};
