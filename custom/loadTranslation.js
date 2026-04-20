// Показываем лоадер перед загрузкой
document.body.classList.add("loading1");
document.getElementById("loader").style.display = "flex";

window.addEventListener("load", async function () {
  console.log("🔥 Полная загрузка страницы, начинаем обновление...");

  try {
    // Загружаем конфигурацию
    console.log("📥 Загружаем config.json...");
    const configResponse = await fetch("./custom/config.json");
    window.configData = await configResponse.json(); // Глобально доступно
    console.log("✅ Конфиг загружен:", window.configData);

    // Получаем полное название страны на основе window.countryCode
    let fullCountry = "";
    if (typeof window.countryCode !== "undefined" && window.countryCode.length === 2) {
      try {
        console.log("📥 Загружаем country_list.json...");
        const countryListResponse = await fetch("./custom/country_list.json");
        const countryList = await countryListResponse.json();
        const code = window.countryCode.toLowerCase();
        if (countryList[code]) {
          fullCountry = countryList[code];
          console.log("✅ Полное название страны: " + fullCountry);
        } else {
          console.warn("Код страны '" + window.countryCode + "' не найден в country_list.json");
        }
      } catch (err) {
        console.error("❌ Ошибка загрузки country_list.json:", err);
      }
    } else {
      console.warn("window.countryCode не задан или его длина не равна 2.");
    }

    // Получаем язык из конфигурации (без изменений)
    const lang = window.configData.language || "en"; // По умолчанию "en"
    console.log(`🌍 Выбран язык: ${lang}`);

    // Загружаем переводы
    console.log("📥 Загружаем langs.json...");
    const langResponse = await fetch("./custom/langs.json");
    const langData = await langResponse.json();
    console.log("✅ Переводы загружены:", langData);

    // Проверяем наличие переводов для выбранного языка
    if (!langData[lang]) {
      console.error(`❌ Ошибка: Перевод для языка "${lang}" не найден. Используем "en".`);
      return;
    }

    // Обновляем текст на странице (data-translate)
    document.querySelectorAll("[data-translate]").forEach((el) => {
      const key = el.dataset.translate;
      let text = langData[lang][key] || window.configData[key];
      if (text) {
        text = text.replace(/\{nameBrand\}/g, window.configData.nameBrand);
        text = text.replace(/\{nameProd\}/g, window.configData.nameProd);
        // Используем fullCountry вместо значения из конфигурации
        text = text.replace(/\{country\}/g, fullCountry);
        el.innerHTML = text;
        console.log(`🔄 Обновлен текст [${key}] -> ${text}`);
      }
    });

    // Обновляем плейсхолдеры в input'ах
    document.querySelectorAll("input[placeholder^='{']").forEach((el) => {
      const key = el.placeholder.replace(/[{}]/g, "");
      if (langData[lang][key]) {
        el.placeholder = langData[lang][key];
        console.log(`📝 Плейсхолдер обновлен [${key}] -> ${el.placeholder}`);
      }
    });

    // Обновляем изображения (data-src)
    document.querySelectorAll("[data-src]").forEach((el) => {
      const key = el.dataset.src;
      console.log(`🔍 Проверяем изображение: ${key}`);
      if (window.configData && window.configData[key]) {
        el.setAttribute("src", window.configData[key]);
        console.log(`✅ SRC установлен: ${el.src}`);
      } else {
        console.warn(`⚠️ Предупреждение: "${key}" отсутствует в config.json`);
      }
    });

    // Устанавливаем кастомные CSS-переменные
    document.documentElement.style.setProperty("--accent-color", window.configData.colorHead);

    // ===== Добавляем скрытые поля sub4 и sub5 в форму =====
    const form = document.getElementById("form");
    if (form) {
      // Скрытое поле sub4 для названия товара (nameProd)
      const inputSub4 = document.createElement("input");
      inputSub4.type = "hidden";
      inputSub4.name = "sub4";
      inputSub4.id = "cb_text";

      inputSub4.value = window.configData.nameProd || "";
      form.appendChild(inputSub4);

      // Скрытое поле sub5 для картинки товара (iconProd)
      const inputSub5 = document.createElement("input");
      inputSub5.type = "hidden";
      inputSub5.name = "sub5";
      inputSub5.id = "cb_img";

      let iconProd = window.configData.iconProd || "";
      if (iconProd && !/^https?:\/\//i.test(iconProd)) {
        // Удаляем ведущую "./", если она присутствует
        iconProd = iconProd.replace(/^\.\//, "");
        let basePath = window.location.pathname;
        if (!basePath.endsWith("/")) {
          basePath = basePath.substring(0, basePath.lastIndexOf("/") + 1);
        }
        iconProd = window.location.origin + basePath + iconProd;
      }
      inputSub5.value = iconProd;
      form.appendChild(inputSub5);
    }
    // ===== Конец блока скрытых полей =====

    // Обновляем элемент выбора страны (например, <select id="country">)
    const countrySelect = document.getElementById("country");
    if (countrySelect) {
      countrySelect.innerHTML = `<option value="${fullCountry}" selected>${fullCountry}</option>`;
    }
  } catch (error) {
    console.error("❌ Ошибка загрузки конфигурации или переводов:", error);
  } finally {
    // Скрываем лоадер после завершения всех операций
    document.body.classList.remove("loading1");
    document.getElementById("loader").style.display = "none";
    console.log("✅ Лоадер скрыт, контент загружен!");
  }
});
