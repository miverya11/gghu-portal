// data.js

const SUPABASE_URL = "https://lcnnwkcnbxncemnqfbdu.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_I-xjFl4jZhKUEHh4pdnPNA_FZwk13XR";

const DATA = {
  news: [
    { id: 1, date: "2026-09-01", tags: ["учеба", "семестр"], title: "Начало 1 семестра 2026/2027 учебного года", text: "Поздравляем студентов и преподавателей с началом нового учебного года!" },
    { id: 2, date: "2026-09-15", tags: ["олимпиада", "программирование"], title: "Олимпиада по программированию", text: "Приглашаются студенты факультета математики и технологий программирования. Регистрация до 20.09." },
    { id: 3, date: "2026-10-01", tags: ["абитуриенты", "мероприятие"], title: "День открытых дверей", text: "Факультет приглашает абитуриентов и их родителей." },
    { id: 4, date: "2026-11-10", tags: ["дедлайн", "лабы"], title: "Дедлайн по лабораторным работам", text: "Сдать лабораторные работы за 1 семестр необходимо до 15 декабря." },
    { id: 5, date: "2026-12-01", tags: ["сессия", "экзамены"], title: "Расписание сессии", text: "Опубликовано расписание зимней сессии 2026/2027. Проверьте свои даты." },
    { id: 6, date: "2026-09-01", tags: ["контакты", "деканат"], title: "Контакты факультета", text: "Адрес: 246019, Республика Беларусь, г. Гомель, ул. Кирова, 119. Телефон: +375 (232) 51-03-13. E-mail: math@gsu.by. Сайт: https://math.gsu.by/" }
  ],

  hotlines: [
    { label: "Горячая линия Приемной комиссии", phone: "50-38-91" },
    { label: "Горячая линия для сотрудников", phone: "51-00-80" },
    { label: "Горячая линия для студентов", phone: "33-30-71" }
  ],

  administration: [
    {
      name: "Марченко Лариса Николаевна",
      post: "Декан факультета математики и технологий программирования, кандидат технических наук, доцент",
      phone: "+375 (232) 51-03-13",
      email: "lmarchenko@gsu.by"
    }
  ],

  groupsInfo: {
    "ПМ-41": {
      starosta: "Минин",
      kurator: "Якубович О.В.",
      students: [
        "Аниськов Артём Александрович", "Дегелько Вероника Андреевна", "Добродей Софья Николаевна",
        "Добшикова Карина Александровна", "Жудро Максим Денисович", "Зубцова Маргарита Денисовна",
        "Какушкина Вероника Александровна", "Кулгин Артем Викторович", "Минин",
        "Пархомцева Елизавета Константиновна", "Петренко Вадим Антонович", "Сакун Илья Валентинович",
        "Сошенко Вадим Сергеевич", "Тесля Анастасия Витальевна", "Точилкин Павел Сергеевич",
        "Файков Владислав Александрович", "Цуран Александра Васильевна"
      ]
    },
    "ИТП-21": {
      starosta: "Студентов Студент Студ.",
      kurator: "Преподавателев Пётр Петрович",
      students: ["Студентов Студент Студ.", "Алексеев Алексей Алексеевич", "Морозов Мороз Морозович", "Новиков Новик Новикович"]
    }
  },

  students: {
    "ПМ-41": [
      "Аниськов Артём Александрович", "Дегелько Вероника Андреевна", "Добродей Софья Николаевна",
      "Добшикова Карина Александровна", "Жудро Максим Денисович", "Зубцова Маргарита Денисовна",
      "Какушкина Вероника Александровна", "Кулгин Артем Викторович", "Минин",
      "Пархомцева Елизавета Константиновна", "Петренко Вадим Антонович", "Сакун Илья Валентинович",
      "Сошенко Вадим Сергеевич", "Тесля Анастасия Витальевна", "Точилкин Павел Сергеевич",
      "Файков Владислав Александрович", "Цуран Александра Васильевна"
    ],
    "ИТП-21": ["Студентов Студент Студ.", "Алексеев Алексей Алексеевич", "Морозов Мороз Морозович", "Новиков Новик Новикович"]
  },

  schedule: {
    "ПМ-41": {
      "Понедельник": [
        { time: "12:40", subject: "Методы принятия решений и экспертного выбора", room: "1-9", teacher: "Жогаль С.П." },
        { time: "14:35", subject: "Математическое моделирование", room: "4-6", teacher: "Жогаль С.П." },
        { time: "16:30", subject: "Анализ и обработка больших данных", room: "2-5.2", teacher: "Закревская В.С." },
        { time: "18:15", subject: "Машинное обучение", room: "2-1пр", teacher: "Прохоренко В.А." }
      ],
      "Вторник": [
        { time: "12:40", subject: "Моделирование и анализ финансового рынка", room: "4-3", teacher: "Якубович О.В." },
        { time: "14:35", subject: "Методы принятия решений и экспертного выбора", room: "3-3", teacher: "Жогаль С.П." },
        { time: "14:35", subject: "Математическое моделирование", room: "3-3", teacher: "Жогаль С.П." },
        { time: "16:30", subject: "Искусственный интеллект", room: "3-6", teacher: "Марченко Л.Н." }
      ],
      "Среда": [
        { time: "10:45", subject: "Системный анализ и исследование операций", room: "2-5.1", teacher: "Жогаль С.И." },
        { time: "12:40", subject: "Математическое моделирование в естествознании", room: "3-3", teacher: "Жогаль С.П." },
        { time: "14:35", subject: "Безопасность информационных систем", room: "1-1", teacher: "Аниськов В.В." },
        { time: "16:30", subject: "Криптографические методы", room: "4-13", teacher: "Монахов В.С." }
      ],
      "Четверг": [
        { time: "12:40", subject: "Математическое и компьютерное программирование", room: "1-1", teacher: "Жогаль С.П., Грицкова В.А." },
        { time: "14:35", subject: "Анализ и обработка больших данных", room: "2-1л", teacher: "Сукач Е.И." },
        { time: "16:30", subject: "Методы и алгоритмы принятия решений", room: "2-5", teacher: "Жогаль С.И., Жогаль С.П." }
      ],
      "Пятница": [
        { time: "10:45", subject: "Коррупция и её общественная опасность", room: "3-108", teacher: "Шляхтова О.Г." },
        { time: "12:40", subject: "Методы и средства обработки больших данных", room: "2-1л", teacher: "Сукач Е.И." },
        { time: "14:35", subject: "Безопасность информационных систем", room: "4-13", teacher: "Аниськов В.В." },
        { time: "16:30", subject: "САиИСО", room: "2-5.1 / 2-5.2", teacher: "Жогаль С.П. / Жогаль С.И." }
      ],
      "Суббота": [
        { time: "09:00", subject: "Введение в компьютерный интеллектуальный анализ данных", room: "2-5.2", teacher: "Осипенко Н.Б." },
        { time: "10:45", subject: "Искусственный интеллект", room: "4-17", teacher: "Козликовская В.В." },
        { time: "12:40", subject: "Анализ и обработка больших данных", room: "4-17", teacher: "Козликовская В.В." }
      ]
    },
    "ИТП-21": {
      "Понедельник": [
        { time: "10:45", subject: "Машинно-ориентированное программирование", room: "4-6", teacher: "Ружицкая Е.А." },
        { time: "12:40", subject: "Основы психологии и педагогики", room: "к.3, ауд. 111", teacher: "Редюк А.Н." },
        { time: "14:35", subject: "Безопасность жизнедеятельности человека", room: "4-13", teacher: "Осипенко Г.Л." },
        { time: "16:30", subject: "Основы психологии и педагогики", room: "4-15", teacher: "Редюк А.Н." }
      ],
      "Вторник": [
        { time: "09:00", subject: "Системное программирование", room: "2-1л", teacher: "Чагочкин А.А." },
        { time: "10:45", subject: "Архитектура вычислительных систем", room: "1-1", teacher: "Коршунов И.В." },
        { time: "12:40", subject: "Основы информационной безопасности", room: "4-6", teacher: "Скиба А.Н." },
        { time: "14:35", subject: "Современные технологии разработки web-приложений", room: "4-1", teacher: "Бычков П.В." },
        { time: "16:30", subject: "Физическая культура", room: "", teacher: "" }
      ],
      "Среда": [
        { time: "09:00", subject: "Физика (подгр. 2)", room: "к.5, ауд. 6-16", teacher: "Пискунова К.Д." },
        { time: "10:45", subject: "Философия", room: "к.3, ауд. 201", teacher: "Филипчик М.А." },
        { time: "12:40", subject: "Философия", room: "к.3, ауд. 213", teacher: "Филипчик М.А." },
        { time: "14:35", subject: "Конструирование программ", room: "4-1", teacher: "Грицкова В.А." },
        { time: "16:30", subject: "Конструирование программ", room: "2-2", teacher: "Грицкова В.А., Бычков П.В." }
      ],
      "Четверг": [
        { time: "10:45", subject: "Объектно-ориентированное программирование", room: "3-18", teacher: "Короткевич Л.И." },
        { time: "12:40", subject: "Машинно-ориентированное программирование", room: "3-18", teacher: "Долинский М.С." },
        { time: "14:35", subject: "Операционные системы", room: "2-1пр", teacher: "Чагочкин А.А." },
        { time: "16:30", subject: "Физическая культура", room: "", teacher: "" }
      ],
      "Пятница": [
        { time: "09:00", subject: "Промышленное программирование", room: "3-6", teacher: "Москалева М.В." },
        { time: "10:45", subject: "Машинно-ориентированное программирование", room: "2-2", teacher: "Ружицкая Е.А., Лубочкин А.В." },
        { time: "12:40", subject: "Методы численного анализа", room: "2-2", teacher: "Березовская Е.М., Лубочкин А.В." },
        { time: "14:35", subject: "Методы численного анализа", room: "4-1", teacher: "Березовская Е.М." },
        { time: "16:30", subject: "Теория вероятностей", room: "4-6", teacher: "Синюгина Ю.В." }
      ],
      "Суббота": [
        { time: "09:00", subject: "Дискретная математика", room: "4-5", teacher: "Близнец И.В." },
        { time: "10:45", subject: "Иностранный язык (проф. лексика)", room: "к.3, ауд. 205", teacher: "Данченко А.В." },
        { time: "12:40", subject: "Иностранный язык (проф. лексика)", room: "к.3, ауд. 205", teacher: "Данченко А.В." }
      ]
    }
  },

  teacherSubjects: {
    "Преподавателев Пётр Петрович": { "ПМ-41": ["Методы принятия решений и экспертного выбора", "Математическое моделирование"], "ИТП-21": ["Операционные системы"] },
    "Якубович О.В.": { "ПМ-41": ["Моделирование и анализ финансового рынка"] }
  },

  teacherSchedule: {
    "Преподавателев Пётр Петрович": [
      { day: "Понедельник", time: "12:40", subject: "Методы принятия решений и экспертного выбора", group: "ПМ-41", room: "1-9" },
      { day: "Понедельник", time: "14:35", subject: "Математическое моделирование", group: "ПМ-41", room: "4-6" },
      { day: "Вторник", time: "14:35", subject: "Методы принятия решений и экспертного выбора", group: "ПМ-41", room: "3-3" },
      { day: "Вторник", time: "14:35", subject: "Математическое моделирование", group: "ПМ-41", room: "3-3" },
      { day: "Четверг", time: "14:35", subject: "Операционные системы", group: "ИТП-21", room: "2-1пр" }
    ],
    "Якубович О.В.": [{ day: "Вторник", time: "12:40", subject: "Моделирование и анализ финансового рынка", group: "ПМ-41", room: "4-3" }]
  },

  subjects: {
    "ПМ-41": [
      { name: "Методы принятия решений и экспертного выбора", teacher: "Жогаль С.П.", literature: ["Учебник по теории принятия решений", "Методичка"], lectures: ["Лекция 1. Введение", "Лекция 2. Методы экспертных оценок"], labs: ["Лаба 1. Построение матрицы решений", "Лаба 2. Метод анализа иерархий"] },
      { name: "Математическое моделирование", teacher: "Жогаль С.П.", literature: ["Учебник по математическому моделированию"], lectures: ["Лекция 1. Основы моделирования"], labs: ["Лаба 1. Построение модели"] },
      { name: "Анализ и обработка больших данных", teacher: "Закревская В.С.", literature: ["Big Data: принципы и практика"], lectures: ["Лекция 1. Введение в Big Data"], labs: ["Лаба 1. Работа с Hadoop"] },
      { name: "Моделирование и анализ финансового рынка", teacher: "Якубович О.В.", literature: ["Учебник по финансовой математике"], lectures: ["Лекция 1. Введение в рынки"], labs: ["Лаба 1. Модель Блэка-Шоулза"] }
    ],
    "ИТП-21": [
      { name: "Машинно-ориентированное программирование", teacher: "Ружицкая Е.А.", literature: ["Учебник по ассемблеру"], lectures: ["Лекция 1. Архитектура процессора"], labs: ["Лаба 1. Первая программа на ассемблере"] },
      { name: "Объектно-ориентированное программирование", teacher: "Короткевич Л.И.", literature: ["Учебник по ООП"], lectures: ["Лекция 1. Основы ООП"], labs: ["Лаба 1. Классы и объекты"] },
      { name: "Операционные системы", teacher: "Чагочкин А.А.", literature: ["Таненбаум. Операционные системы"], lectures: ["Лекция 1. Введение в ОС"], labs: ["Лаба 1. Команды Linux"] }
    ]
  },

  pastAvg: {
    "ПМ-41": { "Аниськов Артём Александрович": 8.2, "Дегелько Вероника Андреевна": 9.1, "Добродей Софья Николаевна": 7.5, "Добшикова Карина Александровна": 8.8, "Жудро Максим Денисович": 7.2, "Зубцова Маргарита Денисовна": 9.4, "Какушкина Вероника Александровна": 8.9, "Кулгин Артем Викторович": 6.5, "Минин": 8.4, "Пархомцева Елизавета Константиновна": 8.1, "Петренко Вадим Антонович": 7.8, "Сакун Илья Валентинович": 8.5, "Сошенко Вадим Сергеевич": 7.0, "Тесля Анастасия Витальевна": 9.2, "Точилкин Павел Сергеевич": 8.3, "Файков Владислав Александрович": 7.6, "Цуран Александра Васильевна": 9.0 },
    "ИТП-21": { "Студентов Студент Студ.": 8.0, "Алексеев Алексей Алексеевич": 7.2, "Морозов Мороз Морозович": 6.5, "Новиков Новик Новикович": 9.3 }
  }
};

