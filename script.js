// ================= МОДАЛКИ =================

// логін
const modal = document.getElementById("loginModal");
const openBtn = document.querySelector(".login-button");
const closeBtn = document.querySelector(".close");

// юзер
const userMenu = document.querySelector(".user-menu");
const avatar = document.querySelector(".user-avatar");
const loginButton = document.querySelector(".login-button");

// відкриття
openBtn.addEventListener("click", () => {
    modal.style.display = "block";
    setTimeout(() => modal.classList.add("show"), 10);
});

// закриття
closeBtn.addEventListener("click", () => {
    modal.classList.remove("show");
    setTimeout(() => (modal.style.display = "none"), 300);
});

// ================= РЕЄСТРАЦІЯ =================

const registerModal = document.getElementById("registerModal");
const registerBtn = document.querySelector(".register-open");
const registerClose = document.querySelector(".register-close");

// відкриття реєстрації
registerBtn.addEventListener("click", () => {

    modal.classList.remove("show");
    setTimeout(() => (modal.style.display = "none"), 300);

    registerModal.style.display = "block";
    setTimeout(() => registerModal.classList.add("show"), 10);
});

// закриття
registerClose.addEventListener("click", () => {
    registerModal.classList.remove("show");
    setTimeout(() => (registerModal.style.display = "none"), 300);
});

const registerSubmit = document.querySelector(".register-submit");

// ================= ВАЛІДАЦІЯ =================

let formSubmitted = false;

