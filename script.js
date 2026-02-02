const faqs = document.querySelectorAll(".faq");

faqs.forEach((faq) => {
  const ans = faq.querySelector(".ans");
  const icon = faq.querySelector(".arrowIcon");
  faq.addEventListener("click", () => {
    const isOpen = ans.classList.contains("toggle-on");

    faqs.forEach((item) => {
      item.querySelector(".ans").classList.remove("toggle-on");
      item.classList.remove("toggle-on2");

      const itemIcon = item.querySelector(".arrowIcon");
      itemIcon.classList.remove("fa-chevron-down");
      itemIcon.classList.add("fa-chevron-left");
    });

    if (!isOpen) {
      ans.classList.add("toggle-on");
      faq.classList.add("toggle-on2");

      icon.classList.remove("fa-chevron-left");
      icon.classList.add("fa-chevron-down");
    }
  });
});

const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    tabs.forEach((tab) => {
      tab.classList.remove("selected");
    });

    tab.classList.add("selected");
  });
});

const playBtn = document.querySelector(".playBtn");
const video = document.querySelector(".guide-video");

playBtn.addEventListener("click", () => {
  playBtn.style.display = "none";
  video.style.display = "block";
  video.play();
});

const invoicetabs = document.querySelectorAll(".invoicetab");

invoicetabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();
    invoicetabs.forEach((t) => {
      t.classList.remove("selected");

      t.querySelectorAll("a").forEach((a) => {
        a.classList.remove("selected");
      });

      t.querySelectorAll("i").forEach((i) => {
        i.classList.remove("selected");
      });
    });

    tab.classList.add("selected");
    tab.querySelector("a").classList.add("selected");
    tab.querySelector("i").classList.add("selected");
  });
});

const featuretabs = document.querySelectorAll(".featuretab");

invoicetabs.forEach((tab) => {
  tab.addEventListener("click", (e) => {
    e.preventDefault();

    const type = tab.dataset.type;

    featuretabs.forEach((f) => {
      f.style.display = f.dataset.tab === type ? "flex" : "none";
    });
  });
});

const subscription = document.querySelector(".subscription");
const corePrice = document.querySelector(".corePrice");
const proPrice = document.querySelector(".proPrice");

subscription.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", (e) => {
    e.preventDefault();

    subscription.querySelectorAll("a").forEach((btn) => btn.classList.remove("selected"));
    a.classList.add("selected");

    if (a.classList.contains("monthlybtn")) {
      corePrice.innerHTML = `$15<span>/mo</span>`;
      proPrice.innerHTML = `$25<span>/mo</span>`;
    } else {
      corePrice.innerHTML = `$5<span>/mo</span>`;
      proPrice.innerHTML = `$15<span>/mo</span>`;
    }
  });
});
const faqSection = document.querySelector(".faq-section");
const questions = faqSection.querySelectorAll(".question");

questions.forEach((q) => {
  q.addEventListener("click", () => {
    const answer = q.querySelector(".answer");
    const isOpen = answer.classList.contains("open");
    const icon = q.querySelector("i");
    const iconContainer = q.querySelector(".icon");

    questions.forEach((item) => {
      const itemAnswer = item.querySelector(".answer");
      const itemIcon = item.querySelector("i");
      const itemIconContainer = item.querySelector(".icon");

      itemAnswer.classList.remove("open");
      itemIcon.classList.remove("fa-arrow-down");
      itemIcon.classList.add("fa-arrow-left");
      itemIconContainer.style.backgroundColor = "white";
    });

    if (!isOpen) {
      answer.classList.add("open");
      icon.classList.remove("fa-arrow-left");
      icon.classList.add("fa-arrow-down");
      iconContainer.style.backgroundColor = "#a3ea29";
    }
  });
});
