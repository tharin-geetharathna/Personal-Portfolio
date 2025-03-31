// Wrapped all javascript functionalities in a DOMContentLoaded event listener to ensure DOM is loaded before executing the code
document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------Project Slider---------------------------------------------
  // Initialize an empty array to store project data
  let projects = [];
  let currentIndex = 0;

  function loadProjects() {

    // Create a new XMLHttpRequest object
    const xhttp = new XMLHttpRequest();

    xhttp.onreadystatechange = function () {
       
      //Check if the request is complete and the status code is 200 (OK)
      if (this.readyState === 4){
        if (this.status === 200) {
          try{
            parseXML(this);
          }
          catch(error){
            console.log("Error parsing XML file");
        }
      }
        else{
          console.log("Failed to load projects.xml. Status code: " + this.status);
        }
      }
    };

    xhttp.open("GET", "/projects.xml", true); // Open connection to fetch XML File
    xhttp.send(); //Send the request
    }

  function parseXML(xml) {
    try{
        //Parse the XML response
        const xmlDoc = xml.responseXML;

        //Get all the project elements from the XML
        const projectElements = xmlDoc.getElementsByTagName("project");
    
        //For each element in the project in the XML file asign there content to variables
        for (let i = 0; i < projectElements.length; i++) {
          const name = projectElements[i].getElementsByTagName("name")[0].textContent;
          const image = projectElements[i].getElementsByTagName("image")[0].textContent;
          const alt = projectElements[i].getElementsByTagName("alt")[0].textContent;
          const description = projectElements[i].getElementsByTagName("description")[0].textContent;
          const features = projectElements[i].getElementsByTagName("features")[0].getElementsByTagName("feature");
          const tools = [];
          const featuresList = [];
          const toolElements = projectElements[i].getElementsByTagName("tool");
    
          //For each tool element in the XML file get their name and icon link and assign them to tools array as objects
          for (let j = 0; j < toolElements.length; j++) {
            tools.push({
              name: toolElements[j].getAttribute("name"),
              icon: toolElements[j].getAttribute("icon"),
            });
          }
    
          // Push the features in the XML file to the featuresList as object.
          for (let j = 0; j < features.length; j++) {
            featuresList.push({
              feature: features[j].textContent,
            });}
    
          
          // Push the project data to the projects array as object
          projects.push({ name, image, alt, description, tools,features:featuresList });
        }
    
        //  Display the project on the page calling the displayProject function
        displayProject(currentIndex);
      }
      catch(error){
        console.log("Error processing XML data. Error: " + error); // Handle errors when processing XML data
      }
  }

  function displayProject(index) {
    //Get a project's data from the projects array
    const project = projects[index];

    //Get elements from the html page and set their content

    document.getElementById("projectImage").src = project.image;
    document.getElementById("projectImage").alt = project.alt;
    document.getElementById("projectName").textContent = project.name;
    document.getElementById("projectDescription").textContent = project.description;
    const features = document.getElementById("features");
    features.innerHTML="";
    project.features.forEach(feature=>{
      const li = document.createElement("li");
      li.className = "features-project";
      li.style.listStyleType="disc";
      li.innerHTML = `
          <h3 class="feature-name">${feature.feature}</h3>
      `;
      features.appendChild(li);
    })

    const toolsContainer = document.getElementById("toolsContainer");
    toolsContainer.innerHTML = "";

    //For each tool in the project's tools array, create a new li element and set its content with image and name
    project.tools.forEach((tool) => {
      const li = document.createElement("li");
      li.className = "tools-used-item";
      li.innerHTML = `
        <div class="tool-img">
          <img src="${tool.icon}" alt="${tool.name}-tool">
          <h3 class="tool-name">${tool.name}</h3>
        </div>
      `;
      //Append the created element to the toolsContainer UL
      toolsContainer.appendChild(li);
    });


    //Get all the project elements from the HTML page
    const items = document.querySelectorAll(".projectAll-item");
    //Remove the active class from all the project elements
    items.forEach((item) => item.classList.remove("active"));

    //Add the active class to the project element at the current index displaying only that projects information
    items[0].classList.add("active");
  }


  //Navigation between projects
  function setupNavigation() {
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if(!prevBtn || !nextBtn){
      console.log("Error: Previous or Next button not found to navigate projects");
      return;
    }

    //Add event listeners for both previous and next buttons to diplsay the relevant index project only
    prevBtn.addEventListener("click", () => {
      currentIndex = currentIndex > 0 ? currentIndex - 1 : projects.length - 1;
      displayProject(currentIndex);
    });

    nextBtn.addEventListener("click", () => {
      currentIndex = currentIndex < projects.length - 1 ? currentIndex + 1 : 0;
      displayProject(currentIndex);
    });
  }

  //---------------------------- Navigation Menu for mobile devices--------------------------------------------

  const navMenu = document.querySelector(".nav-elements");
  const navCloseBtn = document.querySelector(".nav-close-btn");
  const navToggleBtn = document.querySelector(".nav-toggle-btn");
  const navLink = document.querySelectorAll(".nav-link");

  // Add functionalities if the toggle button is clicked navigation elements are showed
  if (navToggleBtn) {
    navToggleBtn.addEventListener("click", () => {
      navMenu.classList.add("show-list");
    });
  }

  // If the close button is clicked navigation elements are hidden
  if (navCloseBtn) {
    navCloseBtn.addEventListener("click", () => {
      navMenu.classList.remove("show-list");
    });
  }

  // Clicking on a navigation link hides the navigation elements
  const clickLink = () => {
    navMenu.classList.remove("show-list");
  };
  navLink.forEach((n) => n.addEventListener("click", clickLink));

  // ----------------------------------Header Shadow on Scroll-------------------------------------------------------
  const shadowHeader = () => {
    const header = document.querySelector(".header");
    window.scrollY >= 20 ? header.classList.add("shadow-header") : header.classList.remove("shadow-header");
  };
  window.addEventListener("scroll", shadowHeader);


  //----------------------------- Contact Form (Conditional Execution) ----------------------------------------------

  const contactForm = document.querySelector(".contact-form");
  const contactMessage = document.querySelector(".contact-message"); 
  const errorAlert=document.querySelector(".alert");

  if (contactForm && contactMessage) {
    emailjs.init("_aaGYnFD42_oa7OIb"); // Replace with your EmailJS Public Key

    const sendEmail = (e) => {
      e.preventDefault();

      const formData = {
        userName: document.getElementById("name").value.trim(),
        userEmail: document.getElementById("email").value.trim(),
        userTele: document.getElementById("teleno").value.trim(),
        userSubject: document.getElementById("subject").value.trim(),
        userMessage: document.getElementById("message").value.trim(),
      };

      if(!formData.userName){
        errorAlert.textContent = "Please enter a name to send a message";
        errorAlert.classList.add("alert");
        errorAlert.style.display = "block";
        errorAlert.style.zIndex = "1000";
          setTimeout(() => {
            errorAlert.textContent = "";
            errorAlert.style.display = "none";
          }, 3000);
        return
      }

      if(!formData.userEmail){
        errorAlert.textContent = "Please enter an email address to send a message";
        errorAlert.classList.add("alert");
        errorAlert.style.display = "block";
        errorAlert.style.zIndex = "1000";
          setTimeout(() => {
            errorAlert.textContent = "";
            errorAlert.style.display = "none";
          }, 3000);
        return
      }

      if(!formData.userSubject){
        errorAlert.textContent = "Please enter a subject for your message.";
        errorAlert.classList.add("alert");
        errorAlert.style.display = "block";
        errorAlert.style.zIndex = "1000";
          setTimeout(() => {
            errorAlert.textContent = "";
            errorAlert.style.display = "none";
          }, 3000);
        return
      }

      if(!formData.userMessage){
        errorAlert.textContent = "Please enter a message for your message.";
        errorAlert.classList.add("alert");
        errorAlert.style.display = "block";
        errorAlert.style.zIndex = "1000";
          setTimeout(() => {
            errorAlert.textContent = "";
            errorAlert.style.display = "none";
          }, 3000);
        return
      }

      if(formData.userTele&&(formData.userTele.length < 10|| formData.userTele.length > 10)){
        errorAlert.textContent = "Please enter a valid telephone number with 10 digits";
        errorAlert.classList.add("alert");
        errorAlert.style.display = "block";
        errorAlert.style.zIndex = "1000";
          setTimeout(() => {
            errorAlert.textContent = "";
            errorAlert.style.display = "none";
          }, 3000);
        return
      }

      else{
        emailjs.send("service_x40jxq7", "template_9jbceh4", {
          from_name: formData.userName,
          from_email: formData.userEmail,
          telephone: formData.userTele,
          subject: formData.userSubject,
          message: formData.userMessage,
          to_email: "tharinchammika@gmail.com",
        }).then(
          () => {
            contactMessage.textContent = "Message sent successfully!";
            contactMessage.style.color = "var(--boththemeblack)";
            contactMessage.style.fontWeight = "var(--font-bold)";
            contactMessage.style.display="block"
            contactMessage.style.padding="1rem 1.5rem";
            contactMessage.style.backgroundColor = "var(--lightgreen-color)";
            contactMessage.style.borderRadius = "1rem";
            contactMessage.style.animation = "appear .5s";
            contactForm.reset();
            setTimeout(() => {
              contactMessage.textContent = "";
              contactMessage.style.display="none"
            }, 3000);
          },
          () => {
            contactMessage.textContent = "Failed to send message. Please try again.";
            contactMessage.style.color = "var(--boththemeblack)";
            contactMessage.style.fontWeight = "var(--font-bold)";
            contactMessage.style.display="block"
            contactMessage.style.backgroundColor = "var(--red-color)";
            contactMessage.style.padding="1rem 1.5rem";
            contactMessage.style.borderRadius = "1rem";
            setTimeout(() => {
              contactMessage.textContent = "";
              contactMessage.style.display="none"
            }, 3000);
          }
        );
      }
    };

    contactForm.addEventListener("submit", sendEmail);
  }


  // -------------------------------------- Dark/Light Theme --------------------------------------------------

  const themeButton = document.getElementById("theme-button");
  const darkTheme = "dark-theme";
  const iconTheme = "ri-sun-line";

  // Get the current theme and icon from local storage
  const selectedTheme = localStorage.getItem("theme");
  const selectedIcon = localStorage.getItem("icon");

  // Checks the current theme, icon  inside the body and returns the corresponding theme and icon
  const getCurrentTheme = () => (document.body.classList.contains(darkTheme) ? "dark" : "light");
  const getCurrentIcon = () => (themeButton.classList.contains(iconTheme) ? "ri-moon-line" : "ri-sun-line");

  // If the theme is saved in local storage, add the corresponding class to the body and icon to the button
  if (selectedTheme) {
    document.body.classList[selectedTheme === "dark" ? "add" : "remove"](darkTheme);
    themeButton.classList[selectedIcon === "ri-moon-line" ? "add" : "remove"](iconTheme);
  }
  // when the theme button is clicked, toggle the darkTheme class on the body and icon
  themeButton.addEventListener("click", () => {
    document.body.classList.toggle(darkTheme);
    themeButton.classList.toggle(iconTheme);

    // Save the current theme and icon in local storage.

    localStorage.setItem("theme", getCurrentTheme());
    localStorage.setItem("icon", getCurrentIcon());
  });

  const scrollToTopLink = document.querySelector(".scroll-top");
    // Show/hide based on scroll position
    window.addEventListener("scroll", () => {
        if (window.scrollY > 200) {
            scrollToTopLink.style.display = "block";
        } else {
            scrollToTopLink.style.display = "none";
        }
    });

    // Initialize
    loadProjects();
    setupNavigation();
});