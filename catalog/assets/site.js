const $ = (s) => document.querySelector(s);
const nav = $("nav");
for (const a of nav.children)
  if (
    a.pathname === "/"
      ? location.pathname === "/"
      : location.pathname.startsWith(a.pathname)
  )
    a.classList.add("active");
$("#menu").onclick = () => nav.classList.toggle("open");
$("#search").onclick = () => location.assign("/san-pham/#q");
const slides = [...document.querySelectorAll(".hero")];
slides.forEach((slide, i) =>
  slide.querySelectorAll("button").forEach((btn, j) => {
    btn.onclick = () => {
      const next = slides[(i + slides.length + (j ? 1 : -1)) % slides.length];
      slide.hidden = true;
      next.hidden = false;
      next.querySelectorAll("button")[j].focus({ preventScroll: true });
    };
  }),
);
const zalo = $("#zalo");
zalo.onclick = () => {
  if (zalo.dataset.number)
    return window.open(
      "https://zalo.me/" + zalo.dataset.number,
      "_blank",
      "noopener",
    );
  const d = $("dialog");
  d.textContent = "Zalo đang cập nhật. Bạn có thể nhắn qua Messenger.";
  const close = document.createElement("button");
  close.textContent = "Đóng";
  close.onclick = () => d.close();
  d.append(close);
  d.showModal();
};
const q = $("#q"),
  select = $("select");
if (q) {
  const clean = (x) =>
    x
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d")
      .replace(/[^a-z0-9]/g, "");
  function filter() {
    let n = 0;
    for (const card of document.querySelectorAll(".card")) {
      const text = clean(card.textContent + card.dataset.series);
      card.hidden = !!(
        (select.value && select.value !== card.dataset.group) ||
        !q.value.split(/\s+/).every((w) => text.includes(clean(w)))
      );
      if (!card.hidden) n++;
    }
    $("#count").textContent = n
      ? n + " sản phẩm"
      : "Không tìm thấy sản phẩm phù hợp.";
  }
  q.oninput = select.onchange = filter;
  $("#reset").onclick = () => {
    q.value = select.value = "";
    filter();
  };
  window.addEventListener("pageshow", filter);
  if (location.hash === "#q") q.focus();
  filter();
}
