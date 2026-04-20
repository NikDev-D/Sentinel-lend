  // Получаем страну из глобальной переменной
  const country = window.countryCode || "us"; // если не передано, по умолчанию 'us'

  // Настройки для каждой страны без placeholderChar и separator
const maskConfig = {
  kz: {
    prefix: '+7-',
    mask: '___-___-__-__',
    minDigits: 10,
    maxDigits: 10
  },
  ru: {
    prefix: '+7-',
    mask: '___-___-__-__',
    minDigits: 10,
    maxDigits: 10
  },
  sa: {
    prefix: '+966-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  za: {
    prefix: '+27-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  ch: {
    prefix: '+41-',
    mask: '__-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  cz: {
    prefix: '+420-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  co: {
    prefix: '+57-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  ma: {
    prefix: '+212-',
    mask: '_-__-__-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  cr: {
    prefix: '+506-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  uy: {
    prefix: '+598-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  ar: {
    prefix: '+54-',
    mask: '___-____-____',
    minDigits: 10,
    maxDigits: 10
  },
  ec: {
    prefix: '+593-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  cl: {
    prefix: '+56-',
    mask: '_ ____ ____',
    minDigits: 9,
    maxDigits: 9
  },
  al: {
    prefix: '+355-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  ad: {
    prefix: '+376-',
    mask: '______',
    minDigits: 6,
    maxDigits: 6
  },
  at: {
    prefix: '+43-',
    mask: '_____-________',
    minDigits: 9,
    maxDigits: 13
  },
  az: {
    prefix: '+994-',
    mask: '__-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  am: {
    prefix: '+374-',
    mask: '__-___-___',
    minDigits: 8,
    maxDigits: 8
  },
  by: {
    prefix: '+375-',
    mask: '(__)-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  be: {
    prefix: '+32-',
    mask: '___-__-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  ba: {
    prefix: '+387-',
    mask: '__-___-___',
    minDigits: 8,
    maxDigits: 8
  },
  bg: {
    prefix: '+359-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  gb: {
    prefix: '+44-',
    mask: '__-____-____',
    minDigits: 10,
    maxDigits: 10
  },
  hu: {
    prefix: '+36-',
    mask: '(__)-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  de: {
    prefix: '+49-',
    mask: '__(__)-__-_____',
    minDigits: 10,
    maxDigits: 11
  },
  gr: {
    prefix: '+30-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  dk: {
    prefix: '+45-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  ee: {
    prefix: '+372-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  es: {
    prefix: '+34-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  it: {
    prefix: '+39-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  cy: {
    prefix: '+357-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  lv: {
    prefix: '+371-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  lt: {
    prefix: '+370-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  lu: {
    prefix: '+352-',
    mask: '____-_____',
    minDigits: 8,
    maxDigits: 9
  },
  mt: {
    prefix: '+356-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  md: {
    prefix: '+373-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  nl: {
    prefix: '+31-',
    mask: '(__)-_______',
    minDigits: 9,
    maxDigits: 9
  },
  no: {
    prefix: '+47-',
    mask: '___-__-___',
    minDigits: 8,
    maxDigits: 8
  },
  pl: {
    prefix: '+48-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  pt: {
    prefix: '+351-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  ro: {
    prefix: '+40-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  rs: {
    prefix: '+381-',
    mask: '(__)-___-____',
    minDigits: 8,
    maxDigits: 9
  },
  sk: {
    prefix: '+421-',
    mask: '(__)-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  si: {
    prefix: '+386-',
    mask: '(__)-___-___',
    minDigits: 8,
    maxDigits: 8
  },
  tr: {
    prefix: '+90-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  ua: {
    prefix: '+380-',
    mask: '(__)-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  fi: {
    prefix: '+358-',
    mask: '(__)-___-____',
    minDigits: 9,
    maxDigits: 12
  },
  fr: {
    prefix: '+33-',
    mask: '_-__-__-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  hr: {
    prefix: '+385-',
    mask: '(__)-___-____',
    minDigits: 8,
    maxDigits: 9
  },
  us: {
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  ca: {
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  mx: {
    prefix: '+52-',
    mask: '__-____-____',
    minDigits: 10,
    maxDigits: 10
  },
  bo: {
    prefix: '+591-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  sv: {
    prefix: '+503-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  hn: {
    prefix: '+504-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  pa: {
    prefix: '+507-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  py: {
    prefix: '+595-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  in: {
    prefix: '+91-',
    mask: '_____-_____',
    minDigits: 10,
    maxDigits: 10
  },
  et: {
    prefix: '+251-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  vn: {
    prefix: '+84-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  tz: {
    prefix: '+255-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  ke: {
    prefix: '+254-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  ug: {
    prefix: '+256-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  uz: {
    prefix: '+998-',
    mask: '__-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  ao: {
    prefix: '+244-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  se: {
    prefix: '+46-',
    mask: '__-___-__-__',
    minDigits: 9,
    maxDigits: 9
  },
  ph: {
    prefix: '+63-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  au: {
    prefix: '+61-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  nz: {
    prefix: '+64-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  om: {
    prefix: '+968-',
    mask: '__-___-___',
    minDigits: 8,
    maxDigits: 8
  },
  my: {
    prefix: '+60-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  il: {
    prefix: '+972-',
    mask: '__-___-____',
    minDigits: 9,
    maxDigits: 9
  },
  jp: {
    prefix: '+81-',
    mask: '__-____-____',
    minDigits: 10,
    maxDigits: 10
  },
  kw: {
    prefix: '+965-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  bs: { // Багамы
    prefix: '+1-242-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  bh: { // Бахрейн
    prefix: '+973-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  bn: { // Бруней-Даруссалам
    prefix: '+673-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  ge: { // Грузия
    prefix: '+995-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  me: { // Черногория
    prefix: '+382-',
    mask: '__-___-___',
    minDigits: 8,
    maxDigits: 8
  },
  mo: { // Макао
    prefix: '+853-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  mu: { // Маврикий
    prefix: '+230-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  qa: { // Катар
    prefix: '+974-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  gu: { // Гуам
    prefix: '+1-671-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  mh: { // Маршалловы острова
    prefix: '+692-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  nc: { // Новая Каледония
    prefix: '+687-',
    mask: '___-___',
    minDigits: 6,
    maxDigits: 6
  },
  kn: { // Сент‑Китс и Невис
    prefix: '+1-869-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  lc: { // Сент‑Люсия
    prefix: '+1-758-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  pr: { // Пуэрто‑Рико
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  sc: { // Сейшелы
    prefix: '+248-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  sr: { // Суринам
    prefix: '+597-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  tc: { // Острова Теркс и Кайкос
    prefix: '+1-649-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  vg: { // Виргинские острова (Британские)
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  vi:{ // Виргинские острова (США)
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 10,
    maxDigits: 10
  },
  mv: { // Мальдивы
    prefix: '+960-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  // Добавляем отсутствующие страны:
  tt: { // Тринидад и Тобаго
    prefix: '+1-868-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  do: { // Доминиканская Республика
    prefix: '+1-809-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  gy: { // Гайана
    prefix: '+592-',
    mask: '___-____',
    minDigits: 7,
    maxDigits: 7
  },
  tm: { // Туркмения
    prefix: '+993-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  jm: { // Ямайка
    prefix: '+1-',
    mask: '___-___-____',
    minDigits: 7,
    maxDigits: 7
  },
  gt: { // Гватемала
    prefix: '+502-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  mn: { // Монголия
    prefix: '+976-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  tn: { // Тунис
    prefix: '+216-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  kh: { // Камбоджа
    prefix: '+855-',
    mask: '____-____',
    minDigits: 8,
    maxDigits: 8
  },
  sn: { // Сенегал
    prefix: '+221-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  cm: { // Камерун
    prefix: '+237-',
    mask: '___-___-___',
    minDigits: 9,
    maxDigits: 9
  },
  kg: { // Киргизия
    prefix: '+996-',
    mask: '(__)-___-__-__',
    minDigits: 9,
    maxDigits: 9
  }
};


  // Получаем настройки для выбранной страны (по умолчанию Франция)
  const config = maskConfig[country] || maskConfig.us; // если страна не поддерживается, по умолчанию Франция

  // const phoneInput = document.getElementById('phone');
  let phoneInputs = document.querySelectorAll(".phone-input");

  const fullMask = config.prefix + config.mask;
  const placeholderChar = "_";
  const separator = "-";

  phoneInputs.forEach((phoneInput) => {
    function initializeInput() {
      phoneInput.placeholder = fullMask;

      phoneInput.addEventListener("focus", handleFocus);
      phoneInput.addEventListener("blur", handleBlur);
      phoneInput.addEventListener("keydown", handleKeyDown);
      phoneInput.addEventListener("input", handleInput);
      phoneInput.addEventListener("click", handleClick);

      const form = document.querySelector("form");
      if (form) {
        form.addEventListener("submit", handleFormSubmit);
      }
    }

    function handleFocus() {
      if (!phoneInput.value) {
        phoneInput.value = fullMask;
      }
      moveToNextAvailablePosition(config.prefix.length);
      clearErrorState();
    }

    function handleBlur() {
      if (phoneInput.value === fullMask) {
        phoneInput.value = "";
      }
    }

    function handleKeyDown(event) {
      if (!phoneInput) {
        console.error("phoneInput is undefined. Check your DOM elements.");
        return;
      }
      
      const cursorPos = phoneInput.selectionStart;
      const key = event.key;

      if (cursorPos < config.prefix.length) {
        event.preventDefault();
        moveToNextAvailablePosition(config.prefix.length);
        return;
      }

      if (key === "Backspace") {
        if (cursorPos === config.prefix.length) {
          // Prevent deletion into the prefix
          event.preventDefault();
          return;
        }

        if (cursorPos > config.prefix.length) {
          event.preventDefault();
          const previousPos = findPreviousEditablePosition(cursorPos);
          if (previousPos !== -1) {
            replaceCharAt(previousPos, placeholderChar);
            moveToPosition(previousPos);
          }
        }
      } else if (key === "Delete") {
        event.preventDefault();
        if (cursorPos >= config.prefix.length && cursorPos < fullMask.length) {
          const nextPos = findNextEditablePosition(cursorPos);
          if (nextPos !== -1) {
            replaceCharAt(nextPos, placeholderChar);
            moveToPosition(cursorPos);
          }
        }
      } else if (key.length === 1 && /\d/.test(key)) {
        event.preventDefault();
        const nextPosition = findNextEditablePosition(cursorPos);
        if (nextPosition !== -1) {
          replaceCharAt(nextPosition, key);
          moveToNextAvailablePosition(nextPosition + 1);
        }
      } else if (!["ArrowLeft", "ArrowRight", "Tab"].includes(key)) {
        event.preventDefault();
      }
    }

  function handleInput() {
    clearErrorState();

    let raw = phoneInput.value.replace(/[^\d]/g, "");

    // Если браузер автозаполнил номер вместе с кодом страны — убираем его
    if (raw.startsWith(config.prefix.replace(/[^\d]/g, ""))) {
      raw = raw.slice(config.prefix.replace(/[^\d]/g, "").length);
    }

    raw = raw.slice(0, config.maxDigits);

    phoneInput.value = config.prefix + applyMask(raw);
  }

    function handleClick() {
      moveToNextAvailablePosition(config.prefix.length);
    }

    function applyMask(digits) {
      let result = "";
      let digitIndex = 0;
      for (const char of config.mask) {
        if (char === placeholderChar && digitIndex < digits.length) {
          result += digits[digitIndex];
          digitIndex++;
        } else {
          result += char;
        }
      }

      return result;
    }

    function replaceCharAt(index, char) {
      const valueArray = phoneInput.value.split("");
      valueArray[index] = char;
      phoneInput.value = valueArray.join("");
    }

    function moveToNextAvailablePosition(pos, reverse = false) {
      const increment = reverse ? -1 : 1;
      let nextPos = pos;
      while (nextPos >= config.prefix.length && nextPos < fullMask.length) {
        if (phoneInput.value[nextPos] === placeholderChar) {
          moveToPosition(nextPos);
          return;
        }
        nextPos += increment;
      }
      moveToPosition(nextPos);
    }

    function findNextEditablePosition(pos) {
      for (let i = pos; i < fullMask.length; i++) {
        if (fullMask[i] === placeholderChar) {
          return i;
        }
      }
      return -1;
    }

    function findPreviousEditablePosition(pos) {
      for (let i = pos - 1; i >= config.prefix.length; i--) {
        if (fullMask[i] === placeholderChar) {
          return i;
        }
      }
      return -1;
    }

    function moveToPosition(pos) {
      phoneInput.setSelectionRange(pos, pos);
    }

    // Проверка минимального количества цифр
    function checkDigitsCount() {
      const digitsOnly = phoneInput.value.replace(/[^\d]/g, "");
      return digitsOnly.length >= config.minDigits;
    }

    // Очистить состояние ошибки
    function clearErrorState() {
      phoneInput.classList.remove("error");
    }

    // Обработчик отправки формы
    function handleFormSubmit(event) {
      if (!checkDigitsCount()) {
        event.preventDefault();
        // Подсвечиваем поле, если не хватает цифр
        phoneInput.classList.add("error");
        phoneInput.focus();
      }
    }

    // Инициализация поля
    initializeInput();
  });
