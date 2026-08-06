const express = require('express');
const app = express();
app.use(express.json());

let productos = [
  { id: 1, nombre: 'Laptop', precio: 2500000, categoria: 'Computadores' },
  { id: 2, nombre: 'Mouse', precio: 45000, categoria: 'Perifericos' },
  { id: 3, nombre: 'Teclado', precio: 120000, categoria: 'Perifericos' }
];

// READ ALL - GET
app.get('/productos', (req, res) => {
  res.json(productos);
});

// READ ONE - GET
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === 
parseInt(req.params.id));
  if (!producto) return res.status(404).json({ 
mensaje: 'Producto no encontrado' });
  res.json(producto);
});

// CREATE - POST
app.post('/productos', (req, res) => {
  const nuevo = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio,
    categoria: req.body.categoria
  };

  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// UPDATE - PUT
app.put('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === 
parseInt(req.params.id));
  if (!producto) return res.status(404).json({ 
mensaje: 'Producto no encontrado' });

  producto.nombre = req.body.nombre;
  producto.precio = req.body.precio;
  producto.categoria = req.body.categoria;

  res.json(producto);
});

// DELETE - DELETE
app.delete('/productos/:id', (req, res) => {
  const index = productos.findIndex(p => p.id === 
parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ 
mensaje: 'Producto no encontrado' });

  const eliminado = productos.splice(index, 1);
  res.json(eliminado[0]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Servidor Node.js corriendo en puerto ' 
+ PORT);
});