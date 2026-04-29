// модальні вікна і меню користувача

const loginModal = document.getElementById("loginModal");
const loginOpenBtn = document.querySelector(".login-button");
const loginCloseBtn = document.querySelector(".close");

// меню біля аватарки
const userMenuBox = document.querySelector(".user-menu");
const userAvatarBtn = document.querySelector(".user-avatar");

userAvatarBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    userMenuBox.classList.toggle("active");
});

document.addEventListener("click", () => {
    userMenuBox.classList.remove("active");
});

const mainLoginButton = document.querySelector(".login-button");

// відкриваю вікно входу
loginOpenBtn.addEventListener("click", () => {
    loginModal.style.display = "block";
    setTimeout(() => loginModal.classList.add("show"), 10);
});

// закриття логіну
loginCloseBtn.addEventListener("click", () => {
    loginModal.classList.remove("show");
    setTimeout(() => (loginModal.style.display = "none"), 300);
});


// реєстрація

const regModal = document.getElementById("registerModal");
const openRegBtn = document.querySelector(".register-open");
const closeRegBtn = document.querySelector(".register-close");

// перехід з логіну на реєстрацію
openRegBtn.addEventListener("click", () => {
    loginModal.classList.remove("show");
    setTimeout(() => (loginModal.style.display = "none"), 300);

    regModal.style.display = "block";
    setTimeout(() => regModal.classList.add("show"), 10);
});

// закриваю реєстрацію
closeRegBtn.addEventListener("click", () => {
    regModal.classList.remove("show");
    setTimeout(() => (regModal.style.display = "none"), 300);
});

const regSubmitBtn = document.querySelector(".register-submit");


// перевірка форми реєстрації

let wasRegisterClicked = false;

function checkRegisterForm() {
    const regName = document.getElementById("name").value.trim();
    const regSurname = document.getElementById("surname").value.trim();
    const regPhone = document.getElementById("phone").value.trim();
    const regEmail = document.getElementById("email").value.trim();
    const regPassword = document.getElementById("password").value;
    const regPasswordRepeat = document.getElementById("confirmPassword").value;

    const nameErr = document.getElementById("nameError");
    const surnameErr = document.getElementById("surnameError");
    const phoneErr = document.getElementById("phoneError");
    const emailErr = document.getElementById("emailError");
    const passErr = document.getElementById("passwordError");
    const confirmErr = document.getElementById("confirmError");

    [
        nameErr,
        surnameErr,
        phoneErr,
        emailErr,
        passErr,
        confirmErr
    ].forEach(item => item.style.display = "none");

    let formOk = true;

    if (!regName) {
        nameErr.textContent = "Заповніть поле";
        nameErr.style.display = "block";
        formOk = false;
    }

    if (!regSurname) {
        surnameErr.textContent = "Заповніть поле";
        surnameErr.style.display = "block";
        formOk = false;
    }

    if (!regPhone) {
        phoneErr.textContent = "Заповніть поле";
        phoneErr.style.display = "block";
        formOk = false;
    }

    if (!regEmail) {
        emailErr.textContent = "Заповніть поле";
        emailErr.style.display = "block";
        formOk = false;
    }

    if (!regPassword) {
        passErr.textContent = "Заповніть поле";
        passErr.style.display = "block";
        formOk = false;
    }

    if (!regPasswordRepeat) {
        confirmErr.textContent = "Заповніть поле";
        confirmErr.style.display = "block";
        formOk = false;
    }

    const onlyLetters = /^[А-Яа-яІіЇїЄєҐґA-Za-z]+$/;

    if (regName && !onlyLetters.test(regName)) {
        nameErr.textContent = "Тільки букви";
        nameErr.style.display = "block";
        formOk = false;
    }

    if (regSurname && !onlyLetters.test(regSurname)) {
        surnameErr.textContent = "Тільки букви";
        surnameErr.style.display = "block";
        formOk = false;
    }

    if (regPhone && !/^[0-9]+$/.test(regPhone)) {
        phoneErr.textContent = "Тільки цифри";
        phoneErr.style.display = "block";
        formOk = false;
    } else if (regPhone && regPhone.length < 10) {
        phoneErr.textContent = "Мінімум 10 цифр";
        phoneErr.style.display = "block";
        formOk = false;
    }

    const mailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const cyrillicRegex = /[а-яА-ЯёЁіІїЇєЄ]/;

    if (regEmail && cyrillicRegex.test(regEmail)) {
        emailErr.textContent = "Тільки латиниця";
        emailErr.style.display = "block";
        formOk = false;
    } else if (regEmail && !regEmail.includes("@")) {
        emailErr.textContent = "Потрібен знак @";
        emailErr.style.display = "block";
        formOk = false;
    } else if (regEmail && !regEmail.includes(".")) {
        emailErr.textContent = "Потрібен домен (.com)";
        emailErr.style.display = "block";
        formOk = false;
    } else if (regEmail && !mailRegex.test(regEmail)) {
        emailErr.textContent = "Невірний формат";
        emailErr.style.display = "block";
        formOk = false;
    }

    if (regPassword && regPassword.length < 6) {
        passErr.textContent = "Мінімум 6 символів";
        passErr.style.display = "block";
        formOk = false;
    }

    if (regPassword && regPasswordRepeat && regPassword !== regPasswordRepeat) {
        confirmErr.textContent = "Паролі не співпадають";
        confirmErr.style.display = "block";
        formOk = false;
    }

    return formOk;
}


