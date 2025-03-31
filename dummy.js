// // // Array to store project data
// // let projects = [];
// // let currentIndex = 0;

// // document.addEventListener("DOMContentLoaded", () => {
// //   // Project Slider
// //   function loadProjects() {
// //     const xhttp = new XMLHttpRequest();
// //     xhttp.onreadystatechange = function () {
// //       if (this.readyState === 4 && this.status === 200) {
// //         parseXML(this);
// //       }
// //     };
// //     xhttp.open("GET", "/projects.xml", true);
// //     xhttp.send();
// //   }

// //   function parseXML(xml) {
// //     const xmlDoc = xml.responseXML;
// //     const projectElements = xmlDoc.getElementsByTagName("project");

// //     for (let i = 0; i < projectElements.length; i++) {
// //       const name = projectElements[i].getElementsByTagName("name")[0].textContent;
// //       const image = projectElements[i].getElementsByTagName("image")[0].textContent;
// //       const description = projectElements[i].getElementsByTagName("description")[0].textContent;
// //       const tools = [];
// //       const toolElements = projectElements[i].getElementsByTagName("tool");

// //       for (let j = 0; j < toolElements.length; j++) {
// //         tools.push({
// //           name: toolElements[j].getAttribute("name"),
// //           icon: toolElements[j].getAttribute("icon"),
// //         });
// //       }

// //       projects.push({ name, image, description, tools });
// //     }

// //     displayProject(currentIndex);
// //   }

// //   function displayProject(index) {
// //     const project = projects[index];
// //     document.getElementById("projectImage").src = project.image;
// //     document.getElementById("projectName").textContent = project.name;
// //     document.getElementById("projectDescription").textContent = project.description;
// //     const toolsContainer = document.getElementById("toolsContainer");
// //     toolsContainer.innerHTML = "";

// //     project.tools.forEach((tool) => {
// //       const li = document.createElement("li");
// //       li.className = "tools-used-item";
// //       li.innerHTML = `
// //         <div class="tool-img">
// //           <img src="${tool.icon}" alt="${tool.name}-tool">
// //           <h3 class="tool-name">${tool.name}</h3>
// //         </div>
// //       `;
// //       toolsContainer.appendChild(li);
// //     });

// //     const items = document.querySelectorAll(".projectAll-item");
// //     items.forEach((item) => item.classList.remove("active"));
// //     items[0].classList.add("active");
// //   }

// //   function setupNavigation() {
// //     const prevBtn = document.querySelector(".prev-btn");
// //     const nextBtn = document.querySelector(".next-btn");

// //     prevBtn.addEventListener("click", () => {
// //       currentIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
// //       displayProject(currentIndex);
// //     });

// //     nextBtn.addEventListener("click", () => {
// //       currentIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
// //       displayProject(currentIndex);
// //     });
// //   }

// //   // Navigation Menu
// //   const navMenu = document.querySelector(".nav-elements");
// //   const navCloseBtn = document.querySelector(".nav-close-btn");
// //   const navToggleBtn = document.querySelector(".nav-toggle-btn");
// //   const navLink = document.querySelectorAll(".nav-link");

// //   if (navToggleBtn) {
// //     navToggleBtn.addEventListener("click", () => {
// //       navMenu.classList.add("show-list");
// //     });
// //   }
// //   if (navCloseBtn) {
// //     navCloseBtn.addEventListener("click", () => {
// //       navMenu.classList.remove("show-list");
// //     });
// //   }

// //   const clickLink = () => {
// //     navMenu.classList.remove("show-list");
// //   };
// //   navLink.forEach((n) => n.addEventListener("click", clickLink));

// //   // Header Shadow on Scroll
// //   const shadowHeader = () => {
// //     const header = document.querySelector(".header");
// //     window.scrollY >= 20 ? header.classList.add("shadow-header") : header.classList.remove("shadow-header");
// //   };
// //   window.addEventListener("scroll", shadowHeader);

// //   // Dark/Light Theme
// //   const themeButton = document.getElementById("theme-button");
// //   const darkTheme = "dark-theme";
// //   const iconTheme = "ri-sun-line";

