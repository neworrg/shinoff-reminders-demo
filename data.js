// Спільні тестові дані для демо «Нагадування клієнтам» (усе вигадане)
window.SHINOFF_DEMO = {
  clients: [
    // ── час на сезон (останній візит ~6–8 міс. тому)
    { id: 1, name: 'Коваленко Олександр', car: 'Volkswagen Passat B8', plate: 'AB 1234 CD', phone: '+380 67 111 22 33', last: '12.04.2026', months: 8, service: 'Комплекс R17' },
    { id: 2, name: 'Мельник Ірина', car: 'Toyota Corolla', plate: 'ВІ 5678 ОР', phone: '+380 50 222 33 44', last: '05.04.2026', months: 8, service: 'Комплекс R16' },
    { id: 3, name: 'Бондар Сергій', car: 'Renault Duster', plate: 'АВ 9802 СК', phone: '+380 67 333 44 55', last: '20.04.2026', months: 8, service: 'Комплекс R16' },
    { id: 4, name: 'Савчук Андрій', car: 'Skoda Octavia', plate: 'ВС 4410 НМ', phone: '+380 63 444 55 66', last: '02.05.2026', months: 7, service: 'Комплекс R16 + балансування' },
    { id: 5, name: 'Гриценко Наталія', car: 'Hyundai Tucson', plate: 'АВ 3271 ІТ', phone: '+380 50 555 66 77', last: '18.04.2026', months: 8, service: 'Комплекс R17' },
    { id: 6, name: 'Захарченко Дмитро', car: 'BMW 3 Series', plate: 'АВ 1102 ВР', phone: '+380 67 666 77 88', last: '09.04.2026', months: 8, service: 'Комплекс R17' },

    // ── давно не були
    { id: 7, name: 'Ткачук Володимир', car: 'Ford Focus', plate: 'ВІ 6631 АР', phone: '+380 67 777 88 99', last: '14.11.2024', months: 25, service: 'Ремонт проколу' },
    { id: 8, name: 'Лисенко Оксана', car: 'Kia Sportage', plate: 'АВ 7745 ТС', phone: '+380 50 888 99 00', last: '03.09.2025', months: 15, service: 'Комплекс R17' },
    { id: 9, name: 'Шевченко Петро', car: 'Nissan Qashqai', plate: 'ВС 2019 ОК', phone: '+380 63 999 00 11', last: '22.06.2025', months: 18, service: 'Балансування 4 колеса' },
    { id: 10, name: 'Романюк Максим', car: 'Mazda 6', plate: 'АВ 5590 КР', phone: '+380 67 101 20 30', last: '11.01.2025', months: 23, service: 'Комплекс R17' },

    // ── шини на зберіганні
    { id: 11, name: 'Савченко Олег', car: 'Audi A4', plate: 'ВІ 8302 ДМ', phone: '+380 67 202 30 40', last: '14.11.2026', months: 1, service: 'Комплект R17 · стелаж Б-3', storageUntil: '31.12.2026', storageDays: 12 },
    { id: 12, name: 'Петренко Тетяна', car: 'VW Tiguan', plate: 'АВ 1195 ЕВ', phone: '+380 50 303 40 50', last: '02.11.2026', months: 1, service: 'Комплект R17 · стелаж В-1', storageUntil: '13.01.2027', storageDays: 25 },
    { id: 13, name: 'Мазур Юрій', car: 'Volvo XC60', plate: 'ВС 6604 ЛВ', phone: '+380 63 404 50 60', last: '20.11.2026', months: 1, service: 'Комплект R18 · стелаж Б-7', storageUntil: '28.01.2027', storageDays: 40 }
  ],

  defaults: {
    enabled: true,
    dailyTime: '09:00',
    limit: 10,
    seasonMonths: 6,
    oldMonths: 12,
    storageDays: 45,
    notifyKasa: true,
    notifyBot: true,
    botChat: '',
    phoneSite: '+380 68 000 00 00',
    templates: {
      season: 'Доброго дня, {name}! Це шиномонтаж ШинOFF. Наближається сезон — час перевзути {car} ({plate}) на зимові шини. Оберіть зручний час для запису — зателефонуйте або відповідайте на повідомлення. {site}',
      old: 'Доброго дня, {name}! Давно вас не бачили у шиномонтажі ШинOFF (останній візит — {last}). Якщо потрібно перевірити колеса, зробити балансування чи перевзути авто — будемо раді допомогти. {site}',
      storage: 'Доброго дня, {name}! Ваші шини зберігаються у нас: {service}. Час забрати комплект або одразу перевзути {car}. Скажіть, коли вам зручно. {site}'
    },
    botTemplate: 'ШинOFF · Нагадування: {total} клієнтів пора нагадати — {breakdown}. Відкрийте касу, щоб надіслати повідомлення.'
  }
};

(function () {
  const D = window.SHINOFF_DEMO;
  D.KEY = 'shinoff_reminders_settings';

  D.getSettings = function () {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(D.KEY) || '{}') || {}; } catch { saved = {}; }
    const s = Object.assign({}, D.defaults, saved);
    s.templates = Object.assign({}, D.defaults.templates, saved.templates || {});
    return s;
  };
  D.saveSettings = function (s) {
    try { localStorage.setItem(D.KEY, JSON.stringify(s)); } catch {}
  };
  D.resetSettings = function () {
    try { localStorage.removeItem(D.KEY); } catch {}
  };
  D.buckets = function (s) {
    const lim = Math.max(1, Math.floor(Number(s.limit) || 10));
    const out = { season: [], old: [], storage: [] };
    for (const c of D.clients) {
      if (c.months >= Number(s.oldMonths)) out.old.push(c);
      else if (c.months >= Number(s.seasonMonths)) out.season.push(c);
      if (c.storageDays != null && c.storageDays <= Number(s.storageDays)) out.storage.push(c);
    }
    for (const k of Object.keys(out)) out[k] = out[k].slice(0, lim);
    return out;
  };
  D.messageFor = function (c, kind, s) {
    const tpl = (s.templates && s.templates[kind]) || '';
    const map = {
      name: c.name, car: c.car, plate: c.plate, last: c.last,
      service: c.service, phone: c.phone, site: s.phoneSite || ''
    };
    return tpl.replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
  };
})();
