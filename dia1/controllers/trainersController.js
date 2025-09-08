const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/trainers.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const saveData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => res.json(readData());

exports.getById = (req, res) => {
  const data = readData();
  const item = data.trainers.find((u) => u.ID === req.params.id);
  if (!item) return res.status(404).json({ message: "No encontrado" });
  res.json(item);
};

exports.create = (req, res) => {
  const data = readData();
  data.trainers.push(req.body);
  saveData(data);
  res.status(201).json(req.body);
};

exports.update = (req, res) => {
  const data = readData();
  const index = data.trainers.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  data.trainers[index] = { ...data.trainers[index], ...req.body };
  saveData(data);
  res.json(data.trainers[index]);
};

exports.remove = (req, res) => {
  const data = readData();
  const index = data.trainers.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  const eliminado = data.trainers.splice(index, 1);
  saveData(data);
  res.json(eliminado);
};
