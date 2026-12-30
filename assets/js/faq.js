document
      .querySelectorAll("details")
      .forEach(function (item) {
        item.addEventListener(
          "toggle",
          function () {
            if (item.open) {
              document
                .querySelectorAll("details[open]")
                .forEach(function (other) {
                  if (other !== item) {
                    other.open = false;
                  }
                });
            }
          }
        );
      });
