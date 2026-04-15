
// 1. Element Selectors
const authModal = document.querySelector('.auth-modal');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const loginBtnModal = document.querySelector('.login-btn-modal');
const closeBtnModal = document.querySelector('.close-btn-modal');
const profileBox = document.querySelector('.profile-box');
const avatarCircle = document.querySelector('.avatar-circle');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const backToTopBtn = document.getElementById("backToTop");

// 2. Auth Modal Logic (Login/Register Toggle)
if (registerLink) registerLink.addEventListener('click', () => authModal.classList.add('slide'));
if (loginLink) loginLink.addEventListener('click', () => authModal.classList.remove('slide'));

// Show Modal
if (loginBtnModal) {
    loginBtnModal.addEventListener('click', () => {
        authModal.classList.add('show');
        authModal.style.transform = 'scale(1) translateY(0)';
        authModal.style.opacity = '1';
    });
}

// Hide Modal
if (closeBtnModal) {
    closeBtnModal.addEventListener('click', () => {
        authModal.style.transform = 'scale(0.8) translateY(20px)';
        authModal.style.opacity = '0';
        // Wait for animation before removing classes
        setTimeout(() => authModal.classList.remove('show', 'slide'), 300);
    });
}

// 3. 3D Tilt Effect for Modal
if (authModal) {
    authModal.addEventListener('mousemove', (e) => {
        let xAxis = (window.innerWidth / 2 - e.pageX) / 25;
        let yAxis = (window.innerHeight / 2 - e.pageY) / 25;
        authModal.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg) scale(1)`;
    });

    authModal.addEventListener('mouseleave', () => {
        authModal.style.transform = `rotateY(0deg) rotateX(0deg) scale(1)`;
    });
}

// 4. Navigation (Hamburger & Profile)
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('show');
    });
}

if (avatarCircle) {
    avatarCircle.addEventListener('click', () => profileBox.classList.toggle('show'));
}

// 5. Scroll Effects (Back to Top & Reveal Animations)
window.addEventListener('scroll', () => {
    // Back to top button visibility
    if (backToTopBtn) {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show");
        } else {
            backToTopBtn.classList.remove("show");
        }
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// 6. Single Intersection Observer for All Reveal Elements
const revealObserverOptions = {
    threshold: 0.15 
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Remove the line below if you want animations to repeat every time you scroll up/down
            revealObserver.unobserve(entry.target);
        }
    });
}, revealObserverOptions);

// Target all 'reveal' classes once
document.querySelectorAll('.reveal, .reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
});

// Show Modal
if (loginBtnModal) {
    loginBtnModal.addEventListener('click', (e) => {
        e.preventDefault();
        authModal.classList.add('show');
    });
}

// Hide Modal
if (closeBtnModal) {
    closeBtnModal.addEventListener('click', () => {
        authModal.classList.remove('show');
        // Optional: Reset the registration slide if they close it
        setTimeout(() => authModal.classList.remove('slide'), 400);
    });
}

// Close when clicking outside the box
window.addEventListener('click', (e) => {
    if (e.target === authModal) {
        authModal.classList.remove('show');
    }
});

window.onclick = (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('show');
        }
};

const supabaseUrl = 'https://djxexnzqxbvdffnvpedp.supabase.co';
const supabaseKey = 'sb_publishable_7voWu2XOQb1ugu9MNV-QNQ_VOG81sX6'; // Get this from your API settings
const supabase = supabasejs.createClient(supabaseUrl, supabaseKey);

const registerForm = document.querySelector('.form-box.register form');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = registerForm.querySelector('input[name="email"]').value;
    const password = registerForm.querySelector('input[name="password"]').value;
    const name = registerForm.querySelector('input[name="name"]').value;

    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
            data: { display_name: name } // Stores the name in user metadata
        }
    });

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert("Check your email for the confirmation link!");
    }
});

const loginForm = document.querySelector('.form-box.login form');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[name="email"]').value;
    const password = loginForm.querySelector('input[name="password"]').value;

    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    });

    if (error) {
        alert("Login failed: " + error.message);
    } else {
        alert("Welcome back!");
        window.location.reload(); // Refresh to show logged-in state
    }
});

// Function to update UI based on Auth State
async function checkUser() {
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
        // User is logged in
        loginBtnModal.style.display = 'none';
        profileBox.style.display = 'flex';
        
        // Optional: Set the avatar initial from the metadata you saved
        const userName = user.user_metadata.display_name || "U";
        avatarCircle.textContent = userName.charAt(0).toUpperCase();
    } else {
        // No user logged in
        loginBtnModal.style.display = 'block';
        profileBox.style.display = 'none';
    }
}

// Run on page load
checkUser();

// Target the Logout link inside your dropdown
const logoutLink = document.querySelector('.dropdown a:last-child');

if (logoutLink) {
    logoutLink.addEventListener('click', async (e) => {
        e.preventDefault();
        const { error } = await supabase.auth.signOut();
        if (error) {
            console.error('Error logging out:', error.message);
        } else {
            alert("Signed out successfully!");
            window.location.reload();
        }
    });
}

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = registerForm.querySelector('input[name="email"]').value;
    const password = registerForm.querySelector('input[name="password"]').value;
    const name = registerForm.querySelector('input[name="name"]').value;

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
        alert("Error: " + error.message);
    } else {
        // Insert into your 'FLOOR' table
        const { error: dbError } = await supabase
            .from('FLOOR')
            .insert([{ Name: [name], Email: [email] }]); // Note: using arrays as per your table setup

        if (dbError) console.error("Database Insert Error:", dbError);
        alert("Check your email for the confirmation link!");
    }
});

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = registerForm.querySelector('input[name="email"]').value;
    const password = registerForm.querySelector('input[name="password"]').value;
    const name = registerForm.querySelector('input[name="name"]').value;

    // 1. Sign up the user in Supabase Auth
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    });

    if (error) {
        alert("Auth Error: " + error.message);
    } else {
        // 2. Insert the user into your 'FLOOR' table
        // Note: Using {name} and {email} because your table uses array types
        const { error: dbError } = await supabase
            .from('FLOOR')
            .insert([
                { 
                    Name: [name], 
                    Email: [email] 
                }
            ]);

        if (dbError) {
            console.error("Database Error:", dbError.message);
        } else {
            alert("Registration successful! Data added to FLOOR table.");
        }
    }
});