const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API Sistema GeoReferenciado",
      version: "1.0.0",
      description: "API REST para gestión de puntos, rutas y zonas"
    }
  },
  apis: ["./server.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;