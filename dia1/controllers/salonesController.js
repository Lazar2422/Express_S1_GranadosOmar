const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/salones.json");

const readData = () => JSON.parse(fs.readFileSync(filePath));
const saveData = (data) => fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

exports.getAll = (req, res) => res.json(readData());

exports.getById = (req, res) => {
  const data = readData();
  const item = data.salones.find((u) => u.ID === req.params.id);
  if (!item) return res.status(404).json({ message: "No encontrado" });
  res.json(item);
};

exports.create = (req, res) => {
  const data = readData();
  data.salones.push(req.body);
  saveData(data);
  res.status(201).json(req.body);
};

exports.update = (req, res) => {
  const data = readData();
  const index = data.salones.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  data.salones[index] = { ...data.salones[index], ...req.body };
  saveData(data);
  res.json(data.salones[index]);
};

exports.remove = (req, res) => {
  const data = readData();
  const index = data.salones.findIndex((u) => u.ID === req.params.id);
  if (index === -1) return res.status(404).json({ message: "No encontrado" });
  const eliminado = data.salones.splice(index, 1);
  saveData(data);
  res.json(eliminado);
};
