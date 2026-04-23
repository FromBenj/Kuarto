import axios from "axios";

export default async function getPlayer() {
  return await axios
    .get("/api/player")
    .then((response) => {
      const playerData = response.data;
      return JSON.parse(playerData);
    })
    .catch((error) => {
      console.log(error);
      return null;
    });
}