// маленьке повідомлення зверху/знизу

function showToast(message, type = "success") {
    const toastBox = document.createElement("div");
    toastBox.className = "success-toast";

    if (type === "error") {
        toastBox.classList.add("error");
    }

    toastBox.textContent = message;
    document.body.appendChild(toastBox);

    setTimeout(() => toastBox.classList.add("show"), 10);

    setTimeout(() => {
        toastBox.classList.remove("show");
        setTimeout(() => toastBox.remove(), 300);
    }, 3000);
}

// відправка реєстрації

regSubmitBtn.addEventListener("click", () => {
    wasRegisterClicked = true;

    if (!checkRegisterForm()) return;

    const regName = document.getElementById("name").value.trim();
    const regSurname = document.getElementById("surname").value.trim();
    const regPhone = document.getElementById("phone").value.trim();
    const regEmail = document.getElementById("email").value.trim();
    const regPassword = document.getElementById("password").value;

    const userForSave = {
        name: regName,
        surname: regSurname,
        phone: regPhone,
        email: regEmail,
        password: regPassword
    };

    fetch("register.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userForSave)
    })
    .then(response => response.text())
    .then(answer => {
        if (answer === "exists") {
            const emailErr = document.getElementById("emailError");
            emailErr.textContent = "Цей email вже зареєстрований";
            emailErr.style.display = "block";
            return;
        }

        if (answer === "success") {
            document.getElementById("name").value = "";
            document.getElementById("surname").value = "";
            document.getElementById("phone").value = "";
            document.getElementById("email").value = "";
            document.getElementById("password").value = "";
            document.getElementById("confirmPassword").value = "";

            regModal.classList.remove("show");
            setTimeout(() => (regModal.style.display = "none"), 300);

            showToast("Акаунт створено ✅ Увійдіть у нього");
        }
    })
    .catch(() => {
        showToast("Сервер не відповідає ❌", "error");
    });
});


// переходи по кнопках

const allCategoriesBtn = document.querySelector(".btn-primary");
const salePageBtn = document.querySelector(".sale-btn");

allCategoriesBtn.addEventListener("click", () => {
    window.location.href = "https://www.foxtrot.com.ua/uk/home/allcategories";
});

salePageBtn.addEventListener("click", () => {
    window.location.href = "https://www.foxtrot.com.ua/uk/actions?active=active";
});


// перевірка полів після першої спроби реєстрації

const regInputs = document.querySelectorAll("#registerModal input");

