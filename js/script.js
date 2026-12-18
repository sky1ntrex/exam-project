
const show = document.querySelector("#show");
const password = document.querySelector("#password");
const repeat = document.querySelector("#repeat");

if (show) {
  show.addEventListener("click", function () {
    if (password.type === "password") {
      password.type = "text";
      show.textContent = "Скрыть пароль";
    } else {
      password.type = "password";
      show.textContent = "Показать пароль";
    }
    if (repeat) {
      repeat.type = password.type;
    }
  });
}

if (repeat) {
  function checkPasswords() {
    if (password.value !== repeat.value) {
      repeat.setCustomValidity("Пароли не совпадают");
    } else {
      repeat.setCustomValidity(""); // Снимаем ошибку.
    }
  }

  password.addEventListener("input", checkPasswords);
  repeat.addEventListener("input", checkPasswords);
}

const lessons = document.querySelectorAll(".done");
const bar = document.querySelector("progress");
const count = document.querySelector("#count");

function updateProgress() {
  const completed = document.querySelectorAll(".done:checked").length;
  bar.max = lessons.length;
  bar.value = completed;
  count.textContent = "Пройдено " + completed + " из " + lessons.length;
}

if (bar) {
  updateProgress();
  for (const lesson of lessons) {
    lesson.addEventListener("change", updateProgress);
  }
}

