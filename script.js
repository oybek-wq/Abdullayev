window.addEventListener('load', () => {
  const loader=document.getElementById('loader');
  setTimeout(()=>{
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(),600);
  }, 2200);
});
const navbar=document.getElementById('navbar');
const hamburger=document.getElementById('hamburger');
const mobileMenu=document.getElementById('mobileMenu');
const mobLinks=document.querySelectorAll('.mob-link');
window.addEventListener('scroll',()=>{
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
hamburger.addEventListener('click',()=>{
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow=mobileMenu.classList.contains('open')?'hidden':'';
});
mobLinks.forEach(link=>{
  link.addEventListener('click',()=>{
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow='';
  });
});
document.addEventListener('click',(e)=>{
  if (!mobileMenu.contains(e.target)&& !hamburger.contains(e.target)) {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow='';
  }
});
const themeToggle=document.getElementById('themeToggle');
const themeIcon=document.getElementById('themeIcon');
const html=document.documentElement;
const savedTheme=localStorage.getItem('theme')||'dark';
html.setAttribute('data-theme',savedTheme);
updateThemeIcon(savedTheme);
themeToggle.addEventListener('click',()=>{
  const next = html.getAttribute('data-theme')==='dark'?'light':'dark';
  html.setAttribute('data-theme',next);
  localStorage.setItem('theme',next);
  updateThemeIcon(next);
});
function updateThemeIcon(theme) {
  themeIcon.className=theme==='dark'?'fa-solid fa-sun':'fa-solid fa-moon';
}
const revealObserver=new IntersectionObserver(
  (entries)=>{
    entries.forEach(entry=>{
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold:0.12,rootMargin:'0px 0px -50px 0px' }
);
document.querySelectorAll('.reveal').forEach(el=>revealObserver.observe(el));
function animateCounter(el,target,duration=1800) {
  let start=0;
  const increment=target/(duration/16);
  const step=()=>{
    start+=increment;
    if (start<target){
      el.textContent=Math.floor(start);
      requestAnimationFrame(step);
    } else{
      el.textContent=target;
    }
  };
  requestAnimationFrame(step);
}
const counterObserver=new IntersectionObserver(
  (entries)=>{
    entries.forEach(entry=>{
      if (entry.isIntersecting) {
        const target=parseInt(entry.target.getAttribute('data-target'));
        animateCounter(entry.target, target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold:0.5}
);
document.querySelectorAll('.counter').forEach(counter=>counterObserver.observe(counter));
const filterBtns=document.querySelectorAll('.filter-btn[data-filter]');
const stdCards=document.querySelectorAll('.std-card');
filterBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.getAttribute('data-filter');
    stdCards.forEach(card=>{
      const cat=card.getAttribute('data-category');
      card.classList.toggle('hidden',filter!=='all'&&cat!==filter);
    });
  });
});
const gFilterBtns=document.querySelectorAll('.filter-btn[data-gfilter]');
const galleryItems=document.querySelectorAll('.gallery-item');
gFilterBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    gFilterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const filter=btn.getAttribute('data-gfilter');
    galleryItems.forEach(item=>{
      item.classList.toggle('hidden',filter!=='all'&&item.getAttribute('data-gcat')!==filter);
    });
  });
});
document.querySelectorAll('.faq-item').forEach(item=>{
  item.querySelector('.faq-question').addEventListener('click',()=>{
    const isOpen=item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i=>{
      i.classList.remove('active');
      i.querySelector('.faq-answer').classList.remove('open');
    });
    if (!isOpen){
      item.classList.add('active');
      item.querySelector('.faq-answer').classList.add('open');
    }
  });
});
const contactForm=document.getElementById('contactForm');
const nameInput=document.getElementById('name');
const emailInput=document.getElementById('email');
const subjectInput=document.getElementById('subject');
const msgInput=document.getElementById('message');
const charCount=document.getElementById('charCount');
const formSuccess=document.getElementById('formSuccess');
const submitBtn=document.getElementById('submitBtn');
msgInput.addEventListener('input',()=>{
  const len=msgInput.value.length;
  charCount.textContent=`${len}/500`;
  charCount.style.color=len>500?'#ff6b6b':'';
  if (len>500) msgInput.value=msgInput.value.substring(0,500);
});
function validateField(field,errorId,message,validator=null) {
  const errorEl=document.getElementById(errorId);
  const value=field.value.trim();
  if (!value||(validator && !validator(value))) {
    field.style.borderColor='#ff6b6b';
    errorEl.textContent=message;
    return false;
  }
  field.style.borderColor='';
  errorEl.textContent='';
  return true;
}
const isValidEmail=email=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
contactForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  const nameOk=validateField(nameInput,'nameError','Ism majburiy(kamida 2 belgi)',val=>val.length >= 2);
  const emailOk=validateField(emailInput,'emailError','To\'g\'ri email kiriting',isValidEmail);
  const subjectOk=validateField(subjectInput,'subjectError','Mavzuni tanlang');
  const msgOk=validateField(msgInput,'messageError','Xabar kamida 10 belgi bo\'lishi kerak', val => val.length >= 10);
  if (nameOk&&emailOk&&subjectOk&&msgOk) {
    submitBtn.disabled=true;
    submitBtn.innerHTML='<i class="fa-solid fa-spinner fa-spin"></i> Yuborilmoqda...';
    setTimeout(()=>{
      submitBtn.disabled=false;
      submitBtn.innerHTML='<i class="fa-solid fa-paper-plane"></i> Xabar Yuborish';
      formSuccess.classList.add('show');
      contactForm.reset();
      charCount.textContent='0/500';
      setTimeout(()=>formSuccess.classList.remove('show'),5000);
    }, 2000);
  }
});
nameInput.addEventListener('blur',()=>validateField(nameInput,'nameError','Ism majburiy(kamida 2 belgi)',val=>val.length>=2));
emailInput.addEventListener('blur',()=>validateField(emailInput,'emailError','To\'g\'ri email kiriting',isValidEmail));
msgInput.addEventListener('blur',()=>validateField(msgInput, 'messageError', 'Xabar kamida 10 belgi bo\'lishi kerak',val=>val.length>=10));
const scrollTopBtn = document.getElementById('scrollTop');
window.addEventListener('scroll',()=>scrollTopBtn.classList.toggle('show',window.scrollY>500));
scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click',(e)=>{
    const target=document.querySelector(link.getAttribute('href'));
    if (target){
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - navbar.offsetHeight, behavior: 'smooth' });
    }
  });
});
const sectionObserver=new IntersectionObserver(
  (entries) =>{
    entries.forEach(entry=>{
      if (entry.isIntersecting){
        const id=entry.target.getAttribute('id');
        document.querySelectorAll('.nav-link').forEach(link=>{
          link.classList.toggle('active', link.getAttribute('href')===`#${id}`);
        });
      }
    });
  },
  { threshold:0.4,rootMargin:'-80px 0px 0px 0px' }
);
document.querySelectorAll('section[id]').forEach(s=>sectionObserver.observe(s));
if (window.matchMedia('(pointer: fine)').matches){
  const cursor = document.createElement('div');
  cursor.style.cssText = 'position:fixed;width:8px;height:8px;background:#00d4ff;border-radius:50%;pointer-events:none;z-index:99999;transition:transform 0.15s ease;mix-blend-mode:difference;';
  document.body.appendChild(cursor);
  document.addEventListener('mousemove',e=>{cursor.style.left=e.clientX- 4+'px';cursor.style.top = e.clientY - 4 + 'px'; });
  document.querySelectorAll('a,button,.std-card,.gallery-item').forEach(el => {
    el.addEventListener('mouseenter',()=>{ cursor.style.transform='scale(3)';cursor.style.opacity = '0.5'; });
    el.addEventListener('mouseleave',()=>{ cursor.style.transform='scale(1)';cursor.style.opacity = '1'; });
  });
}
const style=document.createElement('style');
style.textContent='@keyframes fadeIn{from{opacity:0;transform:scale(0.95)}to{opacity:1;transform:scale(1)}}';
document.head.appendChild(style);
console.log('%c TV Standards Uzbekistan','background:#00d4ff;color:#000;padding:8px 16px;border-radius:4px;font-weight:bold;');