 gsap.registerPlugin(TextPlugin);

    const words = ["Web Developer", "Web Designer"];
    let i = 0;

    function changeWord() {
      gsap.to(".title", {
        duration: 1,
        text: words[i],
        onComplete: () => {
          i = (i + 1) % words.length; 
          setTimeout(changeWord, 1500); 
        }
      });
    }

    changeWord();
  gsap.registerPlugin(ScrollTrigger);

    gsap.from(".imag", {
      x: -100, 
      opacity: 0, 
      duration: 1, 
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%"
      }
    });

 
    gsap.from(".text5", {
      x: 100, 
      opacity: 0, 
      duration: 1, 
      delay: 0.3,
      scrollTrigger: {
        trigger: "#about",
        start: "top 80%"
      }
    });

    gsap.from("#service h2", {
      y:-50, 
      opacity:0, 
      duration:1, 
      scrollTrigger: {
        trigger: "#service",
        start: "top 80%"
      }
    });
    gsap.from([".line1", ".line2"], {
      scaleX:0, 
      opacity:0, 
      duration:0.8, 
      stagger:0.2,
      scrollTrigger: {
        trigger: "#service",
        start: "top 80%"
      }
    });

    // أنيميشن الكروت
    gsap.from(".card", {
      y:100, 
      opacity:0, 
      duration:1, 
      stagger:0.3,
      scrollTrigger: {
        trigger: ".parent-card",
        start: "top 85%"
      }
    });
     window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
  gsap.from(".navbar", {
    y: -100,
    duration: 1,
    ease: "bounce"
  });

  // Header texts
  gsap.from("#head h3", {opacity: 0, y: 30, duration: 1, delay: 0.5});
  gsap.from("#head h1", {opacity: 0, y: 30, duration: 1, delay: 1});
  gsap.from("#head h4", {opacity: 0, y: 30, duration: 1, delay: 1.5});

  // Services cards (تتحرك واحدة واحدة)
  gsap.from("#service .card", {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.3,
    scrollTrigger: {
      trigger: "#service",
      start: "top 80%", 
    }
  });