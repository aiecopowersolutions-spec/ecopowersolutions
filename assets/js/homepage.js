document.addEventListener('DOMContentLoaded', function () {
      var revealElements = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('in-view');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });

        revealElements.forEach(function (element) {
          observer.observe(element);
        });
      } else {
        revealElements.forEach(function (element) {
          element.classList.add('in-view');
        });
      }


      var credentialCarousel = document.querySelector('.credential-carousel');
      if (credentialCarousel) {
        var credentialTrack = credentialCarousel.querySelector('.credential-track');
        var credentialGroup = credentialCarousel.querySelector('.credential-group');
        var credentialPosition = 0;
        var credentialLastFrame = performance.now();
        var credentialPaused = false;
        var credentialSpeed = 34;

        function moveCredentials(frameTime) {
          var elapsedSeconds = Math.min((frameTime - credentialLastFrame) / 1000, 0.05);
          credentialLastFrame = frameTime;

          if (!credentialPaused && credentialTrack && credentialGroup) {
            var loopWidth = credentialGroup.getBoundingClientRect().width;

            if (loopWidth > 0) {
              credentialPosition += credentialSpeed * elapsedSeconds;

              if (credentialPosition >= loopWidth) {
                credentialPosition -= loopWidth;
              }

              credentialTrack.style.transform = 'translate3d(' + (-credentialPosition) + 'px, 0, 0)';
            }
          }

          window.requestAnimationFrame(moveCredentials);
        }

        credentialCarousel.addEventListener('mouseenter', function () {
          credentialPaused = true;
        });

        credentialCarousel.addEventListener('mouseleave', function () {
          credentialPaused = false;
          credentialLastFrame = performance.now();
        });

        credentialCarousel.addEventListener('focusin', function () {
          credentialPaused = true;
        });

        credentialCarousel.addEventListener('focusout', function () {
          credentialPaused = false;
          credentialLastFrame = performance.now();
        });

        document.addEventListener('visibilitychange', function () {
          credentialPaused = document.hidden;
          credentialLastFrame = performance.now();
        });

        window.requestAnimationFrame(moveCredentials);
      }

    });
