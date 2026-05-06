let employees = [];
let nextId = 1;

function showMsg(type, text) {
  const box = document.getElementById("msg-box");
  box.className = "msg " + type;
  box.textContent = text;
  clearTimeout(box._t);

  if (type === "error") {
    box._t = setTimeout(() => {
      box.className = "msg hidden";
      box.textContent = "\u00a0";
    }, 4000);
  }
}

function clearMsg() {
  const box = document.getElementById("msg-box");
  box.className = "msg hidden";
  box.textContent = "\u00a0";
}

function render() {
  const list = document.getElementById("emp-list");

  if (employees.length === 0) {
    list.innerHTML = '<p class="empty-text">You have 0 Employees.</p>';
    return;
  }

  list.innerHTML = employees
    .map(
      (emp, i) => `
      <div class="emp-row" id="emp-${emp.id}">
        <div class="emp-info-box">
          <span class="emp-num">${i + 1}.</span>
          <span class="emp-field">Name : ${emp.name}</span>
          <span class="emp-field">Profession: ${emp.profession}</span>
          <span class="emp-field">Age:${emp.age}</span>
        </div>
        <button class="btn-delete" onclick="deleteEmployee(${emp.id})">Delete User</button>
      </div>
    `,
    )
    .join("");
}

function addEmployee() {
  const nameEl = document.getElementById("inp-name");
  const profEl = document.getElementById("inp-profession");
  const ageEl = document.getElementById("inp-age");

  const name = nameEl.value.trim();
  const profession = profEl.value.trim();
  const age = ageEl.value.trim();

  if (!name || !profession || !age) {
    showMsg(
      "error",
      "Error : Please Make sure All the fields are filled before adding in an employee !",
    );
    return;
  }

  const emp = { id: nextId++, name, profession, age: parseInt(age) };
  employees.push(emp);

  nameEl.value = "";
  profEl.value = "";
  ageEl.value = "";

  render();
  showMsg("success", "Success : Employee Added!");

  console.log("Employees array:", employees);
}

function deleteEmployee(id) {
  employees = employees.filter((e) => e.id !== id);
  render();
  clearMsg();
  console.log("Employees array after delete:", employees);
}

render();
