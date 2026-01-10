let AdYearDrop, branchDiv;

function head() {
  let head = document.getElementById("head");
  head.setAttribute("class", "d-flex justify-content-space-around bg-dark");

  let Name = document.createElement("div");
  Name.setAttribute("class", "name");
  Name.innerHTML = `<h2>Student Details</h2>`;

  let sDiv = document.createElement("div");
  sDiv.setAttribute("class", "seCont");
  let search = document.createElement("input");
  search.setAttribute("class", "sbar");
  search.setAttribute("placeholder", "Enter Student Name| Roll No ");
  let sbtn = document.createElement("button");
  sbtn.setAttribute("class", "but");
  sbtn.innerHTML = `<h4 class="Stext">Search</h4>`;
  // run search on button click
  sbtn.addEventListener("click", searchStudents);
  sDiv.appendChild(search);
  sDiv.appendChild(sbtn);

  let option = document.createElement("div");
  option.setAttribute(
    "class",
    "d-flex justify-content-around align-items-center opDiv"
  );
  let signIn = document.createElement("small");
  signIn.setAttribute("class", " bg-white opt ");
  signIn.innerHTML = `<p class="inner"><i class="bi bi-plus-circle"> Add </i></p>`;
  signIn.addEventListener("click", function () {
    Register();
  });

  // let signUp=document.createElement("small");
  // signUp.setAttribute("class"," bg-white opt");
  // signUp.innerHTML=`<p class="inner"><i class="bi bi-trash3"> Delete </i></p>`;
  // signUp.addEventListener("click",function(){Signup();});

  option.appendChild(signIn);
  // option.appendChild(signUp);

  head.appendChild(Name);
  head.appendChild(sDiv);
  head.appendChild(option);
}
function card(data) {
  let main = document.getElementById("main");
  // make sure we replace existing content when rendering the list
  main.innerHTML = '';

  let filterDiv = document.createElement("div");
  filterDiv.setAttribute("class", "d-flex fil");

  AdYearDrop = document.createElement("select");
  AdYearDrop.setAttribute("class", "dropdown");
  AdYearDrop.setAttribute("id", "dr1");
  AdYearDrop.addEventListener("change", filtering);

  let def = document.createElement("option");
  def.value = "Select Year";
  def.innerText = "Select Year";
  AdYearDrop.appendChild(def);

  for (let i = 2000; i <= 2026; i++) {
    const option = document.createElement("option");
    option.value = i;
    option.innerText = i;
    AdYearDrop.appendChild(option);
  }
  filterDiv.appendChild(AdYearDrop);

  branchDiv = document.createElement("select");
  branchDiv.setAttribute("class", "dropdown");
  branchDiv.addEventListener("change", filtering);

  def = document.createElement("option");
  def.setAttribute("value", "disabled selected");
  def.innerText = "Select Course";
  branchDiv.appendChild(def);

  let branches = [
    "CS",
    "IT",
    "BBA",
    "B.Sc",
    "HR",
    "ME",
    "CV",
    "EC",
    "B.com",
    "LLB",
  ];
  branches.forEach((branch) => {
    const option = document.createElement("option");
    option.value = branch;
    option.textContent = branch;
    branchDiv.appendChild(option);
  });
  filterDiv.appendChild(branchDiv);

  let cardCont = document.createElement("div");
  cardCont.setAttribute("class", "cont");
  cardCont.id = "cardContainer";

  for (let stud of data) {
    let card = document.createElement("div");
    card.id = "card";
    card.setAttribute("class", " d-flex flex-column card");
    card.innerHTML = `
        <h5 class="hd">${"Name : " + stud.name}</h5>
        <p class="pr">${"Student Id : " + stud.id}</p>
        <p class="pr">${"Student Roll No : " + stud.rollNo}</p>
        <p class="pr">${"Student Branch : " + stud.branch}</p>
        <p class="pr">${"Addmission Year : " + stud.yearAdd}</p>
        `;

    let down = document.createElement("div");
    down.setAttribute("class", " d-flex down ");

    let edit = document.createElement("button");
    edit.setAttribute("class", "bg-warning  ed");
    edit.setAttribute(
      "style",
      "width:35%;border-radius:6px;height:39px;border:none;"
    );
    edit.innerText = "Edit";
    edit.addEventListener("click", function () {
      // let main=document.getElementById("main");
      main.innerText = " ";
      main.setAttribute("class", "d-flex flex-row");
      main.style.width = "100%";
      main.style.height = "533px";
      main.style.backgroundImage = "url('backdrop.jpg')";
      main.style.backgroundRepeat = "norepeat";
      main.style.backgroundSize = "cover";

      // let card=document.querySelector(".card");
      if (card) {
        card.style.backgroundColor = "rgba(255, 255, 255, 0.35)";
        card.style.fontWeight = "bolder";
        card.style.border = "none";
        card.style.boxShadow = "4px 4px 1px  rgba(86, 86, 86, 0.49)";
      }

      down.innerHTML = " ";
      //  edit.remove();
      let save = document.createElement("button");
      save.setAttribute("class", " bg-warning ");
      save.setAttribute(
        "style",
        "width:35%;border-radius:6px;height:39px;border:none;"
      );
      save.innerText = "Save";
      save.addEventListener("click", () => {

        let data = getData(); // all students from localStorage
        let upName = document.getElementById("upName").value;
        let upBr = document.getElementById("upBranch").value;
        let upAd = parseInt(document.getElementById("upAdmis").value);

        for (let i = 0; i < data.length; i++) {
          if (data[i].id === stud.id) {
            data[i].name = upName;
            data[i].branch = upBr;
            data[i].yearAdd = upAd;
            break;
          }
        }
        localStorage.setItem("student-list", JSON.stringify(data));
        console.log("Student data saved:", data);
        renderCards(getData());
        // show temporary success message
        let msg = document.getElementById("save-msg");
        if (!msg) {
          msg = document.createElement("div");
          msg.id = "save-msg";
          msg.style.color = "green";
          msg.style.marginTop = "8px";
          down.appendChild(msg);
        }
        msg.innerText = "Saved successfully";
        setTimeout(() => {
          if (msg) msg.innerText = "";
        }, 2000);
      });

      down.appendChild(save);
      // del.remove();

      let can = document.createElement("button");
      can.setAttribute("class", " bg-warning ");
      can.setAttribute(
        "style",
        "width:35%;border-radius:6px;height:39px;border:none;"
      );
      can.innerText = "Cancel";
      can.addEventListener("click", () => {
        location.reload();
      });
      down.appendChild(can);

      let editForm = document.createElement("form");
      editForm.setAttribute("class", "form-control fm");

      let Logo = document.createElement("h2");
      Logo.setAttribute(
        "style",
        "font-weight:bolder;text-align:center;margin-top:20px;"
      );
      Logo.innerText = "Update Details";

      let Nlab = document.createElement("p");
      Nlab.innerText = "Student Name";
      Nlab.setAttribute(
        "style",
        "margin-top:50px;padding:2px;text-align:start;margin-left:44px;margin-bottom:4px;font-weight:bolder"
      );

      let name = document.createElement("input");
      name.id = "upName";
      name.setAttribute(
        "style",
        "width:80%;margin-top:-20px;height:40px;border-radius:14px;box-shadow:2px 3px 2px grey;"
      );
      name.value = stud.name;
      name.type = "text";

      let Blab = document.createElement("p");
      Blab.innerText = "Student Branch";
      Blab.setAttribute(
        "style",
        "margin-top:30px;padding:2px;text-align:start;margin-left:44px;margin-bottom:4px;font-weight:bolder"
      );

      let branch = document.createElement("input");
      branch.id = "upBranch";
      branch.setAttribute(
        "style",
        "width:80%;margin-top:-20px;height:40px;border-radius:14px;box-shadow:2px 3px 2px grey;"
      );
      branch.placeholder = "Enter Updating Branch ";
      name.setAttribute("class", "branch");
      branch.value = stud.branch;
      branch.type = "text";

      let Alab = document.createElement("p");
      Alab.innerText = "Student Addmission Year";
      Alab.setAttribute(
        "style",
        "margin-top:30px;padding:2px;text-align:start;margin-left:44px;margin-bottom:4px;font-weight:bolder"
      );

      let admins = document.createElement("input");
      admins.id = "upAdmis";
      admins.setAttribute(
        "style",
        "width:80%;margin-top:-20px;height:40px;border-radius:14px;box-shadow:2px 3px 2px grey;"
      );
      admins.placeholder = "Enter Updating Addmission Year ";
      name.setAttribute("class", "year");
      admins.value = stud.yearAdd;
      admins.type = "text";

      editForm.appendChild(Logo);
      editForm.appendChild(Nlab);
      editForm.appendChild(name);
      editForm.appendChild(Blab);
      editForm.appendChild(branch);
      editForm.appendChild(Alab);
      editForm.appendChild(admins);

      main.appendChild(card);
      main.appendChild(editForm);
    });
    down.appendChild(edit);

    let del = document.createElement("button");
    del.setAttribute("class", " bg-warning del");
    del.setAttribute(
      "style",
      "width:35%;border-radius:6px;height:39px;border:none;"
    );
    del.innerText = "Delete";    del.addEventListener("click", () => {
      if (!confirm(`Delete ${stud.name} (${stud.id})?`)) return;
      const data = getData();
      const remaining = data.filter((s) => s.id !== stud.id);
      localStorage.setItem("student-list", JSON.stringify(remaining));
      console.log("Deleted student:", stud);
      // show temporary deletion message
      let dmsg = document.getElementById("del-msg");
      if (!dmsg) {
        dmsg = document.createElement("div");
        dmsg.id = "del-msg";
        dmsg.style.color = "red";
        dmsg.style.marginTop = "8px";
        down.appendChild(dmsg);
      }
      dmsg.innerText = "Deleted successfully";
      setTimeout(() => {
        if (dmsg) dmsg.innerText = "";
      }, 2000);
      // Remove card from DOM immediately and refresh the displayed list
      card.remove();
      renderCards(getData());
    });
    down.appendChild(del);

    card.appendChild(down);
    cardCont.appendChild(card);
  }
  // cardCont.appendChild(row);
  main.appendChild(filterDiv);
  main.appendChild(cardCont);
}