// //   const selectedTheme = localStorage.getItem("theme");
// //   const selectedIcon = localStorage.getItem("icon");

// //   const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? "dark" : "light");
// //   const getCurrentIcon = () => (themeButton.classList.contains(iconTheme) ? "ri-moon-line" : "ri-sun-line");

// //   if (selectedTheme) {
// //     document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
// //     themeButton.classList[selectedIcon === "ri-moon-line" ? "add" : "remove"](iconTheme);
// //   }

// //   themeButton.addEventListener("click", () => {
// //     document.body.classList.toggle(darkTheme);
// //     themeButton.classList.toggle(iconTheme);
// //     localStorage.setItem("theme", getCurrentTheme());
// //     localStorage.setItem("icon", getCurrentIcon());
// //   });

// //   // Initialize
// //   loadProjects();
// //   setupNavigation();
// // });

// // Array to store project data
// let projects = [];
// let currentIndex = 0;

// document.addEventListener("DOMContentLoaded", () => {
//   // Project Slider
//   function loadProjects() {
//     const xhttp = new XMLHttpRequest();
//     xhttp.onreadystatechange = function () {
//       if (this.readyState === 4) {
//         if (this.status === 200) {
//           // Successfully loaded the XML file
//           parseXML(this);
//         } else {
//           // Handle errors (e.g., 404, 500)
//           console.error(`Failed to load projects.xml: Status ${this.status} - ${this.statusText}`);
//           alert("Error loading projects. Please check the console for details.");
//         }
//       }
//     };
//     xhttp.onerror = function () {
//       // Handle network errors
//       console.error("Network error occurred while trying to load projects.xml.");
//       alert("Network error occurred while loading projects. Please check your connection.");
//     };
//     // Update the path to your XML file if needed
//     xhttp.open("GET", "/projects.xml", true);
//     xhttp.send();
//   }

//   function parseXML(xml) {
//     try {
//       const xmlDoc = xml.responseXML;
//       if (!xmlDoc) {
//         console.error("Failed to parse XML: Response is not a valid XML document.");
//         alert("Error parsing project data. Please check the console for details.");
//         return;
//       }

//       const projectElements = xmlDoc.getElementsByTagName("project");
//       if (projectElements.length === 0) {
//         console.warn("No projects found in projects.xml.");
//         return;
//       }

//       for (let i = 0; i < projectElements.length; i++) {
//         const name = projectElements[i].getElementsByTagName("name")[0]?.textContent || "Unnamed Project";
//         const image = projectElements[i].getElementsByTagName("image")[0]?.textContent || "";
//         const description = projectElements[i].getElementsByTagName("description")[0]?.textContent || "No description";
//         const features = projectElements[i].getElementsByTagName("features")[0]?.getElementsByTagName("feature") || [];
//         const tools = [];
//         const featuresList = [];
//         const toolElements = projectElements[i].getElementsByTagName("tool");

//         for (let j = 0; j < toolElements.length; j++) {
//           tools.push({
//             name: toolElements[j].getAttribute("name") || "Unknown Tool",
//             icon: toolElements[j].getAttribute("icon") || "",
//           });
//         }
//         for (let j = 0; j < features.length; j++) {
//           featuresList.push({
//             feature: features[j].textContent || "No feature",
//           });
//         }

//         projects.push({ name, image, description, tools, features: featuresList });
//       }

//       if (projects.length > 0) {
//         displayProject(currentIndex);
//       } else {
//         console.warn("No projects were loaded from the XML file.");
//       }
//     } catch (error) {
//       console.error("Error parsing XML:", error);
//       alert("Error parsing project data. Please check the console for details.");
//     }
//   }

//   function displayProject(index) {
//     const project = projects[index];
//     if (!project) {
//       console.error("No project found at index:", index);
//       return;
//     }

//     document.getElementById("projectImage").src = project.image;
//     document.getElementById("projectName").textContent = project.name;
//     document.getElementById("projectDescription").textContent = project.description;

