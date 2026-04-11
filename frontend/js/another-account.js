import gsap from "gsap";

export function displayNameInput() {
  const nameInput = document.getElementById("player-name-input");
  const otherAccount = document.getElementById("login-other-account");
  const loginBody = document.getElementById("login-body");
  if (!nameInput || !loginBody || !otherAccount) return;

  otherAccount.addEventListener("touchstart", () => {
    nameInput.value = "";
    gsap.to(loginBody, {
      height: "40vh",
      duration: 0.8,
      ease: "power2.out",
    });

    gsap.fromTo(
      nameInput,
      {
        height: "0",
        padding: 0,
        display: "block",
        opaciyt: 0,
      },
      {
        height: "2rem",
        padding: "10px",
        opacity: "50%",
        duration: 0.8,
        ease: "power2.out",
      },
    );
  });
}
