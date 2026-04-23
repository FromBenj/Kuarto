import axios from "axios";
import u from "umbrellajs";

// Login
export function login() {
  const registeredPlayer = localStorage.getItem("player");
  let player = JSON.parse(registeredPlayer);
  const playerName = player?.name ?? null;
  formAreaRendering(playerName);

  const nameInput = document.getElementById("player-name-input");
  const passwordInput = document.getElementById("password-input");
  const submitButton = document.getElementById("login-submit");

  if (!nameInput || !passwordInput || !submitButton) return;

  submitButton.addEventListener("touchstart", () => {
    const name = nameInput.value;
    const password = passwordInput.value;
    // TO CHANGE
    const loginType = "signin";
    axiosLogin(name, password, loginType);
  });
}

const axiosLogin = (name, password, loginType) => {
  const nameInput = document.getElementById("player-name-input");
  const passwordInput = document.getElementById("password-input");
  // TO CHANGE
  if (!nameInput || !passwordInput || !["login", "signin"].includes(loginType))
    return;

  console.log(loginType)
  axios
    .post("/api/login", {
      name: name,
      password: password,
      loginType: loginType,
    })
    .then((response) => {
      if (response.status === 200) {
        const player = response.data;
        nameInput.value = "";
        localStorage.setItem("player", JSON.stringify(player));
        window.location.href = "/";
      }
    })
    .catch((error) => {
      console.log("error: ", error);
      console.log("error message:", error.message);
    });
};

function formAreaRendering(name) {
  const registeredPlayer = document.getElementById("welcome-player");
  const registeredName = document.getElementById("registered-name");
  const welcomeTitle = document.getElementById("welcome-title");
  const nameInput = document.getElementById("player-name-input");
  const loginButton = document.getElementById("login-submit");
  const otherAccount = document.getElementById("login-other-account");
  const nameInputTitle = document.getElementById("name-input-title");

  if (
    !registeredPlayer ||
    !registeredName ||
    !welcomeTitle ||
    !nameInput ||
    !loginButton ||
    !otherAccount ||
    !nameInputTitle
  )
    return;
  if (!name) {
    u(otherAccount).addClass("d-none");
    return;
  }
  console.log("regist");
  u(nameInput).addClass("h-0 w-0 d-none").first().value = name;
  u(nameInputTitle).addClass("d-none");
  u(registeredName).text(name);
  u(welcomeTitle).text("Let's play as");
  u(loginButton).attr("data-as-registered", "true");
}
