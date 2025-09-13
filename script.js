// Function to load HTML components
function loadHTML(id, file) {
    fetch(file)
        .then(response => response.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
            setActiveLink();
            initNav();
        })
        .catch(err => console.error('Failed to load component: ', err));
}

// Set active link and reset mobile menu
function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop();
    const currentHash = window.location.hash.substring(1);
    const links = document.querySelectorAll('.nav-link, .mobile-nav-link');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const [linkPage, linkHash] = href.split('#');
            if (linkPage === currentPage && (linkHash === currentHash || (!linkHash && !currentHash))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        }
    });

    // Reset mobile menu state
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.remove('open');
    }
}

// Initialize navigation functionality
function initNav() {
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (!menuToggle || !mobileMenu) {
        console.error('Mobile menu elements not found:', { menuToggle, mobileMenu });
        return;
    }

    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    const currentPage = window.location.pathname.split('/').pop();
    
    // Remove existing listeners
    navLinks.forEach(link => {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
    });

    // Re-query links
    const updatedNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
    updatedNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.includes('#')) {
                const [linkPage, linkHash] = href.split('#');
                if (linkPage === currentPage || linkPage === '') {
                    e.preventDefault();
                    if (linkHash) {
                        window.location.hash = '#' + linkHash;
                    }
                    setActiveLink();
                }
            }
            updatedNavLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Remove existing toggle listener
    const newToggle = menuToggle.cloneNode(true);
    menuToggle.parentNode.replaceChild(newToggle, menuToggle);
    
    newToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('open');
    });
    
    document.addEventListener('click', function(event) {
        if (!mobileMenu.contains(event.target) && !newToggle.contains(event.target)) {
            mobileMenu.classList.remove('open');
        }
    });
    
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        const newLink = link.cloneNode(true);
        link.parentNode.replaceChild(newLink, link);
        newLink.addEventListener('click', function() {
            mobileMenu.classList.remove('open');
        });
    });
}

// Load components on DOM ready
document.addEventListener('DOMContentLoaded', function() {
    loadHTML('navbar-placeholder', 'navbar.html');
    loadHTML('footer-placeholder', 'footer.html');
});

// Handle navigation for SPA-like behavior
window.addEventListener('popstate', function() {
    loadHTML('navbar-placeholder', 'navbar.html');
});
 
// contact form submission 
  document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
//api endpoint 
    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": getCookie("csrftoken") // for Django CSRF
        },
        body: JSON.stringify({ name, email, message })
      });

      const data = await response.json();

      if (response.ok) {
        document.getElementById("responseMsg").textContent = "Message sent successfully!";
        document.getElementById("responseMsg").className = "text-green-600";
        document.getElementById("contactForm").reset();
      } else {
        document.getElementById("responseMsg").textContent = data.error || "Something went wrong.";
        document.getElementById("responseMsg").className = "text-red-600";
      }
    } catch (error) {
      document.getElementById("responseMsg").textContent = "Error connecting to server.";
      document.getElementById("responseMsg").className = "text-red-600";
    }
  });

  // Helper: Get CSRF Token from cookies
  function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== "") {
      const cookies = document.cookie.split(";");
      for (let i = 0; i < cookies.length; i++) {
        const cookie = cookies[i].trim();
        if (cookie.substring(0, name.length + 1) === (name + "=")) {
          cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
          break;
        }
      }
    }
    return cookieValue;
  }