regInputs.forEach(inputItem => {
    inputItem.addEventListener("input", () => {
        if (!wasRegisterClicked) return;
        checkRegisterForm();
    });
});


// випадаючі меню в навігації

const siteDropdowns = document.querySelectorAll(".dropdown");

siteDropdowns.forEach(dropItem => {
    const dropButton = dropItem.querySelector(".dropbtn");

    dropButton.addEventListener("click", (event) => {
        event.stopPropagation();

        siteDropdowns.forEach(otherDrop => {
            if (otherDrop !== dropItem) {
                otherDrop.classList.remove("active");
            }
        });

        dropItem.classList.toggle("active");
    });
});

document.addEventListener("click", () => {
    siteDropdowns.forEach(dropItem => {
        dropItem.classList.remove("active");
    });
});

// вхід в акаунт

const loginSubmitBtn = document.querySelector(".login-btn");

loginSubmitBtn.addEventListener("click", () => {
    const loginEmail = document.querySelector("#loginModal input[type='email']").value.trim();
    const loginPass = document.querySelector("#loginModal input[type='password']").value;

    fetch("login.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: loginEmail,
            password: loginPass
        }),
        credentials: "include"
    })
    .then(response => response.json())
    .then(answer => {
        if (answer.status === "not_found") {
            showToast("Акаунт не знайдено", "error");
            return;
        }

        if (answer.status === "wrong_password") {
            showToast("Неправильний пароль", "error");
            return;
        }

        if (answer.status === "success") {
            showToast("Вхід успішний");

            loginModal.classList.remove("show");
            setTimeout(() => (loginModal.style.display = "none"), 300);

            refreshUserBlock();
        }
    })
    .catch(() => {
        showToast("Сервер не відповідає ❌", "error");
    });
});


// оновлення шапки після входу/виходу

function refreshUserBlock() {
    fetch("check_auth.php", {
        credentials: "include"
    })
    .then(response => response.json())
    .then(answer => {
        if (answer.status === "no_auth") {
            mainLoginButton.style.display = "block";
            userMenuBox.style.display = "none";
            return;
        }

        mainLoginButton.style.display = "none";
        userMenuBox.style.display = "block";

        document.getElementById("profileName").textContent = answer.user.name;
        document.getElementById("profileSurname").textContent = answer.user.surname;
        document.getElementById("profilePhone").textContent = answer.user.phone;
        document.getElementById("profileEmail").textContent = answer.user.email;
    });
}


// профіль користувача

const logoutButton = document.querySelector(".logout-btn");
const profileOpenBtn = document.querySelector(".profile-btn");

const profileModalBox = document.getElementById("profileModal");
const profileCloseBtn = document.querySelector(".profile-close");

// відкриваю профіль і ще раз підтягую дані з сесії
profileOpenBtn.addEventListener("click", () => {
    fetch("check_auth.php", {
        credentials: "include"
    })
    .then(response => response.json())
    .then(answer => {
        if (answer.status === "no_auth") {
            showToast("Користувач не знайдений", "error");
            return;
        }

        document.getElementById("profileName").textContent = answer.user.name;
        document.getElementById("profileSurname").textContent = answer.user.surname;
        document.getElementById("profilePhone").textContent = answer.user.phone;
        document.getElementById("profileEmail").textContent = answer.user.email;

        profileModalBox.style.display = "block";
        setTimeout(() => profileModalBox.classList.add("show"), 10);
    });
});

// закриваю профіль
profileCloseBtn.addEventListener("click", () => {
    profileModalBox.classList.remove("show");
    setTimeout(() => (profileModalBox.style.display = "none"), 300);
});

// вихід з акаунта
logoutButton.addEventListener("click", () => {
    fetch("logout.php")
        .then(() => {
            refreshUserBlock();
            showToast("Ви вийшли 👋");
        });
});


// запуск після завантаження сторінки

window.addEventListener("DOMContentLoaded", () => {
    categoryItems[0].click();
    categoryImage.classList.add("show");
    categoryText.classList.add("show");

    refreshUserBlock();
});

// прокрутка до контактів і FAQ