function validateForm() {

    // значення
    const userName = document.getElementById("name").value.trim();
    const surname = document.getElementById("surname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // помилки
    const nameError = document.getElementById("nameError");
    const surnameError = document.getElementById("surnameError");
    const phoneError = document.getElementById("phoneError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmError = document.getElementById("confirmError");

    // ховаємо всі
    [
        nameError,
        surnameError,
        phoneError,
        emailError,
        passwordError,
        confirmError
    ].forEach(el => el.style.display = "none");

    let valid = true;

    // ===== ПУСТІ ПОЛЯ =====

    if (userName === "") {
        nameError.textContent = "Заповніть поле";
        nameError.style.display = "block";
        valid = false;
    }

    if (surname === "") {
        surnameError.textContent = "Заповніть поле";
        surnameError.style.display = "block";
        valid = false;
    }

    if (phone === "") {
        phoneError.textContent = "Заповніть поле";
        phoneError.style.display = "block";
        valid = false;
    }

    if (email === "") {
        emailError.textContent = "Заповніть поле";
        emailError.style.display = "block";
        valid = false;
    }

    if (password === "") {
        passwordError.textContent = "Заповніть поле";
        passwordError.style.display = "block";
        valid = false;
    }

    if (confirmPassword === "") {
        confirmError.textContent = "Заповніть поле";
        confirmError.style.display = "block";
        valid = false;
    }

    // ===== ІМ'Я / ПРІЗВИЩЕ =====

    if (userName !== "" && !/^[А-Яа-яІіЇїЄєҐґA-Za-z]+$/.test(userName)) {
        nameError.textContent = "Тільки букви";
        nameError.style.display = "block";
        valid = false;
    }

    if (surname !== "" && !/^[А-Яа-яІіЇїЄєҐґA-Za-z]+$/.test(surname)) {
        surnameError.textContent = "Тільки букви";
        surnameError.style.display = "block";
        valid = false;
    }

    // ===== ТЕЛЕФОН =====

    if (phone !== "" && !/^[0-9]+$/.test(phone)) {
        phoneError.textContent = "Тільки цифри";
        phoneError.style.display = "block";
        valid = false;
    } else if (phone !== "" && phone.length < 10) {
        phoneError.textContent = "Мінімум 10 цифр";
        phoneError.style.display = "block";
        valid = false;
    }

    // ===== EMAIL =====

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const hasCyrillic = /[а-яА-ЯёЁіІїЇєЄ]/;

    if (email !== "" && hasCyrillic.test(email)) {
        emailError.textContent = "Тільки латиниця";
        emailError.style.display = "block";
        valid = false;
    } 
    else if (email !== "" && !email.includes("@")) {
        emailError.textContent = "Потрібен знак @";
        emailError.style.display = "block";
        valid = false;
    } 
    else if (email !== "" && !email.includes(".")) {
        emailError.textContent = "Потрібен домен (.com)";
        emailError.style.display = "block";
        valid = false;
    } 
    else if (email !== "" && !emailPattern.test(email)) {
        emailError.textContent = "Невірний формат";
        emailError.style.display = "block";
        valid = false;
    }

    // ===== ПАРОЛЬ =====

    if (password !== "" && password.length < 6) {
        passwordError.textContent = "Мінімум 6 символів";
        passwordError.style.display = "block";
        valid = false;
    }

    if (
        password !== "" &&
        confirmPassword !== "" &&
        password !== confirmPassword
    ) {
        confirmError.textContent = "Паролі не співпадають";
        confirmError.style.display = "block";
        valid = false;
    }

    return valid;
}

// ================= TOAST =================

function showToast(message, type = "success") {

    const msg = document.createElement("div");
    msg.className = "success-toast";

    if (type === "error") {
        msg.classList.add("error");
    }

    msg.textContent = message;

    document.body.appendChild(msg);

    setTimeout(() => msg.classList.add("show"), 10);

    setTimeout(() => {
        msg.classList.remove("show");
        setTimeout(() => msg.remove(), 300);
    }, 3000);
}

// ================= РЕЄСТРАЦІЯ (SUBMIT) =================

registerSubmit.addEventListener("click", () => {

    formSubmitted = true;

    if (validateForm()) {

        const userName = document.getElementById("name").value.trim();
        const surname = document.getElementById("surname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        // всі користувачі
        let users = JSON.parse(localStorage.getItem("users")) || [];

        // перевірка email
        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            const emailError = document.getElementById("emailError");
            emailError.textContent = "Цей email вже зареєстрований";
            emailError.style.display = "block";
            return;
        }

        // новий юзер
        const newUser = {
            name: userName,
            surname: surname,
            phone: phone,
            email: email,
            password: password
        };

        users.push(newUser);

        localStorage.setItem("users", JSON.stringify(users));

        // очистка
        document.getElementById("name").value = "";
        document.getElementById("surname").value = "";
        document.getElementById("phone").value = "";
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("confirmPassword").value = "";

        registerModal.classList.remove("show");
        setTimeout(() => (registerModal.style.display = "none"), 300);

        showToast("Акаунт створено ✅ Увійдіть у нього");
    }
});

// ================= ПЕРЕХОДИ =================

const watchAllBtn = document.querySelector(".btn-primary");
const watchSaleBtn = document.querySelector(".sale-btn");

watchAllBtn.addEventListener("click", () => {
    window.location.href = "https://www.foxtrot.com.ua/uk/home/allcategories";
});

watchSaleBtn.addEventListener("click", () => {
    window.location.href = "https://www.foxtrot.com.ua/uk/actions?active=active";
});

// ================= LIVE ВАЛІДАЦІЯ =================

const inputs = document.querySelectorAll("#registerModal input");

inputs.forEach(input => {
    input.addEventListener("input", () => {
        if (!formSubmitted) return;
        validateForm();
    });
});

// ================= DROPDOWN =================

const dropdowns = document.querySelectorAll(".dropdown");

dropdowns.forEach(dropdown => {

    const btn = dropdown.querySelector(".dropbtn");

    btn.addEventListener("click", (e) => {

        e.stopPropagation();

        // закриваємо інші
        dropdowns.forEach(d => {
            if (d !== dropdown) {
                d.classList.remove("active");
            }
        });

        dropdown.classList.toggle("active");
    });
});

// клік поза
document.addEventListener("click", () => {
    dropdowns.forEach(dropdown => {
        dropdown.classList.remove("active");
    });
});

// ================= LOGIN =================

const loginBtn = document.querySelector(".login-btn");

if (loginBtn) {

    loginBtn.addEventListener("click", () => {

        const emailInput = document.querySelector("#loginModal input[type='email']");
        const passwordInput = document.querySelector("#loginModal input[type='password']");

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        const users = JSON.parse(localStorage.getItem("users")) || [];

        const foundUser = users.find(user => user.email === email);

        // ❌ нема
        if (!foundUser) {
            showToast("Акаунт не знайдено", "error");
            return;
        }

        // ❌ пароль
        if (foundUser.password !== password) {
            showToast("Неправильний пароль", "error");
            return;
        }

        // ✅ успіх
        showToast("Вхід успішний");

        localStorage.setItem("currentUser", JSON.stringify(foundUser));

        const modal = document.getElementById("loginModal");
        modal.classList.remove("show");
        setTimeout(() => (modal.style.display = "none"), 300);

        updateUI();
    });
}

// ================= UI =================

function updateUI() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (currentUser) {
        loginButton.style.display = "none";
        userMenu.style.display = "block";
    } else {
        loginButton.style.display = "block";
        userMenu.style.display = "none";
    }
}

// меню юзера
avatar.addEventListener("click", (e) => {
    e.stopPropagation();
    userMenu.classList.toggle("active");
});

document.addEventListener("click", () => {
    userMenu.classList.remove("active");
});

// ================= LOAD =================

window.addEventListener("DOMContentLoaded", () => {

    items[0].click();

    image.classList.add("show");
    text.classList.add("show");

    updateUI();
});

// ================= PROFILE =================

const logoutBtn = document.querySelector(".logout-btn");
const profileBtn = document.querySelector(".profile-btn");

const profileModal = document.getElementById("profileModal");
const profileClose = document.querySelector(".profile-close");

// відкриття профілю
profileBtn.addEventListener("click", () => {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        showToast("Користувач не знайдений", "error");
        return;
    }

    // вставляємо дані
    document.getElementById("profileName").textContent = currentUser.name;
    document.getElementById("profileSurname").textContent = currentUser.surname;
    document.getElementById("profilePhone").textContent = currentUser.phone;
    document.getElementById("profileEmail").textContent = currentUser.email;

    // показ
    profileModal.style.display = "block";
    setTimeout(() => profileModal.classList.add("show"), 10);
});

