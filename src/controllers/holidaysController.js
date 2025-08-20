const { getPublicHolidays } = require("../adapters/holidaysApi");
const { groupHolidays, formatHolidays, getNextHoliday } = require("../domain/holidaysService");

const getHolidaysHandler = async (req, reply) => {
    const { year, country } = req.params;
    try {
        const holidays = await getPublicHolidays(year, country);
        const formatted = formatHolidays(holidays);
        const grouped = Object.values(groupHolidays(formatted));
        reply.send(grouped);
    } catch (err) {
        reply.code(500).send({ error: err.message });
    }
};

const getNextHolidayHandler = async (req, reply) => {
    const { year, country } = req.params;
    try {
        const holidays = await getPublicHolidays(year, country);
        const formatted = formatHolidays(holidays);
        const nextHoliday = getNextHoliday(formatted);
        reply.send(nextHoliday || { message: "Nenhum feriado futuro encontrado." });
    } catch (err) {
        reply.code(500).send({ error: err.message });
    }
};

const getMultipleCountriesHandler = async (req, reply) => {
    const { year } = req.params;
    const { countries } = req.query;

    if (!countries) {
        return reply.code(400).send({ error: "Informe os países na query string (?countries=BR,US)" });
    }

    const countryList = countries.split(",");
    try {
        const results = await Promise.all(
            countryList.map(async (country) => {
                const holidays = await getPublicHolidays(year, country.trim());
                return { country, holidays: formatHolidays(holidays) };
            })
        );

        reply.send(results);
    } catch (err) {
        reply.code(500).send({ error: err.message });
    }
};


module.exports = { getHolidaysHandler, getNextHolidayHandler, getMultipleCountriesHandler };