function filtering() {
  let check = getData();
  let AdMiss = AdYearDrop.value;
  let Br = branchDiv.value;

  let filtered = check.filter((student) => {
    let filAd = AdMiss === "Select Year" || student.yearAdd == AdMiss;
    let filBr = Br === "Select Course" || student.branch == Br;
    return filAd && filBr;
  });
  renderCards(filtered);
}

// Search triggered by Search button (no UI changes)
function searchStudents() {
  const qEl = document.querySelector('.sbar');
  if (!qEl) return;
  const q = qEl.value.trim().toLowerCase();
  const data = getData();
  if (!q) {
    renderCards(data);
    return;
  }
  const filtered = data.filter((s) => {
    return (
      (s.name && s.name.toLowerCase().includes(q)) ||
      (String(s.rollNo).includes(q)) ||
      (String(s.id).includes(q))
    );
  });
  renderCards(filtered);
} 

function renderCards(data) {
  let container = document.getElementById("cardContainer");
  // make sure we start fresh
  container.innerHTML = "";
  container.style.justifyContent = "space-around";

  data.forEach((stud) => {
    let card = document.createElement("div");
    card.className = "d-flex flex-column card ";
    card.innerHTML = `
        <h5 class="hd">${"Name : " + stud.name}</h5>
        <p class="pr">${"Student Id : " + stud.id}</p>
        <p class="pr">${"Student Roll No : " + stud.rollNo}</p>
        <p class="pr">${"Student Branch : " + stud.branch}</p>
        <p class="pr">${"Addmission Year : " + stud.yearAdd}</p>
        `;    // add actions (delete)
    let down = document.createElement("div");
    down.setAttribute("class", " d-flex down ");
    let del = document.createElement("button");
    del.setAttribute("class", " bg-warning del");
    del.setAttribute("style", "width:100%;border-radius:6px;height:36px;border:none;");
    del.innerText = "Delete";
    del.addEventListener("click", () => {
      if (!confirm(`Delete ${stud.name} (${stud.id})?`)) return;
      const dataAll = getData();
      const remaining = dataAll.filter((s) => s.id !== stud.id);
      localStorage.setItem("student-list", JSON.stringify(remaining));
      console.log("Deleted student:", stud);
      // refresh the displayed list
      renderCards(getData());
    });
    down.appendChild(del);
    card.appendChild(down);    container.appendChild(card);
  });
}