// закриття
profileClose.addEventListener("click", () => {
    profileModal.classList.remove("show");
    setTimeout(() => (profileModal.style.display = "none"), 300);
});

// вихід
logoutBtn.addEventListener("click", () => {

    localStorage.removeItem("currentUser");

    updateUI();

    showToast("Ви вийшли з акаунту 👋");
});

// ================= SCROLL =================

const contactButtons = document.querySelectorAll(".scroll-to-contact");

contactButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// FAQ
document.querySelectorAll(".scroll-to-faq").forEach(btn => {
    btn.addEventListener("click", () => {
        document.getElementById("faq").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ================= TV SECTION =================

const items = document.querySelectorAll(".tv-item");
const image = document.getElementById("mainImage");
const text = document.getElementById("mainText");

// кнопки всередині тексту
text.addEventListener("click", (e) => {

    if (e.target.classList.contains("ka-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-tehnika-dlia-kuhni.html";
    }

    if (e.target.classList.contains("lh-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-krupnaya-bitovaya-tehnika.html";
    }

    if (e.target.classList.contains("lc-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-stirka-glazhka.html";
    }

    if (e.target.classList.contains("tv-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-televizori-audiotehnika.html";
    }
});

// перемикання блоків
items.forEach((item, index) => {

    item.addEventListener("click", () => {

        items.forEach(i => i.classList.remove("active"));
        item.classList.add("active");

        image.classList.add("fade");
        text.classList.add("fade");

        setTimeout(() => {

            if (index === 0) {
                image.src = "Foto/51c7a1ebebaebadaa6f4e9eb212cf60a.jpg";
                text.innerHTML = `
                    <h3>Блендери та міксери</h3>
                    <p>Готуйте смузі, супи та десерти швидко й легко. Вибір для будь-якої кухні.</p>
                    <h3>Мікрохвильовки</h3>
                    <p>Швидко, смачно, просто. Розігрівайте та готуйте страви за лічені хвилини.</p>
                    <h3>Кавоварки</h3>
                    <p>Аромат, що пробуджує. Насолоджуйтесь ідеальною кавою щодня, як у кав’ярні.</p>
                    <button class="ka-btn">Детальніше</button>
                `;
            }

            if (index === 1) {
                image.src = "Foto/756366331891397.jpg";
                text.innerHTML = `
                    <h3>Холодильники</h3>
                    <p>Зберігайте продукти свіжими довше. Різні моделі для будь-яких потреб.</p>
                    <h3>Плити</h3>
                    <p>Точність нагріву, легкість у приготуванні. Готуйте з натхненням і комфортом.</p>
                    <h3>Посудомийки</h3>
                    <p>Чистий посуд без зусиль. Економія часу й води — для вашого комфорту.</p>
                    <button class="lh-btn">Детальніше</button>
                `;
            }

            if (index === 2) {
                image.src = "Foto/20890598_Bosch_PLC_Washing-machine_buying-guide_2400x1352.webp";
                text.innerHTML = `
                    <h3>Пральні машини</h3>
                    <p>Якісне прання без зайвих зусиль. Економія води та електроенергії.</p>
                    <h3>Праски</h3>
                    <p>Ідеальна гладкість без зусиль. Ваш одяг завжди бездоганний і свіжий.</p>
                    <h3>Кондиціонери</h3>
                    <p>Комфорт у будь-яку пору року. Свіже повітря й приємна прохолода вдома.</p>
                    <h3>Очищувачі повітря</h3>
                    <p>Дихайте на повні груди. Чисте, свіже повітря для здоров’я всієї родини.</p>
                    <button class="lc-btn">Детальніше</button>
                `;
            }

            if (index === 3) {
                image.src = "Foto/1660319193-5547.jfif";
                text.innerHTML = `
                    <h3>Смарт телевізори</h3>
                    <p>Яскрава картинка, сучасні функції. Дивіться улюблені фільми з комфортом.</p>
                    <h3>Проєктори</h3>
                    <p>Великий екран, кіношна атмосфера. Перетворіть будь-яку стіну на домашній кінотеатр.</p>
                    <h3>Аксесуари для домашнього кінотеатру</h3>
                    <p>Звук, світло, зручність. Створіть справжній ефект присутності у власній вітальні.</p>
                    <button class="tv-btn">Детальніше</button>
                `;
            }

            image.classList.remove("fade");
            text.classList.remove("fade");

        }, 300);
    });
});

// ================= CONTACT FORM =================

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const formData = new FormData(contactForm);

    fetch("send.php", {
        method: "POST",
        body: formData
    })
        .then(res => res.text())
        .then(data => {

            if (data === "success") {
                showToast("Повідомлення відправлено ✅");
                contactForm.reset();
            } else {
                showToast("Помилка: " + data, "error");
            }
        })
        .catch(() => {
            showToast("Сервер не відповідає ❌", "error");
        });
});