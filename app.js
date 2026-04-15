/**
 * Nexus Social Media App
 * Main application logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // ===== DOM References =====
  const loginPage = document.getElementById('loginPage');
  const feedPage = document.getElementById('feedPage');
  const pageTransition = document.getElementById('pageTransition');
  const formMessage = document.getElementById('formMessage');

  // Auth tabs
  const loginTab = document.getElementById('loginTab');
  const signupTab = document.getElementById('signupTab');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  // Modal
  const createPostModal = document.getElementById('createPostModal');
  const createPostInput = document.getElementById('createPostInput');
  const closeModal = document.getElementById('closeModal');
  const modalTextarea = document.getElementById('modalTextarea');
  const publishPostBtn = document.getElementById('publishPostBtn');

  // Toast
  const toastContainer = document.getElementById('toastContainer');

  // ===== SIMULATED USER DB =====
  const users = {
    'demo@nexus.com': { password: 'demo123', name: 'Alex Chen', handle: '@alexchen' },
    'admin@nexus.com': { password: 'admin123', name: 'Admin User', handle: '@admin' }
  };

  // ===== AUTH TAB SWITCHING =====
  function switchTab(tab) {
    const isLogin = tab === 'login';
    
    loginTab.classList.toggle('active', isLogin);
    signupTab.classList.toggle('active', !isLogin);
    loginForm.style.display = isLogin ? 'flex' : 'none';
    signupForm.style.display = isLogin ? 'none' : 'flex';
    
    // Update header text
    const cardTitle = document.querySelector('.login-card h2');
    const cardSubtitle = document.querySelector('.login-subtitle');
    
    if (isLogin) {
      cardTitle.textContent = 'Welcome back';
      cardSubtitle.textContent = 'Sign in to continue your journey';
    } else {
      cardTitle.textContent = 'Join Nexus';
      cardSubtitle.textContent = 'Create an account to get started';
    }
    
    hideMessage();
  }

  loginTab.addEventListener('click', () => switchTab('login'));
  signupTab.addEventListener('click', () => switchTab('signup'));

  // ===== FORM MESSAGE =====
  function showMessage(text, type = 'error') {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
  }

  function hideMessage() {
    formMessage.className = 'form-message';
    formMessage.textContent = '';
  }

  // ===== PASSWORD TOGGLE =====
  function setupPasswordToggle(toggleId, inputId) {
    const toggle = document.getElementById(toggleId);
    const input = document.getElementById(inputId);
    
    if (!toggle || !input) return;
    
    toggle.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      toggle.textContent = isPassword ? '🙈' : '👁️';
    });
  }

  setupPasswordToggle('toggleLoginPassword', 'loginPassword');
  setupPasswordToggle('toggleSignupPassword', 'signupPassword');

  // ===== LOGIN HANDLER =====
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const loginBtn = document.getElementById('loginBtn');
    
    // Validation
    if (!email || !password) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    // Show loading state
    loginBtn.innerHTML = '<span><div class="spinner"></div> Signing in...</span>';
    loginBtn.disabled = true;

    // Simulate API call
    await delay(1500);

    const user = users[email];
    if (user && user.password === password) {
      showMessage('Login successful! Redirecting...', 'success');
      
      await delay(800);
      navigateToFeed();
    } else {
      showMessage('Invalid email or password. Try demo@nexus.com / demo123', 'error');
      loginBtn.innerHTML = '<span>Sign In →</span>';
      loginBtn.disabled = false;
      
      // Shake animation
      loginBtn.style.animation = 'none';
      loginBtn.offsetHeight; // trigger reflow
      loginBtn.style.animation = '';
    }
  });

  // ===== SIGNUP HANDLER =====
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('signupConfirm').value;
    const signupBtn = document.getElementById('signupBtn');

    // Validation
    if (!name || !email || !password || !confirm) {
      showMessage('Please fill in all fields', 'error');
      return;
    }

    if (password.length < 6) {
      showMessage('Password must be at least 6 characters', 'error');
      return;
    }

    if (password !== confirm) {
      showMessage('Passwords do not match', 'error');
      return;
    }

    if (users[email]) {
      showMessage('An account with this email already exists', 'error');
      return;
    }

    // Loading
    signupBtn.innerHTML = '<span><div class="spinner"></div> Creating account...</span>';
    signupBtn.disabled = true;

    await delay(2000);

    // Register user
    users[email] = { password, name, handle: '@' + name.toLowerCase().replace(/\s/g, '') };
    
    showMessage('Account created successfully! Redirecting...', 'success');
    
    await delay(800);
    navigateToFeed();
  });

  // ===== SOCIAL LOGIN =====
  document.getElementById('googleLogin').addEventListener('click', async () => {
    showMessage('Connecting to Google...', 'success');
    await delay(1500);
    navigateToFeed();
  });

  document.getElementById('githubLogin').addEventListener('click', async () => {
    showMessage('Connecting to GitHub...', 'success');
    await delay(1500);
    navigateToFeed();
  });

  // ===== PAGE NAVIGATION =====
  function navigateToFeed() {
    pageTransition.classList.add('active');
    
    setTimeout(() => {
      loginPage.style.display = 'none';
      feedPage.style.display = 'block';
      
      setTimeout(() => {
        pageTransition.classList.remove('active');
        showToast('Welcome to Nexus! 🎉', 'success');
      }, 300);
    }, 500);
  }

  function navigateToLogin() {
    pageTransition.classList.add('active');
    
    setTimeout(() => {
      feedPage.style.display = 'none';
      loginPage.style.display = 'flex';
      
      // Reset forms
      loginForm.reset();
      if (signupForm) signupForm.reset();
      switchTab('login');
      hideMessage();
      
      const loginBtn = document.getElementById('loginBtn');
      loginBtn.innerHTML = '<span>Sign In →</span>';
      loginBtn.disabled = false;
      
      setTimeout(() => {
        pageTransition.classList.remove('active');
      }, 300);
    }, 500);
  }

  // ===== LOGOUT =====
  document.getElementById('logoutBtn').addEventListener('click', () => {
    navigateToLogin();
  });

  // ===== LIKE FUNCTIONALITY =====
  document.querySelectorAll('[data-action="like"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const isLiked = btn.classList.toggle('liked');
      const icon = btn.querySelector('.action-icon');
      const label = btn.querySelector('span:last-child');
      
      if (isLiked) {
        icon.textContent = '❤️';
        label.textContent = 'Liked';
        showToast('Post liked! ❤️', 'info');
      } else {
        icon.textContent = '♡';
        label.textContent = 'Like';
      }
    });
  });

  // ===== SAVE FUNCTIONALITY =====
  document.querySelectorAll('[data-action="save"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const isSaved = btn.classList.toggle('liked');
      const label = btn.querySelector('span:last-child');
      
      if (isSaved) {
        label.textContent = 'Saved';
        showToast('Post saved to bookmarks 🔖', 'success');
      } else {
        label.textContent = 'Save';
      }
    });
  });

  // ===== SHARE FUNCTIONALITY =====
  document.querySelectorAll('[data-action="share"]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Link copied to clipboard! 📋', 'info');
    });
  });

  // ===== COMMENT FUNCTIONALITY =====
  document.querySelectorAll('[data-action="comment"]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast('Comments coming soon! 💬', 'info');
    });
  });

  // ===== FOLLOW BUTTONS =====
  document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const isFollowing = btn.classList.toggle('following');
      
      if (isFollowing) {
        btn.textContent = 'Following';
        showToast(`You are now following ${btn.closest('.suggestion-item').querySelector('.suggestion-name').textContent}`, 'success');
      } else {
        btn.textContent = 'Follow';
      }
    });
  });

  // ===== SIDEBAR NAV =====
  document.querySelectorAll('.sidebar-nav-item').forEach(item => {
    item.addEventListener('click', () => {
      if (item.id === 'logoutBtn') return;
      
      document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      
      const nav = item.dataset.nav;
      if (nav !== 'feed') {
        showToast(`${nav.charAt(0).toUpperCase() + nav.slice(1)} page coming soon! 🚀`, 'info');
      }
    });
  });

  // ===== CREATE POST MODAL =====
  createPostInput.addEventListener('click', () => {
    createPostModal.classList.add('active');
    modalTextarea.focus();
  });

  const createActionBtns = [
    document.getElementById('createPhotoBtn'),
    document.getElementById('createVideoBtn'),
    document.getElementById('createPollBtn'),
    document.getElementById('createEventBtn')
  ];

  createActionBtns.forEach(btn => {
    if (btn) {
      btn.addEventListener('click', () => {
        createPostModal.classList.add('active');
        modalTextarea.focus();
      });
    }
  });

  closeModal.addEventListener('click', () => {
    createPostModal.classList.remove('active');
    modalTextarea.value = '';
    publishPostBtn.disabled = true;
  });

  createPostModal.addEventListener('click', (e) => {
    if (e.target === createPostModal) {
      createPostModal.classList.remove('active');
      modalTextarea.value = '';
      publishPostBtn.disabled = true;
    }
  });

  modalTextarea.addEventListener('input', () => {
    publishPostBtn.disabled = modalTextarea.value.trim().length === 0;
  });

  publishPostBtn.addEventListener('click', () => {
    const text = modalTextarea.value.trim();
    if (!text) return;

    // Create new post element
    const newPost = createPostElement(text);
    
    // Insert after the create post box
    const createPostBox = document.querySelector('.create-post');
    createPostBox.insertAdjacentElement('afterend', newPost);
    
    // Animate in
    newPost.style.opacity = '0';
    newPost.style.transform = 'translateY(20px)';
    requestAnimationFrame(() => {
      newPost.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
      newPost.style.opacity = '1';
      newPost.style.transform = 'translateY(0)';
    });

    // Close modal
    createPostModal.classList.remove('active');
    modalTextarea.value = '';
    publishPostBtn.disabled = true;
    
    showToast('Post published successfully! 🎉', 'success');
  });

  function createPostElement(text) {
    const postId = 'post-' + Date.now();
    const article = document.createElement('article');
    article.className = 'feed-post glass';
    article.id = postId;
    
    // Process hashtags
    const processedText = text.replace(/#(\w+)/g, '<span class="hashtag">#$1</span>');
    
    const now = new Date();
    const timeStr = 'Just now';
    
    article.innerHTML = `
      <div class="post-header">
        <div class="post-avatar">
          <img src="assets/images/avatar2.png" alt="Alex Chen">
        </div>
        <div class="post-user-info">
          <span class="post-username">Alex Chen <span class="verified-badge">✓</span></span>
          <span class="post-meta">You · ${timeStr} · 🌍</span>
        </div>
        <button class="post-more-btn" aria-label="More options">⋯</button>
      </div>
      <div class="post-content">
        <p class="post-text">${processedText}</p>
      </div>
      <div class="post-engagement">
        <div class="post-likes-preview">
          <span>Be the first to like this</span>
        </div>
        <span>0 comments</span>
      </div>
      <div class="post-actions-bar">
        <button class="post-action-btn" data-action="like" id="like-${postId}">
          <span class="action-icon">♡</span>
          <span>Like</span>
        </button>
        <button class="post-action-btn" data-action="comment" id="comment-${postId}">
          <span class="action-icon">💬</span>
          <span>Comment</span>
        </button>
        <button class="post-action-btn" data-action="share" id="share-${postId}">
          <span class="action-icon">↗</span>
          <span>Share</span>
        </button>
        <button class="post-action-btn" data-action="save" id="save-${postId}">
          <span class="action-icon">🔖</span>
          <span>Save</span>
        </button>
      </div>
    `;

    // Attach event listeners to new post
    const likeBtn = article.querySelector('[data-action="like"]');
    likeBtn.addEventListener('click', () => {
      const isLiked = likeBtn.classList.toggle('liked');
      const icon = likeBtn.querySelector('.action-icon');
      const label = likeBtn.querySelector('span:last-child');
      
      if (isLiked) {
        icon.textContent = '❤️';
        label.textContent = 'Liked';
      } else {
        icon.textContent = '♡';
        label.textContent = 'Like';
      }
    });

    const saveBtn = article.querySelector('[data-action="save"]');
    saveBtn.addEventListener('click', () => {
      const isSaved = saveBtn.classList.toggle('liked');
      const label = saveBtn.querySelector('span:last-child');
      label.textContent = isSaved ? 'Saved' : 'Save';
    });

    article.querySelector('[data-action="share"]').addEventListener('click', () => {
      showToast('Link copied to clipboard! 📋', 'info');
    });

    article.querySelector('[data-action="comment"]').addEventListener('click', () => {
      showToast('Comments coming soon! 💬', 'info');
    });

    return article;
  }

  // ===== TOAST NOTIFICATIONS =====
  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    
    toastContainer.appendChild(toast);

    // Auto remove after 3 seconds
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }

  // ===== KEYBOARD SHORTCUTS =====
  document.addEventListener('keydown', (e) => {
    // Escape to close modal
    if (e.key === 'Escape' && createPostModal.classList.contains('active')) {
      createPostModal.classList.remove('active');
      modalTextarea.value = '';
      publishPostBtn.disabled = true;
    }

    // Ctrl+Enter to publish post
    if (e.key === 'Enter' && e.ctrlKey && createPostModal.classList.contains('active')) {
      publishPostBtn.click();
    }
  });

  // ===== SEARCH FUNCTIONALITY =====
  const searchInput = document.getElementById('navSearchInput');
  if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        const query = e.target.value.trim();
        if (query.length > 0) {
          showToast(`Searching for "${query}"...`, 'info');
        }
      }, 800);
    });
  }

  // ===== STORIES CLICK =====
  document.querySelectorAll('.story-item').forEach(story => {
    story.addEventListener('click', () => {
      const name = story.querySelector('.story-name').textContent;
      if (name === 'Your Story') {
        showToast('Add a story feature coming soon! 📸', 'info');
      } else {
        showToast(`Viewing ${name}'s story... 👀`, 'info');
      }
    });
  });

  // ===== UTILITY =====
  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  // ===== SCROLL EFFECTS =====
  let lastScrollY = 0;
  const topNav = document.getElementById('topNav');
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    if (topNav) {
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        topNav.style.transform = 'translateY(-100%)';
        topNav.style.transition = 'transform 0.3s ease';
      } else {
        topNav.style.transform = 'translateY(0)';
      }
    }
    
    lastScrollY = currentScrollY;
  });

  // ===== INTERSECTION OBSERVER FOR POST ANIMATIONS =====
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const postObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        postObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe feed posts for scroll animations
  document.querySelectorAll('.feed-post').forEach((post, index) => {
    post.style.opacity = '0';
    post.style.transform = 'translateY(30px)';
    post.style.transition = `all 0.6s ease ${index * 0.15}s`;
    postObserver.observe(post);
  });

  // ===== PARTICLE EFFECT ON LOGIN PAGE =====
  function createParticles() {
    const bgOrbs = document.querySelector('.bg-orbs');
    if (!bgOrbs) return;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: rgba(108, 99, 255, ${Math.random() * 0.5 + 0.1});
        border-radius: 50%;
        top: ${Math.random() * 100}%;
        left: ${Math.random() * 100}%;
        animation: float ${Math.random() * 6 + 4}s ease-in-out infinite ${Math.random() * 4}s;
        pointer-events: none;
      `;
      bgOrbs.appendChild(particle);
    }
  }

  createParticles();

  console.log('%c🌐 Nexus Social Media App', 'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #6C63FF, #EC4899); -webkit-background-clip: text; -webkit-text-fill-color: transparent;');
  console.log('%cDemo: demo@nexus.com / demo123', 'color: #9394A5; font-size: 12px;');
});
