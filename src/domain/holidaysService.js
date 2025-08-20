const groupHolidays = (holidays) => {
  return holidays.reduce((acc, feriado) => {
    if (!acc[feriado.name]) {
      acc[feriado.name] = {
        name: feriado.name,
        localName: feriado.localName,
        countryCode: feriado.countryCode,
        fixed: feriado.fixed,
        global: feriado.global,
        tipos: feriado.types,
        dates: [],
      };
    }
    acc[feriado.name].dates.push(feriado.date);
    return acc;
  }, {});
};

const formatHolidays = (holidays) => {
  return holidays.map((holiday) => ({
    date: holiday.date,
    localName: holiday.localName,
    name: holiday.name,
    countryCode: holiday.countryCode,
    fixed: holiday.fixed,
    global: holiday.global,
    tipos: holiday.types,
    weekend: [0, 6].includes(new Date(holiday.date).getDay()),
  }));
};

const getNextHoliday = (holidays) => {
  const today = new Date();
  return holidays
    .map((h) => ({ ...h, dateObj: new Date(h.date) }))
    .filter((h) => h.dateObj >= today)
    .sort((a, b) => a.dateObj - b.dateObj)[0];
};

module.exports = { groupHolidays, formatHolidays, getNextHoliday };
