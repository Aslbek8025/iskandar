// Active link (qaysi sahifada turganini belgilash)
(function setActiveNav(){
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const target = a.getAttribute("href");
    if(target === path) a.classList.add("active");
  });
})();

// Footer yilini avtomatik qo‘yish
(function setYear(){
  const y = new Date().getFullYear();
  const el = document.getElementById("year");
  if(el) el.textContent = y;
})();

// Contact form (faqat demo: yuborildi degan xabar chiqaradi)
(function contactForm(){
  const form = document.getElementById("contactForm");
  if(!form) return;

  const toast = document.getElementById("toast");
  form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const msg = form.message.value.trim();

    if(!name || !email || !msg){
      showToast("Iltimos, barcha maydonlarni to‘ldiring.");
      return;
    }

    form.reset();
    showToast("Xabaringiz qabul qilindi! (Demo rejim — serverga yuborilmadi)");
  });

  function showToast(text){
    if(!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    setTimeout(()=>toast.classList.remove("show"), 2600);
  }
})();
