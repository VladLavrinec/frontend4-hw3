// Знаходимо всі зображення на сторінці
const images = document.querySelectorAll("img");

// кнопка
const button = document.getElementById("loadBtn");

// entries - це масив об'єктів з інформацією про всі елементи,
// за якими зараз спостерігає observer
const observer = new IntersectionObserver((entries, observer) => {

    // Перебираємо всі елементи з масиву entries
    entries.forEach((entry) => {

        // Якщо зображення стало видимим
        if (entry.isIntersecting) {

            // Отримуємо саме зображення
            const img = entry.target;

            // Беремо адресу з data src і записуємо її в src
            // Після цього браузер по ідєї повинен завантажувати картинку
            img.src = img.dataset.src;

            // Після завантаження більше не спостерігаємо, щоб на перегружати
            observer.unobserve(img);
        }

    });

});

// Після натискання кнопки запускаємо Lazy Loading
button.addEventListener("click", () => {

    // Починаємо спостерігати за всіма картинками
    images.forEach((img) => {

        observer.observe(img);

    });

    // Робимо кнопку неактивною
    button.disabled = true;

    // Змінюємо текст кнопки
    button.textContent = "Завантаження запущено";

});