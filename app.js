const { createApp } = Vue;
      createApp({
        data() {
          return {
            year: new Date().getFullYear(),
            images: [
              "./images/3.avif",
              "./images/4.avif",
              "./images/5.avif",
              "./images/1.avif",
              "./images/6.avif",
              "./images/7.avif",
            ],
            isMobileMenuOpen: false,
          };
        },
        methods: {
          toggleMenu() {
            this.isMobileMenuOpen = !this.isMobileMenuOpen;
          },
          closeMenu() {
            this.isMobileMenuOpen = false;
          },
        },
        mounted() {
          // Параллакс эффект
          const parallaxContainer = document.querySelector(
            ".parallax-container"
          );
          const layers = document.querySelectorAll(".parallax-layer");

          window.addEventListener("scroll", () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;

            layers.forEach((layer) => {
              const speed = layer.getAttribute("data-speed");
              const yPos = -(scrolled * (speed || 0.5));
              layer.style.transform = `translate3d(0, ${yPos}px, 0)`;
            });

            // Прозрачность шапки при скролле
            const header = document.querySelector("header");
            if (scrolled > 100) {
              header.style.backgroundColor = "rgba(18, 18, 18, 0.95)";
            } else {
              header.style.backgroundColor = "rgba(18, 18, 18, 0.9)";
            }
          });

          document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
            anchor.addEventListener("click", function (e) {
              e.preventDefault();

              const targetId = this.getAttribute("href");
              if (targetId === "#") return;

              const targetElement = document.querySelector(targetId);
              if (targetElement) {
                const elementPosition =
                  targetElement.getBoundingClientRect().top;
                const offsetPosition =
                  elementPosition + window.pageYOffset - 80;

                window.scrollTo({
                  top: offsetPosition,
                  behavior: "smooth",
                });
              }
            });
          });
        },
      }).mount("#app");