class Player {
  #name;
  #victory;
  avatar;

  static DEFAULT_AVATAR = ["patrick.png", "scooby-doo.png"];

  constructor(name, avatar) {
    if (!name) throw new Error("Name is mandatory");
    this.#name = name;
    this.#victory = 0;
    this.avatar =
      (avatar && avatar.trim()) ||
      Player.DEFAULT_AVATAR[
        Math.floor(Math.random() * Player.DEFAULT_AVATAR.length)
      ];
  }

  get name() {
    return this.#name;
  }
  set name(value) {
    if (!value) throw new Error("Name cannot be empty");
    this.#name = value;
  }

  get victory() {
    return this.#victory;
  }
  set victory(value) {
    if (typeof value !== "number") throw new Error("Victory must be a number");
    this.#victory = value;
  }

  get avatar() {
    return this.avatar;
  }
  set avatar(value) {
    if (typeof value !== "string" || value === "") {
      throw new Error("Victory must be a string");
    }
    this.avatar = value;
  }
}

export default Player;
