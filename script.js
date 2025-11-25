// Optional JS if you want to close dropdown when clicked outside
document.addEventListener("click", (e) => {
  const dropdown = document.querySelector(".dropdown-content");
  const button = document.querySelector(".dropbtn");
  if (!button.contains(e.target)) {
    dropdown.style.display = "none";
  }
  button.addEventListener("mouseenter", () => {
    dropdown.style.display = "block";
  });
});



const btns = document.querySelectorAll(".xTabBtn");
const groups = document.querySelectorAll(".xCardGroup");

btns.forEach(btn => {
    btn.addEventListener("click", () => {
        
        // remove active from all
        btns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        let tab = btn.getAttribute("data-tab");

        groups.forEach(group => {
            if(group.getAttribute("data-tabcontent") === tab){
                group.classList.remove("hide");
            } else {
                group.classList.add("hide");
            }
        });

    });
});
document.querySelectorAll('.yv-faq-trigger').forEach(trigger=>{
    trigger.addEventListener('click', ()=> {
      const item = trigger.closest('.yv-faq-item');
      const isOpen = item.classList.contains('open');

      // close any other open items (to match screenshot style)
      document.querySelectorAll('.yv-faq-item.open').forEach(it=>{
        if(it !== item) {
          it.classList.remove('open');
          it.querySelector('.yv-faq-trigger').setAttribute('aria-expanded','false');
        }
      });

      if(isOpen){
        item.classList.remove('open');
        trigger.setAttribute('aria-expanded','false');
      } else {
        item.classList.add('open');
        trigger.setAttribute('aria-expanded','true');
      }
    });

    // allow keyboard open/close via Enter/Space
    trigger.addEventListener('keydown', (e)=>{
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        trigger.click();
      }
    });
  });