const contactScrollBtns = document.querySelectorAll(".scroll-to-contact");

contactScrollBtns.forEach(btnItem => {
    btnItem.addEventListener("click", () => {
        document.getElementById("contact").scrollIntoView({
            behavior: "smooth"
        });
    });
});

document.querySelectorAll(".scroll-to-faq").forEach(btnItem => {
    btnItem.addEventListener("click", () => {
        document.getElementById("faq").scrollIntoView({
            behavior: "smooth"
        });
    });
});


// блок з категоріями техніки

const categoryItems = document.querySelectorAll(".tv-item");
const categoryImage = document.getElementById("mainImage");
const categoryText = document.getElementById("mainText");

// кнопки всередині текстового блоку категорій
categoryText.addEventListener("click", (event) => {
    if (event.target.classList.contains("ka-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-tehnika-dlia-kuhni.html";
    }

    if (event.target.classList.contains("lh-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-krupnaya-bitovaya-tehnika.html";
    }

    if (event.target.classList.contains("lc-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-stirka-glazhka.html";
    }

    if (event.target.classList.contains("tv-btn")) {
        window.location.href = "https://www.foxtrot.com.ua/uk/portal-televizori-audiotehnika.html";
    }
});

categoryItems.forEach((categoryItem, index) => {
    categoryItem.addEventListener("click", () => {
        categoryItems.forEach(item => item.classList.remove("active"));
        categoryItem.classList.add("active");

        categoryImage.classList.add("fade");
        categoryText.classList.add("fade");

        setTimeout(() => {
            switch (index) {
                case 0:
                    categoryImage.src = "Foto/51c7a1ebebaebadaa6f4e9eb212cf60a.jpg";
                    categoryText.innerHTML = `
                        <h3>Блендери та міксери</h3>
                        <p>Готуйте смузі, супи та десерти швидко й легко. Вибір для будь-якої кухні.</p>
                        <h3>Мікрохвильовки</h3>
                        <p>Швидко, смачно, просто. Розігрівайте та готуйте страви за лічені хвилини.</p>
                        <h3>Кавоварки</h3>
                        <p>Аромат, що пробуджує. Насолоджуйтесь ідеальною кавою щодня, як у кав’ярні.</p>
                        <button class="ka-btn">Детальніше</button>
                    `;
                    break;

                case 1:
                    categoryImage.src = "Foto/756366331891397.jpg";
                    categoryText.innerHTML = `
                        <h3>Холодильники</h3>
                        <p>Зберігайте продукти свіжими довше. Різні моделі для будь-яких потреб.</p>
                        <h3>Плити</h3>
                        <p>Точність нагріву, легкість у приготуванні. Готуйте з натхненням і комфортом.</p>
                        <h3>Посудомийки</h3>
                        <p>Чистий посуд без зусиль. Економія часу й води — для вашого комфорту.</p>
                        <button class="lh-btn">Детальніше</button>
                    `;
                    break;

                case 2:
                    categoryImage.src = "Foto/20890598_Bosch_PLC_Washing-machine_buying-guide_2400x1352.webp";
                    categoryText.innerHTML = `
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
                    break;

                case 3:
                    categoryImage.src = "Foto/1660319193-5547.jfif";
                    categoryText.innerHTML = `
                        <h3>Смарт телевізори</h3>
                        <p>Яскрава картинка, сучасні функції. Дивіться улюблені фільми з комфортом.</p>
                        <h3>Проєктори</h3>
                        <p>Великий екран, кіношна атмосфера. Перетворіть будь-яку стіну на домашній кінотеатр.</p>
                        <h3>Аксесуари для домашнього кінотеатру</h3>
                        <p>Звук, світло, зручність. Створіть справжній ефект присутності у власній вітальні.</p>
                        <button class="tv-btn">Детальніше</button>
                    `;
                    break;
            }

            categoryImage.classList.remove("fade");
            categoryText.classList.remove("fade");
        }, 300);
    });
});


// форма контактів

const feedbackForm = document.querySelector(".contact-form");

feedbackForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const contactName = feedbackForm.querySelector("[name='first_name']").value.trim();
    const contactSurname = feedbackForm.querySelector("[name='last_name']").value.trim();
    const contactEmail = feedbackForm.querySelector("[name='email']").value.trim();
    const contactPhone = feedbackForm.querySelector("[name='phone']").value.trim();
    const contactMessage = feedbackForm.querySelector("[name='message']").value.trim();

    const contactNameErr = document.getElementById("firstNameError");
    const contactSurnameErr = document.getElementById("lastNameError");
    const contactEmailErr = document.getElementById("contactEmailError");
    const contactPhoneErr = document.getElementById("contactPhoneError");
    const contactMessageErr = document.getElementById("messageError");

    // перед новою перевіркою прибираю старі помилки
    [
        contactNameErr,
        contactSurnameErr,
        contactEmailErr,
        contactPhoneErr,
        contactMessageErr
    ].forEach(item => item.style.display = "none");

    let contactFormOk = true;

    const personNameRegex = /^[А-Яа-яІіЇїЄєҐґA-Za-z]+$/;

    if (contactName === "") {
        contactNameErr.textContent = "Заповніть поле";
        contactNameErr.style.display = "block";
        contactFormOk = false;
    } else if (!personNameRegex.test(contactName)) {
        contactNameErr.textContent = "Тільки букви без пробілів";
        contactNameErr.style.display = "block";
        contactFormOk = false;
    }

    if (contactSurname === "") {
        contactSurnameErr.textContent = "Заповніть поле";
        contactSurnameErr.style.display = "block";
        contactFormOk = false;
    } else if (!personNameRegex.test(contactSurname)) {
        contactSurnameErr.textContent = "Тільки букви без пробілів";
        contactSurnameErr.style.display = "block";
        contactFormOk = false;
    }

    const contactEmailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const hasUaLetters = /[а-яА-ЯёЁіІїЇєЄ]/;

    if (contactEmail === "") {
        contactEmailErr.textContent = "Заповніть поле";
        contactFormOk = false;
    } else if (hasUaLetters.test(contactEmail)) {
        contactEmailErr.textContent = "Тільки латиниця";
        contactFormOk = false;
    } else if (!contactEmail.includes("@")) {
        contactEmailErr.textContent = "Потрібен знак @";
        contactFormOk = false;
    } else if (!contactEmail.includes(".")) {
        contactEmailErr.textContent = "Потрібен домен (.com)";
        contactFormOk = false;
    } else if (!contactEmailRegex.test(contactEmail)) {
        contactEmailErr.textContent = "Невірний формат";
        contactFormOk = false;
    }

    if (!contactFormOk && contactEmailErr.textContent) {
        contactEmailErr.style.display = "block";
    }

    if (contactPhone === "") {
        contactPhoneErr.textContent = "Заповніть поле";
        contactPhoneErr.style.display = "block";
        contactFormOk = false;
    } else if (!/^[0-9]+$/.test(contactPhone)) {
        contactPhoneErr.textContent = "Тільки цифри";
        contactPhoneErr.style.display = "block";
        contactFormOk = false;
    } else if (contactPhone.length < 10) {
        contactPhoneErr.textContent = "Мінімум 10 цифр";
        contactPhoneErr.style.display = "block";
        contactFormOk = false;
    }

    if (contactMessage === "") {
        contactMessageErr.textContent = "Введіть повідомлення";
        contactMessageErr.style.display = "block";
        contactFormOk = false;
    }

    if (!contactFormOk) return;

    const feedbackData = new FormData(feedbackForm);

    fetch("send.php", {
        method: "POST",
        body: feedbackData
    })
    .then(response => response.text())
    .then(answer => {
        if (answer === "success") {
            showToast("Повідомлення відправлено ✅");
            feedbackForm.reset();
        } else {
            showToast("Помилка: " + answer, "error");
        }
    })
    .catch(() => {
        showToast("Сервер не відповідає ❌", "error");
    });
});