// ==== ПРОФИЛИ ====
DATA.profiles = {};
DATA.administration.forEach(a => {
  DATA.profiles[a.name] = {
    fio: a.name, role: 'admin', post: a.post,
    email: a.email || '', phone: a.phone || '', about: '',
    group: null, isStarosta: false
  };
});
Object.keys(DATA.groupsInfo).forEach(group => {
  const info = DATA.groupsInfo[group];
  info.students.forEach(s => {
    DATA.profiles[s] = {
      fio: s, role: 'student', post: 'Студент',
      group: group, kurator: info.kurator,
      isStarosta: (s === info.starosta),
      email: '', phone: '', about: ''
    };
  });
});
Object.keys(DATA.teacherSubjects).forEach(t => {
  DATA.profiles[t] = {
    fio: t, role: 'teacher', post: 'Преподаватель',
    group: null, isStarosta: false,
    email: '', phone: '', about: ''
  };
});
DATA.profiles["Администраторов Админ Адм."] = {
  fio: "Администраторов Админ Адм.", role: "admin", post: "Администратор портала",
  email: "admin@ggu.by", phone: "+375 (232) 51-00-80", about: "Администратор портала.",
  group: null, isStarosta: false
};

// ==== ХРАНИЛИЩЕ ====
function saveToStorage(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function loadFromStorage(key) { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }

// ==== КОДОВЫЕ СЛОВА ====
const ACCESS_CODES = { student: "GGU-STUD-2026", teacher: "GGU-TEACH-2026", admin: "GGU-ADMIN-2026" };

// ==== ПОЛЬЗОВАТЕЛИ (SUPABASE) ====
async function getUsersFromDB() {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/users?select=*`, {
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      }
    });
    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error("Ошибка загрузки пользователей:", e);
    return [];
  }
}

async function findUserInDB(fio) {
  const users = await getUsersFromDB();
  return users.find(u => u.fio.trim().toLowerCase() === fio.trim().toLowerCase());
}

function getCurrentUser() {
  return loadFromStorage('currentUser') || JSON.parse(sessionStorage.getItem('currentUser') || 'null');
}

// ==== ЖУРНАЛ ====
function getJournal(group, subject) {
  return loadFromStorage('journal_' + group + '_' + subject) || { dates: [], rows: [] };
}
function saveJournal(group, subject, journal) {
  saveToStorage('journal_' + group + '_' + subject, journal);
}

// ==== УВЕДОМЛЕНИЯ ====
function addNotification(group, text) {
  const all = loadFromStorage('notifications') || [];
  all.push({ group, text, date: new Date().toLocaleString('ru-RU'), read: false });
  saveToStorage('notifications', all);
}
function getNotifications(group) {
  const all = loadFromStorage('notifications') || [];
  return group ? all.filter(n => n.group === group) : all;
}

// ==== ВАЖНЫЕ ====
function addImportant(toFio, fromFio, text) {
  const all = loadFromStorage('important') || [];
  all.push({ to: toFio, from: fromFio, text, date: new Date().toLocaleString('ru-RU'), read: false });
  saveToStorage('important', all);
}
function getImportant(toFio) {
  const all = loadFromStorage('important') || [];
  return all.filter(m => m.to === toFio);
}

// ==== ЧАТЫ ====
function chatKey(a, b) { return [a, b].sort().join('|'); }
function getChats() { return loadFromStorage('chats') || {}; }
function saveChats(chats) { saveToStorage('chats', chats); }
function getChatMessages(a, b) { return (getChats()[chatKey(a, b)] || []); }
function addChatMessage(from, to, text, fileName) {
  const chats = getChats(); const key = chatKey(from, to);
  if (!chats[key]) chats[key] = [];
  chats[key].push({ from, to, text: text || '', file: fileName || '', date: new Date().toLocaleString('ru-RU') });
  saveChats(chats);
}
function clearChat(a, b) { const chats = getChats(); delete chats[chatKey(a, b)]; saveChats(chats); }
function getChatPartners(fio) {
  const chats = getChats(); const partners = new Set();
  Object.keys(chats).forEach(key => {
    const [a, b] = key.split('|');
    if (a === fio) partners.add(b);
    if (b === fio) partners.add(a);
  });
  return [...partners];
}

// ==== ОЦЕНКИ ====
function addUserRating(toFio, fromFio, rating, comment) {
  const all = loadFromStorage('userRatings') || [];
  all.push({ to: toFio, from: fromFio, rating, comment, date: new Date().toLocaleString('ru-RU') });
  saveToStorage('userRatings', all);
}
function getUserRatings(toFio) {
  const all = loadFromStorage('userRatings') || [];
  return all.filter(r => r.to === toFio);
}

// ==== АВАТАРКИ ====
function getAvatar(fio) { return localStorage.getItem('avatar_' + fio) || null; }
function saveAvatar(fio, dataUrl) { localStorage.setItem('avatar_' + fio, dataUrl); }
function removeAvatar(fio) { localStorage.removeItem('avatar_' + fio); }

function resizeImage(file, maxSize = 200) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > h && w > maxSize) { h = Math.round(h * maxSize / w); w = maxSize; }
        else if (h > maxSize) { w = Math.round(w * maxSize / h); h = maxSize; }
        const canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ==== ПРЕДМЕТЫ ====
function getSubjects(group) {
  return loadFromStorage('subjects_' + group) || DATA.subjects[group] || [];
}
function saveSubjects(group, subjects) {
  saveToStorage('subjects_' + group, subjects);
}
function addSubjectToGroup(group, subject) {
  const list = getSubjects(group).slice();
  if (list.find(s => s.name === subject.name)) return false;
  list.push(subject);
  saveSubjects(group, list);
  return true;
}
function removeSubjectFromGroup(group, subjectName) {
  const list = getSubjects(group).filter(s => s.name !== subjectName);
  saveSubjects(group, list);
}

// ==== SUPABASE: УНИВЕРСАЛЬНЫЕ ФУНКЦИИ ====
async function sbGet(table, query = '') {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*${query}`, {
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      }
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error(`sbGet ${table}:`, e);
    return [];
  }
}

