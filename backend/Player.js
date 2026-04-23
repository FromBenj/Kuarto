class Player {
  #_name;
  #_victory;
  #_password;
  _avatar;

  static DEFAULT_AVATAR = ["patrick.png", "scooby-doo.png"];

  constructor(name, password, avatar) {
    if (!name) throw new Error("Name is mandatory");
    this.#_name = name;
    this.#_password = password;
    this.#_victory = 0;
    this._avatar =
      (avatar && avatar.trim()) ||
      Player.DEFAULT_AVATAR[
        Math.floor(Math.random() * Player.DEFAULT_AVATAR.length)
      ];
  }

  get name() {
    return this.#_name;
  }
  set name(value) {
    if (!value) throw new Error("Name cannot be empty");
    this.#_name = value;
  }

  get victory() {
    return this.#_victory;
  }
  set victory(value) {
    if (typeof value !== "number") throw new Error("Victory must be a number");
    this.#_victory = value;
  }

  get avatar() {
    return this._avatar;
  }
  set avatar(value) {
    if (typeof value !== "string" || value === "") {
      throw new Error("Victory must be a string");
    }
    this._avatar = value;
  }

  getPlayer() {
    return {
      name: this.name,
      password: this.#_password,
      victory: this.victory,
      avatar: this.avatar,
    };
  }
}

export default Player;
