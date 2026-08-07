document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", function(e) {

      e.preventDefault();

      let section = this.getAttribute("href");

      if(section && section.startsWith("#")){

          document.querySelector(section).scrollIntoView({
              behavior: "smooth"
          });

      }

  });

});
