import axios from "axios";
import gsap from "gsap";

export async function welcomeFlow() {
  const welcomePage = document.getElementById("welcome-container");
  if (!welcomePage) return;

  await welcomeLogoAnimation();
  setTimeout(sendPlayerStorage, 3000);
}

async function welcomeLogoAnimation() {
  const welcomePage = document.getElementById("welcome-container");
  if (!welcomePage) return;

  logoAppear();
}

function sendPlayerStorage() {
  const welcomePage = document.getElementById("welcome-container");
  if (!welcomePage) return;

  const known = localStorage.getItem("player");
  axios
    .post("/api/welcome", {
      known: !!known,
    })
    .then(() => {
      console.log("localStorage status sent");
      window.location.href = "/login";
    })
    .catch((error) => {
      console.log("error: ", error)
      console.log("error status:", error.response?.status);
      console.log("error message when sending localStorage data:", error.message);
    });
}

const logoAppear = () => {
  const logo = document.getElementById("kuarto-logo");
  const lightLogo = document.getElementById("kuarto-light-logo");

  if (!logo || !lightLogo) return;

  gsap.defaults({ duration: 1.2, ease: "power2.out" });
  const tl = gsap.timeline();
  tl.to(lightLogo, { opacity: 1 }).to(logo, { opacity: 1 });
};
