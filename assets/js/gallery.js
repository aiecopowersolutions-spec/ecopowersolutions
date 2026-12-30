/*
     * Detect successfully loaded gallery images
     */

    document
      .querySelectorAll(".photo-button img")
      .forEach(function (img) {

        function ready() {
          img.parentElement.classList.add(
            "has-image"
          );
        }


        if (
          img.complete &&
          img.naturalWidth
        ) {
          ready();
        } else {
          img.addEventListener(
            "load",
            ready
          );
        }


        img.addEventListener(
          "error",
          function () {

            img.hidden = true;

            var zoomLabel =
              img.parentElement.querySelector(
                ".zoom-label"
              );

            if (zoomLabel) {
              zoomLabel.hidden = true;
            }

            img.parentElement.disabled = true;

          }
        );
      });


    /*
     * Project photo lightbox
     */

    var lightbox =
      document.getElementById(
        "lightbox"
      );

    var largeImage =
      lightbox.querySelector("img");

    var closeButton =
      lightbox.querySelector(
        ".lightbox-close"
      );

    var lastLightboxTrigger = null;


    document
      .querySelectorAll(".photo-button")
      .forEach(function (button) {

        button.addEventListener(
          "click",
          function () {

            var img =
              button.querySelector("img");

            if (
              !img ||
              !img.src ||
              button.disabled
            ) {
              return;
            }

            lastLightboxTrigger =
              button;

            largeImage.src =
              img.src;

            largeImage.alt =
              img.alt || "Expanded project photo";

            lightbox.classList.add(
              "open"
            );

            document.body.classList.add(
              "modal-open"
            );

            closeButton.focus();

          }
        );

      });


    function closeLightbox() {

      lightbox.classList.remove(
        "open"
      );

      largeImage.src = "";
      largeImage.alt = "";

      /*
       * Only remove the body lock if the
       * shared contact modal is not open.
       */

      var contactModal =
        document.getElementById(
          "contactModal"
        );

      if (
        !contactModal ||
        !contactModal.classList.contains(
          "open"
        )
      ) {
        document.body.classList.remove(
          "modal-open"
        );
      }


      if (lastLightboxTrigger) {
        lastLightboxTrigger.focus();
      }

    }


    closeButton.addEventListener(
      "click",
      closeLightbox
    );


    lightbox.addEventListener(
      "click",
      function (event) {

        if (event.target === lightbox) {
          closeLightbox();
        }

      }
    );


    /*
     * Escape handling for gallery lightbox only.
     *
     * The contact modal has its own Escape
     * handling inside /assets/js/contact-modal.js.
     */

    document.addEventListener(
      "keydown",
      function (event) {

        if (
          event.key === "Escape" &&
          lightbox.classList.contains(
            "open"
          )
        ) {
          closeLightbox();
        }

      }
    );
