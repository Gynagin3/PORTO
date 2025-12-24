const character = document.getElementById("character");

// Jump on click
character.addEventListener("click", () => {
  if (!character.classList.contains("jump")) {
    character.classList.add("jump");

    setTimeout(() => {
      character.classList.remove("jump");
    }, 600);
  }
});

// Jump with keyboard (space)
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    character.click();
  }
});
