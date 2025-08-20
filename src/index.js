const fastify = require("fastify")({ logger: true });
const cors = require("@fastify/cors");
const { 
  getHolidaysHandler, 
  getNextHolidayHandler, 
  getMultipleCountriesHandler 
} = require("./controllers/holidaysController");

// habilita CORS
fastify.register(cors, {
  origin: "*", // em produção troque para "http://localhost:3000"
});

fastify.get("/feriados/:year/:country", getHolidaysHandler);
fastify.get("/feriados/next/:year/:country", getNextHolidayHandler);
fastify.get("/feriados/multi/:year", getMultipleCountriesHandler);

const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
    console.log("🚀 Server running on http://localhost:3001");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