//     const features = document.getElementById("features");
//     features.innerHTML = "";
//     project.features.forEach((feature) => {
//       const li = document.createElement("li");
//       li.className = "features-project";
//       li.innerHTML = `
//           <h3 class="feature-name">${feature.feature}</h3>
//       `;
//       features.appendChild(li);
//     });

//     const toolsContainer = document.getElementById("toolsContainer");
//     toolsContainer.innerHTML = "";

//     project.tools.forEach((tool) => {
//       const li = document.createElement("li");
//       li.className = "tools-used-item";
//       li.innerHTML = `
//         <div class="tool-img">
//           <img src="${tool.icon}" alt="${tool.name}-tool">
//           <h3 class="tool-name">${tool.name}</h3>
//         </div>
//       `;
//       toolsContainer.appendChild(li);
//     });

//     const items = document.querySelectorAll(".projectAll-item");
//     items.forEach((item) => item.classList.remove("active"));
//     if (items[0]) {
//       items[0].classList.add("active");
//     }
//   }

//   function setupNavigation() {
//     const prevBtn = document.querySelector(".prev-btn");
//     const nextBtn = document.querySelector(".next-btn");

//     prevBtn.addEventListener("click", () => {
//       currentIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
//       displayProject(currentIndex);
//     });

//     nextBtn.addEventListener("click", () => {
//       currentIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
//       displayProject(currentIndex);
//     });
//   }

//   // Navigation Menu
//   const navMenu = document.querySelector(".nav-elements");
//   const navCloseBtn = document.querySelector(".nav-close-btn");
//   const navToggleBtn = document.querySelector(".nav-toggle-btn");
//   const navLink = document.querySelectorAll(".nav-link");

//   if (navToggleBtn) {
//     navToggleBtn.addEventListener("click", () => {
//       navMenu.classList.add("show-list");
//     });
//   }
//   if (navCloseBtn) {
//     navCloseBtn.addEventListener("click", () => {
//       navMenu.classList.remove("show-list");
//     });
//   }

//   const clickLink = () => {
//     navMenu.classList.remove("show-list");
//   };
//   navLink.forEach((n) => n.addEventListener("click", clickLink));

//   // Header Shadow on Scroll
//   const shadowHeader = () => {
//     const header = document.querySelector(".header");
//     window.scrollY >= 20 ? header.classList.add("shadow-header") : header.classList.remove("shadow-header");
//   };
//   window.addEventListener("scroll", shadowHeader);

//   // Contact Form with EmailJS
//   const contactForm = document.querySelector(".contact-form");
//   const contactMessage = document.querySelector(".contact-mesage");

//   // Initialize EmailJS with your Public Key
//   emailjs.init("_aaGYnFD42_oa7OIb");

//   const sendEmail = (e) => {
//     e.preventDefault();

//     const formData = {
//       userName: document.getElementById("name").value,
//       userEmail: document.getElementById("email").value,
//       userTele: document.getElementById("teleno").value,
//       userSubject: document.getElementById("subject").value,
//       userMessage: document.getElementById("message").value,
//     };

//     emailjs
//       .send("service_x40jxq7", "template_9jbceh4", {
//         from_name: formData.userName,
//         from_email: formData.userEmail,
//         telephone: formData.userTele,
//         subject: formData.userSubject,
//         message: formData.userMessage,
//         to_email: "tharinchammika@gmail.com",
//       })
//       .then(
//         function (response) {
//           contactMessage.textContent = "Message sent successfully!";
//           contactMessage.style.color = "green";
//           contactForm.reset();
//           setTimeout(() => {
//             contactMessage.textContent = "";
//           }, 3000);
//         },
//         function (error) {
//           contactMessage.textContent = "Failed to send message. Please try again.";
//           contactMessage.style.color = "red";
//           setTimeout(() => {
//             contactMessage.textContent = "";
//           }, 3000);
//         }
//       );
//   };

//   contactForm.addEventListener("submit", sendEmail);

//   // Dark/Light Theme
//   const themeButton = document.getElementById("theme-button");
//   const darkTheme = "dark-theme";
//   const iconTheme = "ri-sun-line";

