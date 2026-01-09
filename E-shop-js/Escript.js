function headCom() {
  let head = document.getElementById("head");
  head.setAttribute(
    "class",
    "d-flex justify-content-between align-items-center bg-warning"
  );
  let logo = document.createElement("div");
  logo.setAttribute("id", "logo");
  logo.setAttribute("style", "width:30%;height:70px;");
  logo.setAttribute(
    "class",
    "d-flex flex-column justify-content-center align-items-center"
  );
  let img = document.getElementById("icon");
  img.setAttribute(
    "style",
    "width:40px;height:40px;position:absolute;left:65px;margin-top:7px;"
  );
  let title = document.createElement("small");
  title.setAttribute(
    "style",
    "color:blue;font-size:30px;margin-left:60px;font-weight:bold;"
  );
  title.innerHTML = "Shopify";
  let tag = document.createElement("small");
  tag.setAttribute(
    "style",
    "color:white;font-size:10px;margin-left:60px;font-weight:bold;"
  );
  tag.innerHTML = "<span> Shop anything on one click </span>";
  title.appendChild(img);
  logo.appendChild(title);
  logo.appendChild(tag);

  let searchDiv = document.createElement("div");
  searchDiv.setAttribute("style", "width:60%;height:70px;");
  searchDiv.setAttribute("class", "d-flex align-items-center");
  let searchIn = document.createElement("input");
  searchIn.setAttribute("id", "searchInput");
  searchIn.setAttribute("Placeholder", "Search by Product or Brand ");
  searchIn.setAttribute(
    "style",
    "width:90%;height:40px;border-radius:20px;margin-left:30px;"
  );
  let seabtn = document.createElement("button");
  seabtn.innerHTML = `<i class="bi bi-search"></i>`;
  seabtn.setAttribute(
    "style",
    "width:60px;height:40px;margin-left:-60px;border-radius:20px;;"
  );
  // wire up search: trigger only on button click
  seabtn.addEventListener("click", function () {
    searchProducts(searchIn.value.trim());
  });
  searchDiv.appendChild(searchIn);
  searchDiv.appendChild(seabtn);

  let option = document.createElement("div");
  option.setAttribute("style", "width:30%;height:70px;");
  option.setAttribute(
    "class",
    "d-flex justify-content-around align-items-center"
  );

  // cart button with badge
  let cartCount = (JSON.parse(localStorage.getItem("cart") || "[]")).length;
  let cartBtn = document.createElement("button");
  cartBtn.setAttribute("class", "btn");
  cartBtn.setAttribute("style", "background:none;border:none;color:white;font-weight:bold;position:relative;margin-right:6px;");
  cartBtn.setAttribute("id", "cartBtnHeader");
  cartBtn.innerHTML = `<i class="bi bi-cart" style="font-size:20px;color:#fff;"></i><span id="cart-badge" style="position:absolute;top:-6px;right:-6px;background:red;color:white;border-radius:50%;padding:2px 6px;font-size:12px;">${cartCount}</span>`;
  cartBtn.addEventListener("click", function () {
    window.location.href = "cart.html";
  });
  option.appendChild(cartBtn);

  // show profile icon if user is logged in
  let currentUser = JSON.parse(localStorage.getItem("current-user") || "null");
  if (currentUser) {
    let profileDiv = document.createElement("div");
    profileDiv.setAttribute("class", "d-flex align-items-center");
    profileDiv.setAttribute("style", "gap:8px;padding:6px;border-radius:6px;cursor:default;");
    profileDiv.innerHTML = ` <i class="bi bi-person-circle" style="font-size:30px;color:#fff;"></i> <small style="color:#fff;font-weight:bold;">${currentUser.username}</small>`;
    option.appendChild(profileDiv);

    let logoutBtn = document.createElement("button");
    logoutBtn.setAttribute("class", "btn");
    logoutBtn.setAttribute("style", "background:none;border:none;color:white;font-weight:bold;margin-left:6px;");
    logoutBtn.innerHTML = `<i class="bi bi-box-arrow-right" style="font-size:20px;color:#fff;"></i>`;
    logoutBtn.title = "Logout";
    logoutBtn.addEventListener("click", function () {
      if (confirm("Logout?")) {
        localStorage.removeItem("current-user");
        window.location.href = "Home1.html";
      }
    });
    option.appendChild(logoutBtn);
  } else {
    let signIn = document.createElement("small");
    signIn.setAttribute("style", "font-size:16px;font-weight:bold;");
    signIn.setAttribute("class", "btn");
    signIn.innerHTML = `<i class="bi bi-person-fill-add">   Sign In</i>`;
    signIn.addEventListener("click", function () {
      Register();
    });

    let signUp = document.createElement("small");
    signUp.setAttribute("style", "font-size:16px;font-weight:bold;");
    signUp.setAttribute("class", "btn");
    signUp.innerHTML = `<i class="bi bi-person-fill-lock">   Sign Up</i>`;
    signUp.addEventListener("click", function () {
      Signup();
    });

    option.appendChild(signIn);
    option.appendChild(signUp);
  }

  head.appendChild(logo);
  head.appendChild(searchDiv);
  head.appendChild(option);
}