function Register() {
  const main = document.getElementById('main');
  main.innerHTML = '';

  const wrap = document.createElement('div');
  wrap.style.maxWidth = '720px';
  wrap.style.margin = '24px auto';
  wrap.style.padding = '20px';
  wrap.style.background = '#fff';
  wrap.style.borderRadius = '8px';
  wrap.style.boxShadow = '0 2px 8px rgba(0,0,0,0.12)';

  const title = document.createElement('h2');
  title.innerText = 'Add Student';
  wrap.appendChild(title);

  const nameLabel = document.createElement('label');
  nameLabel.innerText = 'Name';
  const nameInput = document.createElement('input');
  nameInput.id = 'addName';
  nameInput.type = 'text';
  nameInput.style.width = '100%';
  nameLabel.appendChild(nameInput);

  const rollLabel = document.createElement('label');
  rollLabel.innerText = 'Roll No';
  const rollInput = document.createElement('input');
  rollInput.id = 'addRoll';
  rollInput.type = 'number';
  rollInput.style.width = '100%';
  rollLabel.appendChild(rollInput);

  const branchLabel = document.createElement('label');
  branchLabel.innerText = 'Branch';
  const branchInput = document.createElement('input');
  branchInput.id = 'addBranch';
  branchInput.type = 'text';
  branchInput.style.width = '100%';
  branchLabel.appendChild(branchInput);

  const yearLabel = document.createElement('label');
  yearLabel.innerText = 'Admission Year';
  const yearInput = document.createElement('input');
  yearInput.id = 'addYear';
  yearInput.type = 'number';
  yearInput.style.width = '100%';
  yearLabel.appendChild(yearInput);

  const fields = document.createElement('div');
  fields.style.display = 'grid';
  fields.style.gridTemplateColumns = '1fr 1fr';
  fields.style.gap = '10px';
  fields.appendChild(nameLabel);
  fields.appendChild(rollLabel);
  fields.appendChild(branchLabel);
  fields.appendChild(yearLabel);
  wrap.appendChild(fields);

  const err = document.createElement('p');
  err.style.color = 'red';
  err.style.display = 'none';
  wrap.appendChild(err);

  const actions = document.createElement('div');
  actions.style.marginTop = '12px';
  actions.style.display = 'flex';
  actions.style.gap = '8px';

  const saveBtn = document.createElement('button');
  saveBtn.innerText = 'Save';
  saveBtn.style.padding = '8px 12px';
  saveBtn.addEventListener('click', () => {
    const name = document.getElementById('addName').value.trim();
    const roll = document.getElementById('addRoll').value.trim();
    const branch = document.getElementById('addBranch').value.trim();
    const year = document.getElementById('addYear').value.trim();

    if (!name) { err.innerText = 'Name is required'; err.style.display = 'block'; return; }
    if (!roll || isNaN(Number(roll))) { err.innerText = 'Valid roll number is required'; err.style.display = 'block'; return; }
    if (!branch) { err.innerText = 'Branch is required'; err.style.display = 'block'; return; }
    if (!year || isNaN(Number(year))) { err.innerText = 'Valid admission year is required'; err.style.display = 'block'; return; }

    let data = getData();
    const maxId = data.reduce((m, s) => Math.max(m, s.id || 0), 0);
    const newStudent = { id: maxId + 1, rollNo: Number(roll), name: name, branch: branch, yearAdd: Number(year) };
    data.push(newStudent);
    localStorage.setItem('student-list', JSON.stringify(data));

    // go back to list
    main.innerHTML = '';
    card(getData());
  });

  const cancelBtn = document.createElement('button');
  cancelBtn.innerText = 'Cancel';
  cancelBtn.style.padding = '8px 12px';
  cancelBtn.addEventListener('click', () => {
    main.innerHTML = '';
    card(getData());
  });

  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);
  wrap.appendChild(actions);

  main.appendChild(wrap);
}

