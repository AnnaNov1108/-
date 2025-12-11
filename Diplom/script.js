const menuItems = document.querySelectorAll("nav ul li");

menuItems.forEach((item) => {
  item.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      event.preventDefault();

      const linkHref = event.target.getAttribute("href");
      window.location.href = linkHref;
    }
  });
});
// Нейронка
document.addEventListener("DOMContentLoaded", function () {
  const цельОбращенияSelect = document.getElementById("цельОбращения");
  const вопросGroup = document.getElementById("вопросGroup");
  const заказGroup = document.getElementById("заказGroup");
  const productSelect = document.querySelector(".product-select");

  function toggleFields() {
    if (цельОбращенияSelect.value === "вопрос") {
      productSelect.classList.add("hidden"); // Скрываем выбор товара
      вопросGroup.classList.remove("hidden"); // Показываем поле для вопросов
      заказGroup.classList.add("hidden");
    } else {
      productSelect.classList.remove("hidden"); // Показываем выбор товара
      вопросGroup.classList.add("hidden"); // Скрываем поле для вопросов
      заказGroup.classList.remove("hidden");
    }
  }

  // Инициализация при загрузке страницы
  toggleFields();

  // Обработчик изменения выбора цели обращения
  цельОбращенияSelect.addEventListener("change", toggleFields);

  document
    .getElementById("contactForm")
    .addEventListener("submit", function (event) {
      event.preventDefault(); // Предотвращаем отправку формы по умолчанию

      // Получаем данные формы
      const formData = new FormData(this);

      // Преобразуем данные в объект
      const formProps = Object.fromEntries(formData);

      // Формируем тему письма
      const subject = `Новое обращение с сайта: ${formProps.цельОбращения}`;

      // Формируем текст письма
      let body = `Цель обращения: ${formProps.цельОбращения}\n`;

      if (formProps.product) {
        body += `Выбранные товары: ${
          Array.isArray(formProps.product)
            ? formProps.product.join(", ")
            : formProps.product
        }\n`;
      }

      if (formProps.вопрос) {
        body += `Вопрос: ${formProps.вопрос}\n`;
      }

      if (formProps.заказ) {
        body += `Детали заказа: ${formProps.заказ}\n`;
      }

      // Формируем ссылку mailto
      const mailtoLink = `mailto:a-nov@yandex.ru?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;

      // Открываем почтовый клиент
      window.location.href = mailtoLink;
    });
});
