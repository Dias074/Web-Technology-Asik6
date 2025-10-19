// ============================
// Assignment 6 — JavaScript + DOM + Events
// ============================

// --- Task 0: Имя и группа ---
const studentName = "Dias"; 
const studentGroup = "SE-2435";

console.log("Student:", studentName);
console.log("Group:", studentGroup);

window.addEventListener("DOMContentLoaded", () => {
  alert(`Hello, ${studentName} from ${studentGroup}!`);
});

// --- Task 1: Переменные и операторы ---
(function variablesDemo() {
  const price = 100;
  const tax = 0.12;
  const total = price + price * tax;
  console.log("=== Task 1 ===");
  console.log("Price:", price, "Tax:", tax, "Total:", total);
})();

// --- Task 2: Изменение контента ---
document.addEventListener("DOMContentLoaded", () => {
  const heroTitle = document.querySelector("h1");
  if (heroTitle) {
    const btn = document.createElement("button");
    btn.textContent = "Change Title";
    btn.className = "btn btn-warning ms-2";
    heroTitle.after(btn);

    btn.addEventListener("click", () => {
      heroTitle.textContent = "Welcome to McDonald's!";
    });
  }
});

// --- Task 3: Изменение стиля ---
document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".card-row");
  if (section) {
    const btnStyle = document.createElement("button");
    btnStyle.textContent = "Change Background";
    btnStyle.className = "btn btn-success my-3";
    section.before(btnStyle);

    let toggled = false;
    btnStyle.addEventListener("click", () => {
      toggled = !toggled;
      section.style.backgroundColor = toggled ? "#ffeaa7" : "";
    });
  }
});

// --- Task 4: Добавление и удаление элементов ---
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.querySelector("#gallery .row");
  if (gallery) {
    const addBtn = document.createElement("button");
    const remBtn = document.createElement("button");
    addBtn.textContent = "Add New Item";
    remBtn.textContent = "Remove Last Item";
    addBtn.className = "btn btn-outline-primary me-2";
    remBtn.className = "btn btn-outline-danger";
    gallery.before(addBtn, remBtn);

    addBtn.addEventListener("click", () => {
      const newDiv = document.createElement("div");
      newDiv.className = "col-lg-4 col-md-6 mb-4";
      newDiv.innerHTML = `
        <div class="gallery-item">
          <img src="images/icecream.jpg" alt="New" class="img-fluid">
        </div>`;
      gallery.appendChild(newDiv);
    });

    remBtn.addEventListener("click", () => {
      if (gallery.lastElementChild)
        gallery.removeChild(gallery.lastElementChild);
    });
  }
});

// --- Task 5: События мыши ---
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card-custom");
  cards.forEach(card => {
    card.addEventListener("mouseover", () => {
      card.style.backgroundColor = "#fff0f0";
    });
    card.addEventListener("mouseout", () => {
      card.style.backgroundColor = "white";
    });
  });
});

// --- Task 6: События клавиатуры ---
document.addEventListener("DOMContentLoaded", () => {
  const contact = document.querySelector("#contact form");
  if (contact) {
    const liveDisplay = document.createElement("p");
    liveDisplay.innerHTML = 'Typing: <span id="typed"></span>';
    contact.before(liveDisplay);

    document.addEventListener("keyup", e => {
      document.getElementById("typed").textContent = e.key === " " ? "␣" : e.key;
    });
  }
});

// --- Task 7: Валидация форм (Contact + Register) ---
function validateForm(form) {
  let valid = true;
  form.querySelectorAll("input[required], textarea[required], select[required]").forEach(el => {
    if (!el.value.trim()) {
      el.classList.add("is-invalid");
      valid = false;
    } else {
      el.classList.remove("is-invalid");
      el.classList.add("is-valid");
    }
  });
  return valid;
}

document.addEventListener("submit", e => {
  const form = e.target;
  if (!validateForm(form)) {
    e.preventDefault();
  } else {
    alert("Form submitted successfully!");
  }
});

// --- Task 8: Мини-проект — To-Do List ---
document.addEventListener("DOMContentLoaded", () => {
  const container = document.createElement("section");
  container.className = "container my-5";
  container.innerHTML = `
    <h2 class="text-center">To-Do List</h2>
    <div class="input-group mb-3">
      <input type="text" id="taskInput" class="form-control" placeholder="New task...">
      <button class="btn btn-danger" id="addTask">Add</button>
    </div>
    <ul id="taskList" class="list-group"></ul>
  `;
  document.body.appendChild(container);

  const input = container.querySelector("#taskInput");
  const addBtn = container.querySelector("#addTask");
  const list = container.querySelector("#taskList");

  function render() {
    list.innerHTML = "";
    tasks.forEach((t, i) => {
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span class="${t.done ? 'text-decoration-line-through' : ''}">${t.text}</span>
        <div>
          <button class="btn btn-sm btn-success me-2" data-action="done">✔</button>
          <button class="btn btn-sm btn-outline-danger" data-action="del">✖</button>
        </div>`;
      li.addEventListener("click", e => {
        const action = e.target.dataset.action;
        if (action === "done") tasks[i].done = !tasks[i].done;
        if (action === "del") tasks.splice(i, 1);
        render();
      });
      list.appendChild(li);
    });
  }

  const tasks = [];
  addBtn.addEventListener("click", () => {
    const text = input.value.trim();
    if (text) {
      tasks.push({ text, done: false });
      input.value = "";
      render();
    }
  });
});