async function sbInsert(table, data) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
      method: 'POST',
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
      },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (e) {
    console.error(`sbInsert ${table}:`, e);
    return null;
  }
}

async function sbDelete(table, filter) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filter}`, {
      method: 'DELETE',
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`
      }
    });
    return res.ok;
  } catch (e) {
    console.error(`sbDelete ${table}:`, e);
    return false;
  }
}

async function sbUpdate(table, filter, data) {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${filter}`, {
      method: 'PATCH',
      headers: {
        "apikey": SUPABASE_ANON_KEY,
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });
    return res.ok;
  } catch (e) {
    console.error(`sbUpdate ${table}:`, e);
    return false;
  }
}

// ==== ФУНКЦИИ ДЛЯ ТАБЛИЦ ====
async function getNewsFromDB() { return await sbGet('news', '&order=id.asc'); }
async function addNewsToDB(news) { return await sbInsert('news', news); }
async function deleteNewsFromDB(id) { return await sbDelete('news', `id=eq.${id}`); }
async function updateNewsInDB(id, news) { return await sbUpdate('news', `id=eq.${id}`, news); }

async function getHotlinesFromDB() { return await sbGet('hotlines', '&order=id.asc'); }
async function updateHotlineInDB(id, data) { return await sbUpdate('hotlines', `id=eq.${id}`, data); }

async function getAdministrationFromDB() { return await sbGet('administration', '&order=id.asc'); }
async function updateAdminInDB(id, data) { return await sbUpdate('administration', `id=eq.${id}`, data); }

async function getGroupsFromDB() { return await sbGet('groups', '&order=name.asc'); }
async function addGroupToDB(group) { return await sbInsert('groups', group); }
async function deleteGroupFromDB(name) { return await sbDelete('groups', `name=eq.${encodeURIComponent(name)}`); }
async function updateGroupInDB(name, data) { return await sbUpdate('groups', `name=eq.${encodeURIComponent(name)}`, data); }

async function getGroupStudentsFromDB(groupName) { return await sbGet('group_students', `&group_name=eq.${encodeURIComponent(groupName)}`); }
async function addStudentToDB(groupName, studentFio) { return await sbInsert('group_students', { group_name: groupName, student_fio: studentFio }); }
async function deleteStudentFromDB(groupName, studentFio) { return await sbDelete('group_students', `group_name=eq.${encodeURIComponent(groupName)}&student_fio=eq.${encodeURIComponent(studentFio)}`); }

async function getTeacherSubjectsFromDB(teacherFio) { return await sbGet('teacher_subjects', `&teacher_fio=eq.${encodeURIComponent(teacherFio)}`); }
async function addTeacherSubjectToDB(teacherFio, groupName, subjectName) { return await sbInsert('teacher_subjects', { teacher_fio: teacherFio, group_name: groupName, subject_name: subjectName }); }
async function deleteTeacherSubjectFromDB(teacherFio, groupName, subjectName) { return await sbDelete('teacher_subjects', `teacher_fio=eq.${encodeURIComponent(teacherFio)}&group_name=eq.${encodeURIComponent(groupName)}&subject_name=eq.${encodeURIComponent(subjectName)}`); }

async function getMaterialsFromDB(groupName, subjectName) { return await sbGet('subject_materials', `&group_name=eq.${encodeURIComponent(groupName)}&subject_name=eq.${encodeURIComponent(subjectName)}&order=id.asc`); }
async function addMaterialToDB(material) { return await sbInsert('subject_materials', material); }
async function deleteMaterialFromDB(id) { return await sbDelete('subject_materials', `id=eq.${id}`); }

async function getImportantFromDB(fio) { return await sbGet('important', `&to_fio=eq.${encodeURIComponent(fio)}&order=id.desc`); }
async function addImportantToDB(data) { return await sbInsert('important', data); }

async function getChatFromDB(a, b) {
  const [x, y] = [a, b].sort();
  return await sbGet('chats', `&or=(and(from_fio.eq.${encodeURIComponent(x)},to_fio.eq.${encodeURIComponent(y)}),and(from_fio.eq.${encodeURIComponent(y)},to_fio.eq.${encodeURIComponent(x)}))&order=id.asc`);
}
async function addChatToDB(data) { return await sbInsert('chats', data); }

async function getNotificationsFromDB(groupName) {
  return await sbGet('notifications', groupName ? `&group_name=eq.${encodeURIComponent(groupName)}&order=id.desc` : '&order=id.desc');
}
async function addNotificationToDB(groupName, text) {
  return await sbInsert('notifications', { group_name: groupName || null, text });
}

async function getRatingsFromDB(fio) {
  return await sbGet('user_ratings', `&to_fio=eq.${encodeURIComponent(fio)}&order=id.desc`);
}
async function addRatingToDB(data) { return await sbInsert('user_ratings', data); }