function cards(data) {
  let main = document.getElementById("main-content");
  main.innerHTML = ""; // clear previous results before rendering
  let cardContain = document.createElement("div");
  cardContain.setAttribute("id", "card-container");
  cardContain.setAttribute("class", "container");

  let row = document.createElement("div");
  row.setAttribute("class", "row");
  row.setAttribute("style", "margin-top:50px;");
  for (let pro of data) {
    let col = document.createElement("div");
    col.setAttribute("class", "col-md-3 p-2");

    let card = document.createElement("div");
    card.setAttribute(
      "style",
      "box-shadow: 10px 10px 10px grey;height:300px;border-radius:10px;border:1px solid #D3D3D3;"
    );
    card.setAttribute("class", "d-flex flex-column align-items-center");
    card.addEventListener("mouseover", function () {
      card.setAttribute(
        "style",
        "box-shadow: 10px 10px 10px grey;height:300px;border-radius:10px;border:1px solid #D3D3D3;transform:scale(1.05);transition:0.5s;"
      );
    });
    card.addEventListener("mouseleave", function () {
      card.setAttribute(
        "style",
        "box-shadow: 10px 10px 10px grey;height:300px;border-radius:10px;border:1px solid #D3D3D3;transform:scale(0.8);transition:0.5s;"
      );
    });

    card.innerHTML = `
        <img src="${
          pro.thumbnail
        }" style="width:100%;height:200px;align-items:center;">
        <h6 >${pro.title.substring(0, 27)}</h6>
        <h4>${"$" + pro.price}</h4>`;
    let view = document.createElement("button");
    view.setAttribute("class", "bg-warning");
    view.setAttribute(
      "style",
      "width:100%;border-radius:10px;height:60px;border:none;"
    );
    view.innerText = "View More";
    view.addEventListener("click", () => {
      viewCont(pro);
    });
    card.appendChild(view);
    col.appendChild(card);
    row.appendChild(col);
  }
  cardContain.appendChild(row);
  main.appendChild(cardContain);
}
function viewCont(pro) {
  let main = document.getElementById("main-content");
  main.innerHTML = " ";

  let ViewDiv = document.createElement("div");
  ViewDiv.setAttribute(
    "class",
    "d-flex align-items-center justify-content-center;"
  );
  ViewDiv.setAttribute("style", "height:530px;");
  let topBar = document.createElement("div");
  topBar.setAttribute("class", "d-flex align-items-center");
  topBar.setAttribute("style", "padding:8px 12px; gap:10px; justify-content: flex-start;");

  let backBtn = document.createElement("button");
  backBtn.setAttribute("class", "btn btn-sm btn-outline-secondary");
  backBtn.setAttribute("style", "margin-left:8px;padding:6px 10px;");
  backBtn.innerHTML = `&larr; Back`;
  backBtn.addEventListener("click", function () {
    // go back to product listing
    cards(getData());
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  topBar.appendChild(backBtn);
  main.appendChild(topBar);
  let leftDiv = document.createElement("div");
  leftDiv.setAttribute(
    "style",
    " height:480px; width:40vw; margin-left:40px;box-shadow:3px 2px 3px 3px grey;border-radius:14px;"
  );
  leftDiv.setAttribute("class", "d-flex flex-column align-items-center");

  let mainImg = document.createElement("img");
  mainImg.setAttribute("style", "width:90%; height:330px;");
  mainImg.src = pro.thumbnail;
  leftDiv.appendChild(mainImg);

  let multiImg = document.createElement("div");
  multiImg.setAttribute(
    "class",
    "d-flex justify-content-center align-items-center"
  );
  for (let pr of pro.images) {
    let small = document.createElement("img");
    small.setAttribute(
      "style",
      "width:100px;height:100px;align-items:center; justify-content:center;margin-top:20px;border-radius:10px;box-shadow:4px 4px 4px grey;margin-right:20px;"
    );
    small.src = pr;
    small.addEventListener("click", function () {
      let temp = mainImg.src;
      mainImg.src = small.src;
      small.src = temp;
    });
    multiImg.appendChild(small);
  }
  leftDiv.appendChild(multiImg);

  let rightDiv = document.createElement("div");
  rightDiv.setAttribute(
    "style",
    "height:480px; width:50%;margin-left:30px;box-shadow:3px 2px 5px 5px grey;border-radius:14px;"
  );

  let productTitle = document.createElement("h4");
  productTitle.setAttribute("style", "margin-top:20px;margin-left:20px;");
  productTitle.innerHTML = `${pro.title} <b class='text-primary'>[${pro.brand}] </b><hr/>`;
  rightDiv.appendChild(productTitle);

  let productDescription = document.createElement("p");
  productDescription.setAttribute("style", "margin-top:20px;margin-left:20px;");
  productDescription.innerHTML = pro.description.substring(0, 160);
  rightDiv.appendChild(productDescription);

  let warrantyInfo = document.createElement("p");
  warrantyInfo.setAttribute("style", "margin-top:10px;margin-left:20px;");
  warrantyInfo.innerHTML = `<b>Warranty Information : </b>${pro.warrantyInformation}`;
  rightDiv.appendChild(warrantyInfo);

  let shippingInfo = document.createElement("p");
  shippingInfo.setAttribute("style", "margin-top:10px;margin-left:20px;");
  shippingInfo.innerHTML = `<b>Shipping Information : </b>${pro.shippingInformation}`;
  rightDiv.appendChild(shippingInfo);

  let returnInfo = document.createElement("p");
  returnInfo.setAttribute("style", "margin-top:10px;margin-left:20px;");
  returnInfo.innerHTML = `<b>Return policy : </b>${pro.returnPolicy}`;
  rightDiv.appendChild(returnInfo);

  let ratingInfo = document.createElement("p");
  ratingInfo.setAttribute("style", "margin-top:10px;margin-left:20px;");
  ratingInfo.innerHTML = `<b>Rating : </b><span style='font-size:20px; font-weight:bolder; color:green;'>(${pro.rating}/5)</span>`;
  rightDiv.appendChild(ratingInfo);

  let priceInfo = document.createElement("p");
  priceInfo.setAttribute("style", "margin-left:20px;");
  priceInfo.innerHTML = `<b>Offered price :</b> <del class='text-danger'>${
    pro.price
  }</del> <span style='font-weight:bolder; font-size:25px;color:blue;'>${(
    pro.price -
    (pro.price * pro.discountPercentage) / 100
  ).toFixed(2)} $</span>`;
  rightDiv.appendChild(priceInfo);

  let buyNow = document.createElement("button");
  buyNow.innerText = "Buy now";
  buyNow.setAttribute("class", "btn btn-warning");
  // constrained width and margin so it stays inside the card
  buyNow.setAttribute(
    "style",
    "width:60%;border-radius:16px;height:54px;font-size:20px;margin-top:25px;margin-left:20px;"
  );

  // Add to cart button
  let addCartBtn = document.createElement("button");
  addCartBtn.innerText = "Add to Cart";
  addCartBtn.setAttribute("class", "btn btn-outline-warning");
  addCartBtn.setAttribute(
    "style",
    "width:30%;border-radius:16px;height:54px;font-size:16px;margin-top:25px;margin-left:10px;"
  );

  // on buy, check login and save a current-order and redirect to order page
  buyNow.addEventListener("click", function () {
    const currentUser = JSON.parse(localStorage.getItem("current-user") || "null");
    if (!currentUser) {
      alert("Please login to place an order.");
      Register();
      return;
    }

    const finalPrice = (
      pro.price - (pro.price * pro.discountPercentage) / 100
    ).toFixed(2);

    const order = {
      id: "ord-" + Date.now(),
      productId: pro.id,
      title: pro.title,
      brand: pro.brand,
      price: pro.price,
      finalPrice: parseFloat(finalPrice),
      qty: 1,
      date: new Date().toISOString(),
      user: currentUser,
      status: "Pending",
    };
    localStorage.setItem("current-order", JSON.stringify(order));
    window.location.href = "order.html";
  });

  // add to cart with login check
  addCartBtn.addEventListener("click", function () {
    const currentUser = JSON.parse(localStorage.getItem("current-user") || "null");
    if (!currentUser) {
      alert("Please login to add items to cart.");
      Register();
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart") || "[]");
    let existing = cart.find((c) => c.productId === pro.id);
    if (existing) existing.qty += 1;
    else cart.push({ productId: pro.id, qty: 1, addedAt: new Date().toISOString() });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
    // update header badge if present
    const badge = document.getElementById("cart-badge");
    if (badge) badge.innerText = cart.length;
  });

  // append buttons side by side
  let btnWrap = document.createElement("div");
  btnWrap.setAttribute("class", "d-flex");
  btnWrap.appendChild(buyNow);
  btnWrap.appendChild(addCartBtn);
  rightDiv.appendChild(btnWrap);

  ViewDiv.appendChild(leftDiv);
  ViewDiv.appendChild(rightDiv);

  main.appendChild(ViewDiv);
}
function foot() {
  let footer = document.querySelector("#foot");
  footer.setAttribute("style", "height:450px;flex-wrap:nowrap;");

  let upperDiv = document.createElement("div");
  upperDiv.setAttribute("class", "d-flex");

  let left = document.createElement("div");
  left.setAttribute("class", "d-flex flex-column bg-warning");
  left.setAttribute(
    "style",
    "width:430px;height:253px;justify-content:center;"
  );
  left.innerHTML = `<h2 style="margin-top:20px;margin-left:20px;">Contact Us </h2> <p style="font-weight:500;margin-left:20px;color:#414141;">Email : Shopify231@gmail.com </p> <p style="font-weight:500;margin-left:20px;color:#414141;">Phone No. : 6738230034</p> <address style="font-weight:500;margin-left:20px;width:300px;color:#414141;">34/1,
   First Floor Skype Building,
   Central Block , A-wing,
   In front of MG road, Near Palasia,
   Indore (M.P.) </address>`;

  let mid = document.createElement("div");
  mid.setAttribute("class", "d-flex bg-warning");
  mid.setAttribute(
    "style",
    "width:430px;height:253px;font-weight:500;justify-content:end;"
  );
  mid.innerHTML = `
   <ul style="list-style-type:none;margin-top:40px;margin-right:10px;">
      <b>HELP</b>
     <li>Payments</li>
     <li>Shipping</li>
     <li>Terms Of Use</li>
     <li>Privacy</li>
     <li>Cancellation & Returns</li>
     <li>FAQ</li>
   </ul>`;

  let right = document.createElement("div");
  right.setAttribute("class", "d-flex bg-warning");
  right.setAttribute("style", "width:430px;height:253px;font-weight:500");
  right.innerHTML = `
   <ul style="list-style-type:none;margin-top:40px;margin-left:-17px;line-spacing:1px;">
      <b>Mail Us:</b>
     <li>Flipkart Internet Private Limited,</li>
     <li>Buildings Alyssa, Begonia &</li>
     <li>Clove Embassy Tech Village,</li>
     <li>Bengaluru, 560103,</li>
     <li>Karnataka, India</li>
   </ul>
   <ul style="list-style-type:none;margin-top:40px;line-spacing:1px;">
    <b>ABOUT</b>
     <li>About Us</li>
     <li>Careers</li>
     <li>Flipkart Stories</li>
     <li>Press</li>
     </ul>`;

  let sec = document.createElement("div");
  sec.setAttribute(
    "style",
    "width:100%;height:200px;align-items:center;text-align:center;position:absolute;"
  );
  sec.setAttribute("class", "bg-warning");
  sec.innerHTML = `
   <h2 style="margin-top:30px;"> Social Platforms </h2>
   <div style="margin-top:30px;font-size:40px;">
   <i class="bi bi-instagram  ico"></i>
   <i class="bi bi-linkedin  ico"></i>
   <i class="bi bi-twitter-x  ico"></i>
   <i class="bi bi-youtube  ico"></i>
   <i class="bi bi-facebook  ico"></i> </div>
   `;

  upperDiv.appendChild(left);
  upperDiv.appendChild(mid);
  upperDiv.appendChild(right);
  footer.appendChild(upperDiv);
  footer.appendChild(sec);
}
function Register() {
  let body = document.querySelector("body");
  body.innerHTML = ""; // Clear the body
  body.style.height = "100vh";
  body.style.display = "flex";
  body.style.justifyContent = "center";
  body.style.alignItems = "center";

   
  // Main container
  let main = document.createElement("div");
  main.setAttribute("id", "main");
  main.setAttribute(
    "class",
    "d-flex justify-content-center align-items-center"
  );
  main.setAttribute(
    "style",
    "min-height:100vh;width:100vw;background-color:white;"
  );

  // Form container
  let form = document.createElement("div");
  form.setAttribute(
    "style",
    "box-shadow:0px 0px 20px 5px grey; width:30%; padding:20px;border-radius:20px;min-height:85vh;"
  );
  form.setAttribute("class", "d-flex flex-column align-items-center");

  // Header
  let signUpHead = document.createElement("div");
  signUpHead.setAttribute(
    "class",
    "d-flex justify-content-center align-items-center mb-5"
  );
  signUpHead.setAttribute("style", "font-size:35px; font-weight:bold;");
  signUpHead.innerHTML = "<b>Welcome Back!</b>";
  form.appendChild(signUpHead);

  // Email label and input
  let emailLabel = document.createElement("label");
  emailLabel.style.marginLeft = "-190px";
  emailLabel.style.marginTop = "50px";
  emailLabel.innerHTML = "<b>Enter Email ID:</b>";
  form.appendChild(emailLabel);

  let emailInput = document.createElement("input");
  emailInput.setAttribute("id", "emailID");
  emailInput.setAttribute("type", "email");
  emailInput.setAttribute("class", "form-control text-black");
  emailInput.setAttribute("placeholder", "Enter Email address");
  emailInput.style.width = "100%";
  emailInput.style.border = "2px solid";
  form.appendChild(emailInput);

  let emailError = document.createElement("small");
  emailError.setAttribute("id", "emailerror");
  emailError.style.color = "red";
  emailError.style.alignSelf = "flex-start";
  form.appendChild(emailError);

  // Password label and input
  let passwordLabel = document.createElement("label");
  passwordLabel.innerHTML = "<b>Enter Password:</b>";
  passwordLabel.style.alignSelf = "flex-start";
  passwordLabel.style.marginTop = "20px";
  form.appendChild(passwordLabel);

  let passwordInput = document.createElement("input");
  passwordInput.setAttribute("id", "password");
  passwordInput.setAttribute("type", "password");
  passwordInput.setAttribute("class", "form-control text-black");
  passwordInput.setAttribute("placeholder", "Enter Password");
  passwordInput.style.width = "100%";
  passwordInput.style.border = "2px solid";
  form.appendChild(passwordInput);

  let passwordError = document.createElement("small");
  passwordError.setAttribute("id", "passworderror");
  passwordError.style.color = "red";
  passwordError.style.alignSelf = "flex-start";
  form.appendChild(passwordError);

  // General error message
  let generalError = document.createElement("div");
  generalError.setAttribute("id", "loginError");
  generalError.style.color = "red";
  generalError.style.marginTop = "10px";
  form.appendChild(generalError);

  // Login button
  let loginBtn = document.createElement("button");
  loginBtn.innerHTML = "<b>Login</b>";
  loginBtn.setAttribute("id", "loginBtn");
  loginBtn.setAttribute("class", "btn btn-warning");
  loginBtn.setAttribute(
    "style",
    "width:75%;margin-top:40px;border-radius:15px"
  );
  loginBtn.addEventListener("click", () => {
    let email = emailInput.value.trim();
    let password = passwordInput.value.trim();
    let storedData = JSON.parse(localStorage.getItem("user-list") || "[]");

    let validUser = storedData.find(
      (user) =>
        (user.emailID === email || user.username === email) &&
        user.psswrd === password
    );

    if (validUser) {
      generalError.innerText = "";
      // persist current user session
      localStorage.setItem("current-user", JSON.stringify(validUser));
      alert("Login Successful!");
      // redirect to main page to show profile icon
      window.location.href = "Home1.html";
    } else {
      generalError.innerHTML = "*Wrong Email/Username or Password<br>";
    }
  });
  form.appendChild(loginBtn);
   let transferToSignin = document.createElement("label");
  transferToSignin.style.marginTop = "10px";
  transferToSignin.innerHTML =
    "Create an Account ? <a onclick='Signup()' class='fw-bold m-0'>SignUp</a>";
  form.appendChild(transferToSignin);

  // Final rendering
  main.appendChild(form);
  body.appendChild(main);
}
function checkUser() {
  return (
    !localStorage.getItem("user-list") &&
    localStorage.setItem("user-list", "[]")
  );
}
function Signup() {
  let body = document.querySelector("body");
  body.innerHTML = ""; // Clear the body
  body.style.height = "100vh";
  body.style.display = "flex";
  body.style.justifyContent = "center";
  body.style.alignItems = "center";
  body.style.background = "#f4f6f7"; // light gray background

  let main = document.createElement("div"); // Re-create #main since it was cleared
  main.setAttribute("id", "main");
  main.setAttribute(
    "class",
    "d-flex justify-content-center align-items-center"
  );
  main.setAttribute(
    "style",
    "min-height:100vh;width :100vw;background-color:white;"
  );

  let form = document.createElement("div");
  form.setAttribute(
    "style",
    "box-shadow:0px 0px 20px 5px grey; width:30%; margin-top:-20px;padding:20px;border-radius:20px;min-height:85vh;"
  );
  form.setAttribute("class", "d-flex flex-column align-items-center");
  let signUpHead = document.createElement("div");
  signUpHead.setAttribute(
    "class",
    "d-flex justify-content-center align-items-cente mb-5"
  );
  signUpHead.setAttribute(
    "style",
    "font-size:35px; font-weight:bold; margin-top:-10px"
  );
  signUpHead.innerHTML = "<b>Sign Up</b>";
  form.appendChild(signUpHead);
  // name input
  let nameLabel = document.createElement("label");
  nameLabel.style.marginLeft = "-210px";
  nameLabel.innerHTML = "<b>Enter Name:</b>";
  form.appendChild(nameLabel);
  let name = document.createElement("input");
  name.setAttribute("id", "userName");
  name.setAttribute("type", "text");
  name.setAttribute("onkeyup", "nameVerify()");
  name.setAttribute("class", "form-control text-black");
  name.setAttribute("placeholder", "Enter name");
  name.style.width = "90%";
  form.appendChild(name);
  let nameError = document.createElement("small");
  nameError.setAttribute("style", "color:red;margin-left:-140px");
  nameError.setAttribute("id", "nameerror");
  form.appendChild(nameError);

  // email input
  let emailLabel = document.createElement("label");
  emailLabel.style.marginLeft = "-190px";
  emailLabel.innerHTML = "<b>Enter Email ID:</b>";
  emailLabel.setAttribute("class", "mt-2");
  form.appendChild(emailLabel);
  let email = document.createElement("input");
  email.setAttribute("id", "emailID");
  email.setAttribute("type", "email");
  email.setAttribute("onkeyup", "emailVerify()");
  email.setAttribute("class", "form-control text-black");
  email.setAttribute("placeholder", "Enter Email address");
  email.style.width = "90%";
  form.appendChild(email);
  let emailError = document.createElement("small");
  emailError.setAttribute("style", "color:red;margin-left:-140px");
  emailError.setAttribute("id", "emailerror");
  form.appendChild(emailError);

  // password input
  let passwordLabel = document.createElement("label");
  passwordLabel.style.marginLeft = "-180px";
  passwordLabel.innerHTML = "<b>Enter Password:</b>";
  passwordLabel.setAttribute("class", "mt-2");
  form.appendChild(passwordLabel);
  let password = document.createElement("input");
  password.setAttribute("id", "password");
  password.setAttribute("type", "password");
  password.setAttribute("onkeyup", "passwordVerify()");
  password.setAttribute("class", "form-control text-black");
  password.setAttribute("placeholder", "Enter Password");
  password.style.width = "90%";
  form.appendChild(password);
  let passwordError = document.createElement("small");
  passwordError.setAttribute("style", "color:red;margin-left:-140px");
  passwordError.setAttribute("id", "passworderror");
  form.appendChild(passwordError);

  // mobile input
  let mobileLabel = document.createElement("label");
  mobileLabel.style.marginLeft = "-170px";
  mobileLabel.innerHTML = "<b>Enter Mobile no.:</b>";
  mobileLabel.setAttribute("class", "mt-2");
  form.appendChild(mobileLabel);
  let mobile = document.createElement("input");
  mobile.setAttribute("id", "mobileNo");
  mobile.setAttribute("type", "text");
  mobile.setAttribute("onkeyup", "mobileVerify()");
  mobile.setAttribute("class", "form-control text-black");
  mobile.setAttribute("placeholder", "Enter mobile number");
  mobile.style.width = "90%";
  form.appendChild(mobile);
  let mobileError = document.createElement("small");
  mobileError.setAttribute("id", "mobileerror");
  mobileError.setAttribute("style", "color:red;margin-left:-140px");
  form.appendChild(mobileError);

  // submit button
  let submit = document.createElement("button");
  submit.innerHTML = "<b>Submit</b>";
  submit.setAttribute("type", "submit");
  submit.setAttribute("class", "btn btn-warning mt-4");
  submit.setAttribute("style", "width:90%;border-radius:40px");
  submit.setAttribute("onclick", "checkUser()");
  submit.addEventListener("click", () => {
    let isValid = verified(); // Only check once
    if (!isValid) {
      window.alert("SignUp Unsuccessful");
      return;
    }

    let userList = JSON.parse(localStorage.getItem("user-list")) || []; // fallback to []
    let newUser = {
      username: name.value,
      emailID: email.value,
      psswrd: password.value,
      mob: mobile.value,
    };
    userList.push(newUser);
    localStorage.setItem("user-list", JSON.stringify(userList));
    // set current user and redirect to main page
    localStorage.setItem("current-user", JSON.stringify(newUser));
    window.alert("SignUp Successful");
    window.location.href = "Home1.html";
    return; // stop further execution since we redirected
  });
  form.appendChild(submit);
  let transferToSignin = document.createElement("label");
  transferToSignin.style.marginTop = "10px";
  transferToSignin.innerHTML =
    "Already have an account? <a onclick='Register()' class='fw-bold m-0'>Login</a>";
  form.appendChild(transferToSignin);
  main.appendChild(form);
  body.appendChild(main);
}
function mobileVerify() {
  let mobStatus = true;
  let mobile = document.getElementById("mobileNo").value;
  let mobileError = document.getElementById("mobileerror");
  if (mobile.length == 0) {
    mobileError.innerHTML = "*Please Provide Mobile no.<br>";
    mobStatus = false;
  } else if (mobile.length != 10) {
    mobileError.innerHTML = "*Enter 10 digit mobile number<br>";
    mobStatus = false;
  } else if (isNaN(mobile)) {
    mobileError.innerHTML = "*Only digits are allowed<br>";
    mobStatus = false;
  } else {
    mobileError.innerText = "";
  }
  return mobStatus;
}
// password verification
function passwordVerify() {
  let passStatus = true;
  let password = document.getElementById("password").value;
  let passwordError = document.getElementById("passworderror");
  if (password.length == 0) {
    passwordError.innerHTML = "*Please Create Strong Password<br>";
    passwordError.style.marginLeft = "-110px";
    passStatus = false;
  } else {
    if (password.length < 6 || password.length > 8) {
      passwordError.innerHTML =
        "*Password must contain minimum 6 maximum 8 characters<br>";
      passwordError.style.marginLeft = "14px";
      passStatus = false;
    } else {
      passwordError.innerText = "";
    }
  }
  return passStatus;
}
// username verification
function nameVerify() {
  let userStatus = true;
  let username = document.getElementById("userName").value;
  let nameError = document.getElementById("nameerror");
  if (username.length == 0) {
    nameError.innerHTML = "*Please Provide Username<br>";
    userStatus = false;
  } else nameError.innerText = "";
  return userStatus;
}
// Email verification
function emailVerify() {
  let emailStatus = true;
  let email = document.getElementById("emailID").value;
  let emailError = document.getElementById("emailerror");
  let atTheRate = 0;
  if (email.length == 0) {
    emailError.innerHTML = "*Please Provide Valid Email<br>";
    emailError.style.marginLeft = "-140px";
    emailStatus = false;
  } else {
    for (let i = 0; i < email.length; i++) {
      if (email.charAt(i) == "@") atTheRate++;
    }
    if (atTheRate != 1) {
      if (atTheRate == 0) {
        emailError.innerHTML =
          "*Please Provide at least 1 '@' in your email<br>";
        emailError.style.marginLeft = "-56px";
        emailStatus = false;
      } else if (atTheRate > 1) {
        emailError.innerHTML = "*Only 1 '@' allowed<br>";
        emailError.style.marginLeft = "-190px";
        emailStatus = false;
      }
    } else if (
      !email.endsWith(".com") &&
      !email.endsWith(".in") &&
      !email.endsWith(".net")
    ) {
      emailError.innerHTML = "*Only .com, .in and .net extensions allowed<br>";
      emailError.style.marginLeft = "-56px";
      emailStatus = false;
    } else {
      emailError.innerText = "";
    }
  }
  return emailStatus;
}
// final submit button
function verified() {
  let user = nameVerify();
  let email = emailVerify();
  let pass = passwordVerify();
  let mob = mobileVerify();
  if (user && email && pass && mob) return true;
  return false;
}

function getData() {
  let data = localStorage.getItem("product-list");
  data = JSON.parse(data);
  return data;
}

// Search helper: filter products by title or brand and re-render
function searchProducts(query) {
  if (!query) {
    cards(getData());
    return;
  }
  const data = getData() || [];
  const q = query.toLowerCase();
  const filtered = data.filter(
    (p) =>
      (p.title && p.title.toLowerCase().includes(q)) ||
      (p.brand && p.brand.toLowerCase().includes(q))
  );
  const main = document.getElementById("main-content");
  main.innerHTML = "";
  if (filtered.length) cards(filtered);
  else {
    main.innerHTML = `<div class="container"><h4>No products found for "<b>${query}</b>"</h4></div>`;
  }
}

function loadData() {
  let data = [
    {
      id: 1,
      title: "Essence Mascara Lash Princess",
      description:
        "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
      category: "beauty",
      price: 9.99,
      discountPercentage: 10.48,
      rating: 2.56,
      stock: 99,
      tags: ["beauty", "mascara"],
      brand: "Essence",
      sku: "BEA-ESS-ESS-001",
      weight: 4,
      dimensions: { width: 15.14, height: 13.08, depth: 22.99 },
      warrantyInformation: "1 week warranty",
      shippingInformation: "Ships in 3-5 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 3,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Eleanor Collins",
          reviewerEmail: "eleanor.collins@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Very satisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Lucas Gordon",
          reviewerEmail: "lucas.gordon@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Eleanor Collins",
          reviewerEmail: "eleanor.collins@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 48,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "5784719087687",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
    },
    {
      id: 2,
      title: "Eyeshadow Palette with Mirror",
      description:
        "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.",
      category: "beauty",
      price: 19.99,
      discountPercentage: 18.19,
      rating: 2.86,
      stock: 34,
      tags: ["beauty", "eyeshadow"],
      brand: "Glamour Beauty",
      sku: "BEA-GLA-EYE-002",
      weight: 9,
      dimensions: { width: 9.26, height: 22.47, depth: 27.67 },
      warrantyInformation: "1 year warranty",
      shippingInformation: "Ships in 2 weeks",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Savannah Gomez",
          reviewerEmail: "savannah.gomez@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Awesome product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Christian Perez",
          reviewerEmail: "christian.perez@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nicholas Bailey",
          reviewerEmail: "nicholas.bailey@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 20,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "9170275171413",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp",
    },
    {
      id: 3,
      title: "Powder Canister",
      description:
        "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.",
      category: "beauty",
      price: 14.99,
      discountPercentage: 9.84,
      rating: 4.64,
      stock: 89,
      tags: ["beauty", "face powder"],
      brand: "Velvet Touch",
      sku: "BEA-VEL-POW-003",
      weight: 8,
      dimensions: { width: 29.27, height: 27.93, depth: 20.59 },
      warrantyInformation: "3 months warranty",
      shippingInformation: "Ships in 1-2 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Alexander Jones",
          reviewerEmail: "alexander.jones@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Elijah Cruz",
          reviewerEmail: "elijah.cruz@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Very dissatisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Avery Perez",
          reviewerEmail: "avery.perez@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 22,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "8418883906837",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp",
    },
    {
      id: 4,
      title: "Red Lipstick",
      description:
        "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.",
      category: "beauty",
      price: 12.99,
      discountPercentage: 12.16,
      rating: 4.36,
      stock: 91,
      tags: ["beauty", "lipstick"],
      brand: "Chic Cosmetics",
      sku: "BEA-CHI-LIP-004",
      weight: 1,
      dimensions: { width: 18.11, height: 28.38, depth: 22.17 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Liam Garcia",
          reviewerEmail: "liam.garcia@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Ruby Andrews",
          reviewerEmail: "ruby.andrews@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Clara Berry",
          reviewerEmail: "clara.berry@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 40,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "9467746727219",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp",
    },
    {
      id: 5,
      title: "Red Nail Polish",
      description:
        "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.",
      category: "beauty",
      price: 8.99,
      discountPercentage: 11.44,
      rating: 4.32,
      stock: 79,
      tags: ["beauty", "nail polish"],
      brand: "Nail Couture",
      sku: "BEA-NAI-NAI-005",
      weight: 8,
      dimensions: { width: 21.63, height: 16.48, depth: 29.84 },
      warrantyInformation: "1 month warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 2,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Benjamin Wilson",
          reviewerEmail: "benjamin.wilson@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Liam Smith",
          reviewerEmail: "liam.smith@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Very unhappy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Clara Berry",
          reviewerEmail: "clara.berry@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 22,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "4063010628104",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp",
    },
    {
      id: 6,
      title: "Calvin Klein CK One",
      description:
        "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.",
      category: "fragrances",
      price: 49.99,
      discountPercentage: 1.89,
      rating: 4.37,
      stock: 29,
      tags: ["fragrances", "perfumes"],
      brand: "Calvin Klein",
      sku: "FRA-CAL-CAL-006",
      weight: 7,
      dimensions: { width: 29.36, height: 27.76, depth: 20.72 },
      warrantyInformation: "1 week warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 2,
          comment: "Very disappointed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Layla Young",
          reviewerEmail: "layla.young@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Fast shipping!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Daniel Cook",
          reviewerEmail: "daniel.cook@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Not as described!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Jacob Cooper",
          reviewerEmail: "jacob.cooper@x.dummyjson.com",
        },
      ],
      returnPolicy: "90 days return policy",
      minimumOrderQuantity: 9,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "2451534060749",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp",
    },
    {
      id: 7,
      title: "Chanel Coco Noir Eau De",
      description:
        "Coco Noir by Chanel is an elegant and mysterious fragrance, featuring notes of grapefruit, rose, and sandalwood. Perfect for evening occasions.",
      category: "fragrances",
      price: 129.99,
      discountPercentage: 16.51,
      rating: 4.26,
      stock: 58,
      tags: ["fragrances", "perfumes"],
      brand: "Chanel",
      sku: "FRA-CHA-CHA-007",
      weight: 7,
      dimensions: { width: 24.5, height: 25.7, depth: 25.98 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Ruby Andrews",
          reviewerEmail: "ruby.andrews@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Awesome product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Leah Henderson",
          reviewerEmail: "leah.henderson@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Very happy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Xavier Wright",
          reviewerEmail: "xavier.wright@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 1,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "4091737746820",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp",
    },
    {
      id: 8,
      title: "Dior J'adore",
      description:
        "J'adore by Dior is a luxurious and floral fragrance, known for its blend of ylang-ylang, rose, and jasmine. It embodies femininity and sophistication.",
      category: "fragrances",
      price: 89.99,
      discountPercentage: 14.72,
      rating: 3.8,
      stock: 98,
      tags: ["fragrances", "perfumes"],
      brand: "Dior",
      sku: "FRA-DIO-DIO-008",
      weight: 4,
      dimensions: { width: 27.67, height: 28.28, depth: 11.83 },
      warrantyInformation: "1 week warranty",
      shippingInformation: "Ships in 2 weeks",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Great value for money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nicholas Bailey",
          reviewerEmail: "nicholas.bailey@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Great value for money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Penelope Harper",
          reviewerEmail: "penelope.harper@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Emma Miller",
          reviewerEmail: "emma.miller@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 10,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "1445086097250",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/thumbnail.webp",
    },
    {
      id: 9,
      title: "Dolce Shine Eau de",
      description:
        "Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance, featuring notes of mango, jasmine, and blonde woods. It's a joyful and youthful scent.",
      category: "fragrances",
      price: 69.99,
      discountPercentage: 0.62,
      rating: 3.96,
      stock: 4,
      tags: ["fragrances", "perfumes"],
      brand: "Dolce & Gabbana",
      sku: "FRA-DOL-DOL-009",
      weight: 6,
      dimensions: { width: 27.28, height: 29.88, depth: 18.3 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships in 1 month",
      availabilityStatus: "Low Stock",
      reviews: [
        {
          rating: 4,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Mateo Bennett",
          reviewerEmail: "mateo.bennett@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly recommended!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nolan Gonzalez",
          reviewerEmail: "nolan.gonzalez@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Very happy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Aurora Lawson",
          reviewerEmail: "aurora.lawson@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 2,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "3023868210708",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp",
    },
    {
      id: 10,
      title: "Gucci Bloom Eau de",
      description:
        "Gucci Bloom by Gucci is a floral and captivating fragrance, with notes of tuberose, jasmine, and Rangoon creeper. It's a modern and romantic scent.",
      category: "fragrances",
      price: 79.99,
      discountPercentage: 14.39,
      rating: 2.74,
      stock: 91,
      tags: ["fragrances", "perfumes"],
      brand: "Gucci",
      sku: "FRA-GUC-GUC-010",
      weight: 7,
      dimensions: { width: 20.92, height: 21.68, depth: 11.2 },
      warrantyInformation: "6 months warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 1,
          comment: "Very dissatisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Cameron Perez",
          reviewerEmail: "cameron.perez@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Very happy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Daniel Cook",
          reviewerEmail: "daniel.cook@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Addison Wright",
          reviewerEmail: "addison.wright@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 2,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "3170832177880",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/2.webp",
        "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp",
    },
    {
      id: 11,
      title: "Annibale Colombo Bed",
      description:
        "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.",
      category: "furniture",
      price: 1899.99,
      discountPercentage: 8.57,
      rating: 4.77,
      stock: 88,
      tags: ["furniture", "beds"],
      brand: "Annibale Colombo",
      sku: "FUR-ANN-ANN-011",
      weight: 10,
      dimensions: { width: 28.16, height: 25.36, depth: 17.28 },
      warrantyInformation: "1 year warranty",
      shippingInformation: "Ships in 1 month",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 2,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Christopher West",
          reviewerEmail: "christopher.west@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Vivian Carter",
          reviewerEmail: "vivian.carter@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Mason Wright",
          reviewerEmail: "mason.wright@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 1,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "3610757456581",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp",
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/2.webp",
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp",
    },
    {
      id: 12,
      title: "Annibale Colombo Sofa",
      description:
        "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.",
      category: "furniture",
      price: 2499.99,
      discountPercentage: 14.4,
      rating: 3.92,
      stock: 60,
      tags: ["furniture", "sofas"],
      brand: "Annibale Colombo",
      sku: "FUR-ANN-ANN-012",
      weight: 6,
      dimensions: { width: 12.75, height: 20.55, depth: 19.06 },
      warrantyInformation: "Lifetime warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 3,
          comment: "Very unhappy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Christian Perez",
          reviewerEmail: "christian.perez@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Fast shipping!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Lillian Bishop",
          reviewerEmail: "lillian.bishop@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Lillian Simmons",
          reviewerEmail: "lillian.simmons@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 1,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "1777662847736",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp",
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/2.webp",
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp",
    },
    {
      id: 13,
      title: "Bedside Table African Cherry",
      description:
        "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.",
      category: "furniture",
      price: 299.99,
      discountPercentage: 19.09,
      rating: 2.87,
      stock: 64,
      tags: ["furniture", "bedside tables"],
      brand: "Furniture Co.",
      sku: "FUR-FUR-BED-013",
      weight: 2,
      dimensions: { width: 13.47, height: 24.99, depth: 27.35 },
      warrantyInformation: "5 year warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Aaliyah Hanson",
          reviewerEmail: "aaliyah.hanson@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Liam Smith",
          reviewerEmail: "liam.smith@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly recommended!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Avery Barnes",
          reviewerEmail: "avery.barnes@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 3,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "6441287925979",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp",
        "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/2.webp",
        "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp",
    },
    {
      id: 14,
      title: "Knoll Saarinen Executive Conference Chair",
      description:
        "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.",
      category: "furniture",
      price: 499.99,
      discountPercentage: 2.01,
      rating: 4.88,
      stock: 26,
      tags: ["furniture", "office chairs"],
      brand: "Knoll",
      sku: "FUR-KNO-KNO-014",
      weight: 10,
      dimensions: { width: 13.81, height: 7.5, depth: 5.62 },
      warrantyInformation: "2 year warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 2,
          comment: "Waste of money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Ella Cook",
          reviewerEmail: "ella.cook@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Very dissatisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Clara Berry",
          reviewerEmail: "clara.berry@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Elena Long",
          reviewerEmail: "elena.long@x.dummyjson.com",
        },
      ],
      returnPolicy: "60 days return policy",
      minimumOrderQuantity: 5,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "8919386859966",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp",
        "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/2.webp",
        "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp",
    },
    {
      id: 15,
      title: "Wooden Bathroom Sink With Mirror",
      description:
        "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.",
      category: "furniture",
      price: 799.99,
      discountPercentage: 8.8,
      rating: 3.59,
      stock: 7,
      tags: ["furniture", "bathroom"],
      brand: "Bath Trends",
      sku: "FUR-BAT-WOO-015",
      weight: 10,
      dimensions: { width: 7.98, height: 8.88, depth: 28.46 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships in 3-5 business days",
      availabilityStatus: "Low Stock",
      reviews: [
        {
          rating: 4,
          comment: "Fast shipping!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Logan Torres",
          reviewerEmail: "logan.torres@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Very pleased!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Aria Parker",
          reviewerEmail: "aria.parker@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Dylan Wells",
          reviewerEmail: "dylan.wells@x.dummyjson.com",
        },
      ],
      returnPolicy: "60 days return policy",
      minimumOrderQuantity: 2,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "1958104402873",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp",
        "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/2.webp",
        "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/3.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
    },
    {
      id: 16,
      title: "Apple",
      description:
        "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.",
      category: "groceries",
      price: 1.99,
      discountPercentage: 12.62,
      rating: 4.19,
      stock: 8,
      tags: ["fruits"],
      sku: "GRO-BRD-APP-016",
      weight: 9,
      dimensions: { width: 13.66, height: 11.01, depth: 9.73 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships in 2 weeks",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Very satisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Sophia Brown",
          reviewerEmail: "sophia.brown@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Very dissatisfied!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Scarlett Bowman",
          reviewerEmail: "scarlett.bowman@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Very unhappy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "William Gonzalez",
          reviewerEmail: "william.gonzalez@x.dummyjson.com",
        },
      ],
      returnPolicy: "90 days return policy",
      minimumOrderQuantity: 7,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "7962803553314",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp",
    },
    {
      id: 17,
      title: "Beef Steak",
      description:
        "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.",
      category: "groceries",
      price: 12.99,
      discountPercentage: 9.61,
      rating: 4.47,
      stock: 86,
      tags: ["meat"],
      sku: "GRO-BRD-BEE-017",
      weight: 10,
      dimensions: { width: 18.9, height: 5.77, depth: 18.57 },
      warrantyInformation: "3 year warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 3,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Eleanor Tyler",
          reviewerEmail: "eleanor.tyler@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Fast shipping!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Alexander Jones",
          reviewerEmail: "alexander.jones@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Great value for money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Natalie Harris",
          reviewerEmail: "natalie.harris@x.dummyjson.com",
        },
      ],
      returnPolicy: "60 days return policy",
      minimumOrderQuantity: 43,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "5640063409695",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp",
    },
    {
      id: 18,
      title: "Cat Food",
      description:
        "Nutritious cat food formulated to meet the dietary needs of your feline friend.And make your pet healthy.",
      category: "groceries",
      price: 8.99,
      discountPercentage: 9.58,
      rating: 3.13,
      stock: 46,
      tags: ["pet supplies", "cat food"],
      sku: "GRO-BRD-FOO-018",
      weight: 10,
      dimensions: { width: 18.08, height: 9.26, depth: 21.86 },
      warrantyInformation: "1 year warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 3,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Noah Lewis",
          reviewerEmail: "noah.lewis@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Very unhappy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Ruby Andrews",
          reviewerEmail: "ruby.andrews@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Very disappointed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Ethan Thompson",
          reviewerEmail: "ethan.thompson@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 18,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "1483991328610",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp",
    },
    {
      id: 19,
      title: "Chicken Meat",
      description:
        "Fresh and tender and grilled chicken meat reach with protiens and nutrient , suitable for various culinary preparations.",
      category: "groceries",
      price: 9.99,
      discountPercentage: 13.7,
      rating: 3.19,
      stock: 97,
      tags: ["meat"],
      sku: "GRO-BRD-CHI-019",
      weight: 1,
      dimensions: { width: 11.03, height: 22.11, depth: 16.01 },
      warrantyInformation: "1 year warranty",
      shippingInformation: "Ships in 1 month",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Mateo Bennett",
          reviewerEmail: "mateo.bennett@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly recommended!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Jackson Evans",
          reviewerEmail: "jackson.evans@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Not worth the price!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Sadie Morales",
          reviewerEmail: "sadie.morales@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 22,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "8829514594521",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/1.webp",
        "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/2.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp",
    },
    {
      id: 20,
      title: "Cooking Oil",
      description:
        "Versatile cooking oil suitable for frying, sautéing, and various culinary applications.Healthy and refined cooking oil with light weight.",
      category: "groceries",
      price: 4.99,
      discountPercentage: 9.33,
      rating: 4.8,
      stock: 10,
      tags: ["cooking essentials"],
      sku: "GRO-BRD-COO-020",
      weight: 5,
      dimensions: { width: 19.95, height: 27.54, depth: 24.86 },
      warrantyInformation: "Lifetime warranty",
      shippingInformation: "Ships in 1-2 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Very happy with my purchase!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Victoria McDonald",
          reviewerEmail: "victoria.mcdonald@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Hazel Evans",
          reviewerEmail: "hazel.evans@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Zoe Bennett",
          reviewerEmail: "zoe.bennett@x.dummyjson.com",
        },
      ],
      returnPolicy: "30 days return policy",
      minimumOrderQuantity: 46,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "4874727824518",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp",
    },
    {
      id: 21,
      title: "Cucumber",
      description:
        "Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.With fresh and green field directly ",
      category: "groceries",
      price: 1.49,
      discountPercentage: 0.16,
      rating: 4.07,
      stock: 84,
      tags: ["vegetables"],
      sku: "GRO-BRD-CUC-021",
      weight: 4,
      dimensions: { width: 12.8, height: 28.38, depth: 21.34 },
      warrantyInformation: "2 year warranty",
      shippingInformation: "Ships in 1-2 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Lincoln Kelly",
          reviewerEmail: "lincoln.kelly@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Great value for money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Savannah Gomez",
          reviewerEmail: "savannah.gomez@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "James Davis",
          reviewerEmail: "james.davis@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 2,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "5300066378225",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp",
    },
    {
      id: 22,
      title: "Dog Food",
      description:
        "Specially formulated dog food designed to provide essential nutrients for your canine companion.",
      category: "groceries",
      price: 10.99,
      discountPercentage: 10.27,
      rating: 4.55,
      stock: 71,
      tags: ["pet supplies", "dog food"],
      sku: "GRO-BRD-FOO-022",
      weight: 10,
      dimensions: { width: 16.93, height: 27.15, depth: 9.29 },
      warrantyInformation: "No warranty",
      shippingInformation: "Ships in 1-2 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nicholas Edwards",
          reviewerEmail: "nicholas.edwards@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Awesome product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Zachary Lee",
          reviewerEmail: "zachary.lee@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nova Cooper",
          reviewerEmail: "nova.cooper@x.dummyjson.com",
        },
      ],
      returnPolicy: "60 days return policy",
      minimumOrderQuantity: 43,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "5906686116469",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/dog-food/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp",
    },
    {
      id: 23,
      title: "Eggs",
      description:
        "Fresh eggs, a versatile ingredient for baking, cooking, or breakfast.Make you healthy And a great meal for breakfast.",
      category: "groceries",
      price: 2.99,
      discountPercentage: 11.05,
      rating: 2.53,
      stock: 9,
      tags: ["dairy"],
      sku: "GRO-BRD-EGG-023",
      weight: 2,
      dimensions: { width: 11.42, height: 7.44, depth: 16.95 },
      warrantyInformation: "1 week warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 3,
          comment: "Disappointing product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Penelope King",
          reviewerEmail: "penelope.king@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Poor quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Eleanor Tyler",
          reviewerEmail: "eleanor.tyler@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Very pleased!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Benjamin Foster",
          reviewerEmail: "benjamin.foster@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 32,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "3478638588469",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/eggs/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp",
    },
    {
      id: 24,
      title: "Fish Steak",
      description:
        "Quality fish steak, suitable for grilling, baking, or pan-searing and a non stiky salmon for a good health.",
      category: "groceries",
      price: 14.99,
      discountPercentage: 4.23,
      rating: 3.78,
      stock: 74,
      tags: ["seafood"],
      sku: "GRO-BRD-FIS-024",
      weight: 6,
      dimensions: { width: 14.95, height: 26.31, depth: 11.27 },
      warrantyInformation: "1 month warranty",
      shippingInformation: "Ships in 3-5 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 2,
          comment: "Would not buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Caleb Perkins",
          reviewerEmail: "caleb.perkins@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Isabella Jackson",
          reviewerEmail: "isabella.jackson@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Great value for money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nathan Dixon",
          reviewerEmail: "nathan.dixon@x.dummyjson.com",
        },
      ],
      returnPolicy: "60 days return policy",
      minimumOrderQuantity: 50,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "9595036192098",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/fish-steak/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp",
    },
    {
      id: 25,
      title: "Green Bell Pepper",
      description:
        "Fresh and vibrant green bell pepper, perfect for adding color and flavor to your dishes. And direct from fresh valley.",
      category: "groceries",
      price: 1.29,
      discountPercentage: 0.16,
      rating: 3.25,
      stock: 33,
      tags: ["vegetables"],
      sku: "GRO-BRD-GRE-025",
      weight: 2,
      dimensions: { width: 15.33, height: 26.65, depth: 14.44 },
      warrantyInformation: "1 month warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Highly recommended!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Avery Carter",
          reviewerEmail: "avery.carter@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Would not recommend!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Henry Hill",
          reviewerEmail: "henry.hill@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Addison Wright",
          reviewerEmail: "addison.wright@x.dummyjson.com",
        },
      ],
      returnPolicy: "30 days return policy",
      minimumOrderQuantity: 12,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "2365227493323",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp",
    },
    {
      id: 26,
      title: "Green Chili Pepper",
      description:
        "Spicy green chili pepper, ideal for adding heat to your favorite recipes.Green and hot  chilli from a fram.",
      category: "groceries",
      price: 0.99,
      discountPercentage: 1,
      rating: 3.66,
      stock: 3,
      tags: ["vegetables"],
      sku: "GRO-BRD-GRE-026",
      weight: 7,
      dimensions: { width: 15.38, height: 18.12, depth: 19.92 },
      warrantyInformation: "2 year warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "Low Stock",
      reviews: [
        {
          rating: 4,
          comment: "Great product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Luna Russell",
          reviewerEmail: "luna.russell@x.dummyjson.com",
        },
        {
          rating: 1,
          comment: "Waste of money!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Noah Lewis",
          reviewerEmail: "noah.lewis@x.dummyjson.com",
        },
        {
          rating: 3,
          comment: "Very disappointed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Clara Berry",
          reviewerEmail: "clara.berry@x.dummyjson.com",
        },
      ],
      returnPolicy: "30 days return policy",
      minimumOrderQuantity: 39,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "9335000538563",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp",
    },
    {
      id: 27,
      title: "Honey Jar",
      description:
        "Pure and natural honey in a convenient jar, perfect for sweetening beverages or drizzling over food.",
      category: "groceries",
      price: 6.99,
      discountPercentage: 14.4,
      rating: 3.97,
      stock: 34,
      tags: ["condiments"],
      sku: "GRO-BRD-HON-027",
      weight: 2,
      dimensions: { width: 9.28, height: 21.72, depth: 17.74 },
      warrantyInformation: "1 month warranty",
      shippingInformation: "Ships in 1-2 business days",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 1,
          comment: "Very disappointed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Autumn Gomez",
          reviewerEmail: "autumn.gomez@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Benjamin Wilson",
          reviewerEmail: "benjamin.wilson@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Very disappointed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nicholas Edwards",
          reviewerEmail: "nicholas.edwards@x.dummyjson.com",
        },
      ],
      returnPolicy: "90 days return policy",
      minimumOrderQuantity: 47,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "6354306346329",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/honey-jar/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp",
    },
    {
      id: 28,
      title: "Ice Cream",
      description:
        "Creamy and delicious ice cream, available in various flavors for a delightful treat. Many your day good with your family.",
      category: "groceries",
      price: 5.49,
      discountPercentage: 8.69,
      rating: 3.39,
      stock: 27,
      tags: ["desserts"],
      sku: "GRO-BRD-CRE-028",
      weight: 1,
      dimensions: { width: 14.83, height: 15.07, depth: 24.2 },
      warrantyInformation: "1 month warranty",
      shippingInformation: "Ships in 2 weeks",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Very pleased!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Elijah Cruz",
          reviewerEmail: "elijah.cruz@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Jace Smith",
          reviewerEmail: "jace.smith@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Highly impressed!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Sadie Morales",
          reviewerEmail: "sadie.morales@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 42,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "0788954559076",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/ice-cream/1.webp",
        "https://cdn.dummyjson.com/product-images/groceries/ice-cream/2.webp",
        "https://cdn.dummyjson.com/product-images/groceries/ice-cream/3.webp",
        "https://cdn.dummyjson.com/product-images/groceries/ice-cream/4.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp",
    },
    {
      id: 29,
      title: "Juice",
      description:
        "Refreshing fruit juice, packed with vitamins and great for staying hydrated.It's hydrated and giving freshness",
      category: "groceries",
      price: 3.99,
      discountPercentage: 12.06,
      rating: 3.94,
      stock: 50,
      tags: ["beverages"],
      sku: "GRO-BRD-JUI-029",
      weight: 1,
      dimensions: { width: 18.56, height: 21.46, depth: 28.02 },
      warrantyInformation: "6 months warranty",
      shippingInformation: "Ships in 1 week",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 5,
          comment: "Excellent quality!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nolan Gonzalez",
          reviewerEmail: "nolan.gonzalez@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Would buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Bella Grant",
          reviewerEmail: "bella.grant@x.dummyjson.com",
        },
        {
          rating: 5,
          comment: "Awesome product!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Aria Flores",
          reviewerEmail: "aria.flores@x.dummyjson.com",
        },
      ],
      returnPolicy: "No return policy",
      minimumOrderQuantity: 25,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "6936112580956",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/juice/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp",
    },
    {
      id: 30,
      title: "Kiwi",
      description:
        "Nutrient-rich kiwi, perfect for snacking or adding a tropical twist to your dishes.And make you healthy.",
      category: "groceries",
      price: 2.49,
      discountPercentage: 15.22,
      rating: 4.93,
      stock: 99,
      tags: ["fruits"],
      sku: "GRO-BRD-KIW-030",
      weight: 5,
      dimensions: { width: 19.4, height: 18.67, depth: 17.13 },
      warrantyInformation: "6 months warranty",
      shippingInformation: "Ships overnight",
      availabilityStatus: "In Stock",
      reviews: [
        {
          rating: 4,
          comment: "Highly recommended!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Emily Brown",
          reviewerEmail: "emily.brown@x.dummyjson.com",
        },
        {
          rating: 2,
          comment: "Would not buy again!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Jackson Morales",
          reviewerEmail: "jackson.morales@x.dummyjson.com",
        },
        {
          rating: 4,
          comment: "Fast shipping!",
          date: "2025-04-30T09:41:02.053Z",
          reviewerName: "Nora Russell",
          reviewerEmail: "nora.russell@x.dummyjson.com",
        },
      ],
      returnPolicy: "7 days return policy",
      minimumOrderQuantity: 30,
      meta: {
        createdAt: "2025-04-30T09:41:02.053Z",
        updatedAt: "2025-04-30T09:41:02.053Z",
        barcode: "2530169917252",
        qrCode: "https://cdn.dummyjson.com/public/qr-code.png",
      },
      images: [
        "https://cdn.dummyjson.com/product-images/groceries/kiwi/1.webp",
      ],
      thumbnail:
        "https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp",
    },
  ];
  data = JSON.stringify(data);
  localStorage.setItem("product-list", data);
}
