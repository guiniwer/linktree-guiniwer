const toggle = document.getElementById("theme-toggle");
const KEY = "theme";
function apply(light) {
    document.body.classList.toggle("light", light);
    toggle.innerHTML = light ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
}
try { apply(localStorage.getItem(KEY) === "light"); } catch (e) { apply(false); }
toggle.addEventListener("click", () => {
    const light = !document.body.classList.contains("light");
    apply(light);
    try { localStorage.setItem(KEY, light ? "light" : "dark"); } catch (e) {}
});

// Atualize a cada post novo. Deixe url vazia ("") para esconder o card.
const LATEST = {
    title: "Ver o post mais recente",
    url: "https://www.instagram.com/bunol.dev/"
};
const latest = document.getElementById("latest");
if (LATEST.url) {
    latest.href = LATEST.url;
    document.getElementById("latest-title").textContent = LATEST.title;
    latest.hidden = false;
}
