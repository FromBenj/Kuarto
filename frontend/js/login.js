import axios from "axios";

export default function setPlayer() {
  const registeredPlayer = getRegisteredPlayer();
  let player = JSON.parse(registeredPlayer);
  if (player && player.name) {
    loginAsRegistered(player.name);
  }
  const nameInput = document.getElementById("player-name-input");
  const submitButton = document.getElementById("login-submit");
  if (!nameInput || !submitButton) return;

  submitButton.addEventListener("touchstart", () => {
    if (submitButton.dataset.asRegistered === "true") {
      axiosLogin(player.name);
    }
    const name = nameInput.value?.length > 0 ? nameInput.value : "";
    console.log(name);
    axiosLogin(name);
  });
}

const axiosLogin = (name) => {
  const nameInput = document.getElementById("player-name-input");
  if (!nameInput) return;

  axios
    .post("/api/login", {
      name: name,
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
      console.log("error status:", error.status);
      console.log("error message:", error.message);
    });
};

function loginAsRegistered(name) {
  const registeredPlayer = document.getElementById("registered-player");
  const registeredName = document.getElementById("registered-name");
  const nameInput = document.getElementById("player-name-input");
  const loginButton = document.getElementById("login-submit");
  const otherAccount = document.getElementById("login-other-account");
  const nameInputTitle = document.getElementById("name-input-title");

  if (
    !registeredPlayer ||
    !registeredName ||
    !nameInput ||
    !loginButton ||
    !otherAccount ||
    !nameInputTitle ||
    !getRegisteredPlayer()
  )
    return;

  nameInputTitle.style.display = "none";
  nameInput.style.height = "0";
  nameInput.style.padding = "0";
  nameInput.style.display = "none";
  console.log(nameInput.style.display);
  nameInput.value = name;
  registeredPlayer.style.display = "flex";
  registeredName.innerText = name;
  otherAccount.innerText = "Another account ?";
  loginButton.dataset.asRegistered = "true";
}

const getRegisteredPlayer = () => {
  return localStorage.getItem("player");
};
