
const citySelect = document.getElementById("citySelect");
const cityCaption = document.getElementById("cityCaption");

citySelect.addEventListener("change", () => {
  const city = citySelect.value === "chelyabinsk"
    ? "ЧЕЛЯБИНСК"
    : "КЫШТЫМ";

  cityCaption.textContent = city;
  document.title = `Та самая еда — ${city}`;
});

// Мобильное меню
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");

  burger.textContent = nav.classList.contains("open")
    ? "×"
    : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.textContent = "☰";
  });
});

// Автоматически скрываем заглушки,
// когда загружаются настоящие фотографии.
document.querySelectorAll("img").forEach(img => {
  const placeholder = img.parentElement.querySelector(
    ".image-placeholder, .about-placeholder, .guest-placeholder, .upload-placeholder"
  );

  function showPhoto() {
    if (placeholder) {
      placeholder.style.display = "none";
    }
    img.style.display = "block";
  }

  function showPlaceholder() {
    img.style.display = "none";
    if (placeholder) {
      placeholder.style.display = "flex";
    }
  }

  img.addEventListener("load", showPhoto);
  img.addEventListener("error", showPlaceholder);

  if (img.complete) {
    img.naturalWidth > 0 ? showPhoto() : showPlaceholder();
  }
});
