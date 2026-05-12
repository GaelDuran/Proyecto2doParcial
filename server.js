const express = require('express');
const app = express();
const PORT = 3000;

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');

app.use(express.json());
app.use(express.static(__dirname));

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

let points = [];
let routes = [];
let zones = [];

let pointId = 1;
let routeId = 1;
let zoneId = 1;

/* ================= PUNTOS ================= */

/**
 * @swagger
 * /api/points:
 *   get:
 *     summary: Obtener todos los puntos
 */
app.get('/api/points', (req, res) => res.json(points));

/**
 * @swagger
 * /api/points:
 *   post:
 *     summary: Crear punto
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               lat:
 *                 type: number
 *               lng:
 *                 type: number
 */
app.post('/api/points', (req, res) => {
  const point = { id: pointId++, ...req.body };
  points.push(point);
  res.json(point);
});

/**
 * @swagger
 * /api/points/{id}:
 *   patch:
 *     summary: Actualizar punto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 */
app.patch('/api/points/:id', (req, res) => {
  const p = points.find(x => x.id == req.params.id);
  if (!p) return res.sendStatus(404);
  Object.assign(p, req.body);
  res.json(p);
});

/**
 * @swagger
 * /api/points/{id}:
 *   delete:
 *     summary: Eliminar punto
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 */
app.delete('/api/points/:id', (req, res) => {
  points = points.filter(x => x.id != req.params.id);
  res.sendStatus(204);
});

/* ================= RUTAS ================= */

/**
 * @swagger
 * /api/routes:
 *   get:
 *     summary: Obtener rutas
 */
app.get('/api/routes', (req, res) => res.json(routes));

/**
 * @swagger
 * /api/routes:
 *   post:
 *     summary: Crear ruta
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               coordinates:
 *                 type: array
 *                 items:
 *                   type: array
 *                   items:
 *                     type: number
 */
app.post('/api/routes', (req, res) => {
  const route = { id: routeId++, ...req.body };
  routes.push(route);
  res.json(route);
});

/**
 * @swagger
 * /api/routes/{id}:
 *   patch:
 *     summary: Actualizar ruta
 */
app.patch('/api/routes/:id', (req, res) => {
  const r = routes.find(x => x.id == req.params.id);
  if (!r) return res.sendStatus(404);
  Object.assign(r, req.body);
  res.json(r);
});

/**
 * @swagger
 * /api/routes/{id}:
 *   delete:
 *     summary: Eliminar ruta
 */
app.delete('/api/routes/:id', (req, res) => {
  routes = routes.filter(x => x.id != req.params.id);
  res.sendStatus(204);
});

/* ================= ZONAS ================= */

/**
 * @swagger
 * /api/zones:
 *   get:
 *     summary: Obtener zonas
 */
app.get('/api/zones', (req, res) => res.json(zones));

/**
 * @swagger
 * /api/zones:
 *   post:
 *     summary: Crear zona
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               coordinates:
 *                 type: array
 *                 items:
 *                   type: array
 *                   items:
 *                     type: number
 */
app.post('/api/zones', (req, res) => {
  const zone = { id: zoneId++, ...req.body };
  zones.push(zone);
  res.json(zone);
});

/**
 * @swagger
 * /api/zones/{id}:
 *   patch:
 *     summary: Actualizar zona
 */
app.patch('/api/zones/:id', (req, res) => {
  const z = zones.find(x => x.id == req.params.id);
  if (!z) return res.sendStatus(404);
  Object.assign(z, req.body);
  res.json(z);
});

/**
 * @swagger
 * /api/zones/{id}:
 *   delete:
 *     summary: Eliminar zona
 */
app.delete('/api/zones/:id', (req, res) => {
  zones = zones.filter(x => x.id != req.params.id);
  res.sendStatus(204);
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
  console.log(`Swagger en http://localhost:${PORT}/docs`);
});