//   const selectedTheme = localStorage.getItem("theme");
//   const selectedIcon = localStorage.getItem("icon");

//   const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? "dark" : "light");
//   const getCurrentIcon = () => (themeButton.classList.contains(iconTheme) ? "ri-moon-line" : "ri-sun-line");

//   if (selectedTheme) {
//     document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
//     themeButton.classList[selectedIcon === "ri-moon-line" ? "add" : "remove"](iconTheme);
//   }

//   themeButton.addEventListener("click", () => {
//     document.body.classList.toggle(darkTheme);
//     themeButton.classList.toggle(iconTheme);
//     localStorage.setItem("theme", getCurrentTheme());
//     localStorage.setItem("icon", getCurrentIcon());
//   });

//   // Initialize
//   loadProjects();
//   setupNavigation();
// });


// Array to store project data
// Array to store project data
// Array to store project data
// Array to store project data
// Array to store project data
// Array to store project data
let projects = [];
let currentIndex = 0;

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM fully loaded");

  // Project Slider
  function loadProjects() {
    const xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function () {
      if (this.readyState === 4 && this.status === 200) {
        parseXML(this);
      }
    };
    xhttp.open("GET", "/projects.xml", true); // Adjust path as needed
    xhttp.send();
  }

  function parseXML(xml) {
    const xmlDoc = xml.responseXML;
    const projectElements = xmlDoc.getElementsByTagName("project");

    for (let i = 0; i < projectElements.length; i++) {
      const name = projectElements[i].getElementsByTagName("name")[0].textContent;
      const image = projectElements[i].getElementsByTagName("image")[0].textContent;
      const description = projectElements[i].getElementsByTagName("description")[0].textContent;
      const features = projectElements[i].getElementsByTagName("features")[0].getElementsByTagName("feature");
      const tools = [];
      const featuresList = [];
      const toolElements = projectElements[i].getElementsByTagName("tool");

      for (let j = 0; j < toolElements.length; j++) {
        tools.push({
          name: toolElements[j].getAttribute("name"),
          icon: toolElements[j].getAttribute("icon"),
        });
      }
      for (let j = 0; j < features.length; j++) {
        featuresList.push({
          feature: features[j].textContent,
        });
      }

      projects.push({ name, image, description, tools, features: featuresList });
    }

    displayProject(currentIndex);
  }

  function displayProject(index) {
    const projectImage = document.getElementById("projectImage");
    const projectName = document.getElementById("projectName");
    const projectDescription = document.getElementById("projectDescription");
    const features = document.getElementById("features");
    const toolsContainer = document.getElementById("toolsContainer");
    const items = document.querySelectorAll(".projectAll-item");

    if (projectImage && projectName && projectDescription && features && toolsContainer && items.length > 0) {
      const project = projects[index];
      projectImage.src = project.image;
      projectName.textContent = project.name;
      projectDescription.textContent = project.description;
      features.innerHTML = "";
      project.features.forEach(feature => {
        const li = document.createElement("li");
        li.className = "features-project";
        li.innerHTML = `<h3 class="feature-name">${feature.feature}</h3>`;
        features.appendChild(li);
      });

      toolsContainer.innerHTML = "";
      project.tools.forEach(tool => {
        const li = document.createElement("li");
        li.className = "tools-used-item";
        li.innerHTML = `
          <div class="tool-img">
            <img src="${tool.icon}" alt="${tool.name}-tool">
            <h3 class="tool-name">${tool.name}</h3>
          </div>
        `;
        toolsContainer.appendChild(li);
      });

      items.forEach(item => item.classList.remove("active"));
      items[0].classList.add("active");
    }
  }

  function setupNavigation() {
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
        displayProject(currentIndex);
      });

      nextBtn.addEventListener("click", () => {
        currentIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
        displayProject(currentIndex);
      });
    }
  }

  // Navigation Menu
  const navMenu = document.querySelector(".nav-elements");
  const navCloseBtn = document.querySelector(".nav-close-btn");
  const navToggleBtn = document.querySelector(".nav-toggle-btn");
  const navLink = document.querySelectorAll(".nav-link");

  if (navToggleBtn) {
    navToggleBtn.addEventListener("click", () => {
      if (navMenu) navMenu.classList.add("show-list");
    });
  }
  if (navCloseBtn) {
    navCloseBtn.addEventListener("click", () => {
      if (navMenu) navMenu.classList.remove("show-list");
    });
  }

  const clickLink = () => {
    if (navMenu) navMenu.classList.remove("show-list");
  };
  navLink.forEach(n => n.addEventListener("click", clickLink));

  // Header Shadow on Scroll
  const shadowHeader = () => {
    const header = document.querySelector(".header");
    if (header) {
      window.scrollY >= 20 ? header.classList.add("shadow-header") : header.classList.remove("shadow-header");
    }
  };
  window.addEventListener("scroll", shadowHeader);

  // Contact Form (Conditional Execution)
  const contactForm = document.querySelector(".contact-form");
  const contactMessage = document.querySelector(".contact-message");

  if (contactForm && contactMessage) {
    console.log("Contact form found:", contactForm);
    console.log("Contact message element found:", contactMessage);

    emailjs.init("_aaGYnFD42_oa7OIb"); // Replace with your actual EmailJS Public Key

    const sendEmail = (e) => {
      console.log("Form submission triggered");
      e.preventDefault();
      console.log("Default form submission prevented");

      const formData = {
        userName: document.getElementById("name").value.trim(),
        userEmail: document.getElementById("email").value.trim(),
        userTele: document.getElementById("teleno").value.trim(),
        userSubject: document.getElementById("subject").value.trim(),
        userMessage: document.getElementById("message").value.trim(),
      };

      console.log("Form data:", formData);

      // Validate form data
      if (!formData.userName || !formData.userEmail || !formData.userMessage) {
        console.log("Validation failed: Required fields missing");
        contactMessage.textContent = "Please fill in all required fields.";
        contactMessage.style.color = "red";
        setTimeout(() => {
          contactMessage.textContent = "";
        }, 3000);
        return;
      }

      console.log("Sending email via EmailJS");
      emailjs.send("service_x40jxq7", "template_9jbceh4", {
        from_name: formData.userName,
        from_email: formData.userEmail,
        telephone: formData.userTele,
        subject: formData.userSubject,
        message: formData.userMessage,
        to_email: "tharinchammika@gmail.com",
      }).then(
        () => {
          console.log("Email sent successfully");
          contactMessage.textContent = "Message sent successfully!";
          contactMessage.style.color = "green";
          contactForm.reset();
          setTimeout(() => {
            contactMessage.textContent = "";
          }, 3000);
        },
        (error) => {
          console.log("Email sending failed:", error);
          contactMessage.textContent = "Failed to send message. Please try again.";
          contactMessage.style.color = "red";
          setTimeout(() => {
            contactMessage.textContent = "";
          }, 3000);
        }
      );
    };

    // Attach the event listener and confirm
    contactForm.addEventListener("submit", sendEmail);
    console.log("Submit event listener attached to contact form");
  } else {
    console.log("Contact form or message element not found");
  }

  // Dark/Light Theme
  const themeButton = document.getElementById("theme-button");
  if (themeButton) {
    const darkTheme = "dark-theme";
    const iconTheme = "ri-sun-line";

    const selectedTheme = localStorage.getItem("theme");
    const selectedIcon = localStorage.getItem("icon");

    if (selectedTheme) {
      document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
      themeButton.classList[selectedIcon === "ri-moon-line" ? "add" : "remove"](iconTheme);
    }

    themeButton.addEventListener("click", () => {
      document.body.classList.toggle(darkTheme);
      themeButton.classList.toggle(iconTheme);
      localStorage.setItem("theme", document.body.classList.contains(darkTheme) ? "dark" : "light");
      localStorage.setItem("icon", themeButton.classList.contains(iconTheme) ? "ri-moon-line" : "ri-sun-line");
    });
  }

  // Initialize
  loadProjects();
  setupNavigation();
});