function loadData() {
  // Initialize sample data only when no data is present (prevents overwriting user changes)
  if (localStorage.getItem("student-list")) return;
  let data = [
    { id: 101, rollNo: 12012, name: "Ramesh", branch: "CS", yearAdd: 2022 },
    { id: 102, rollNo: 12013, name: "Anand", branch: "IT", yearAdd: 2022 },
    { id: 103, rollNo: 12014, name: "Ajay", branch: "BBA", yearAdd: 2018 },
    { id: 104, rollNo: 12015, name: "Ram", branch: "B.Sc", yearAdd: 2022 },
    { id: 105, rollNo: 12016, name: "Brajmohan", branch: "HR", yearAdd: 2026 },
    { id: 106, rollNo: 12017, name: "Bigil", branch: "CS", yearAdd: 2023 },
    { id: 107, rollNo: 12018, name: "Musakuutti", branch: "CS", yearAdd: 2025 },
    { id: 108, rollNo: 12019, name: "Brajesh", branch: "CS", yearAdd: 2002 },
    { id: 109, rollNo: 12020, name: "Alex", branch: "CS", yearAdd: 2022 },
    {id: 110,rollNo: 12021,name: "Tanishq Bachi",branch: "CS",yearAdd: 2022},
    { id: 111, rollNo: 12022, name: "Lila", branch: "CS", yearAdd: 2024 },
  ];
  localStorage.setItem("student-list", JSON.stringify(data));
}
function getData() {
  const raw = localStorage.getItem("student-list");
  if (!raw) return [];
  return JSON.parse(raw);
}