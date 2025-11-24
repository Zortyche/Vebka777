// ============================================
// Mountain Guide - Consolidated JavaScript
// ============================================

// ============================================
// Firebase Helper Functions
// ============================================

// Ожидание готовности Firebase
async function waitForFirebase() {
  if (window.firebaseReady) {
    return true;
  }
  return new Promise((resolve) => {
    window.addEventListener('firebaseReady', () => resolve(true), { once: true });
  });
}

// Функция для показа уведомлений
function showNotification(message, type = 'info') {
  // Находим все существующие уведомления
  const existingNotifications = document.querySelectorAll('.notification-item');
  let topOffset = 16; // Начальный отступ сверху (top-4 = 16px)
  
  // Вычисляем позицию для нового уведомления
  existingNotifications.forEach((notif) => {
    const notifHeight = notif.offsetHeight;
    const notifMargin = 12; // Отступ между уведомлениями
    topOffset += notifHeight + notifMargin;
  });
  
  const notification = document.createElement('div');
  const bgColor = type === 'success' ? 'bg-green-600' : 
                 type === 'error' ? 'bg-red-600' : 'bg-blue-600';
  
  notification.className = `notification-item fixed right-4 ${bgColor} text-white p-4 rounded-2xl shadow-2xl z-50 animate-bounce`;
  notification.style.top = `${topOffset}px`;
  notification.innerHTML = `
    <div class="flex items-center">
      <span class="text-2xl mr-3">${type === 'success' ? '🎉' : type === 'error' ? '❌' : 'ℹ️'}</span>
      <div>
        <p class="font-bold">${type === 'success' ? 'Успешно!' : type === 'error' ? 'Ошибка!' : 'Информация'}</p>
        <p class="text-sm">${message}</p>
      </div>
    </div>
  `;
  
  document.body.appendChild(notification);
  
  // Функция для обновления позиций остальных уведомлений после удаления
  const updatePositions = () => {
    const notifications = document.querySelectorAll('.notification-item');
    let currentTop = 16;
    notifications.forEach((notif) => {
      notif.style.top = `${currentTop}px`;
      currentTop += notif.offsetHeight + 12;
    });
  };
  
  // Автоматическое удаление уведомления через 3 секунды
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    
    setTimeout(() => {
      notification.remove();
      updatePositions();
    }, 300);
  }, 3000);
}

// Небольшой помощник для экранирования HTML в текстовых полях
function escapeHtml(s) {
  if (!s) return '';
  return String(s).replace(/[&<>"]+/g, function(ch) {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[ch] || ch;
  });
}

// Прелоадер изображения: возвращает URL, или placeholder при ошибке
function preloadImage(url, timeout = 5000) {
  return new Promise((resolve) => {
    if (!url) return resolve('https://via.placeholder.com/150');
    try {
      const img = new Image();
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) { settled = true; resolve('https://via.placeholder.com/150'); }
      }, timeout);
      img.onload = function() {
        if (!settled) { settled = true; clearTimeout(timer); resolve(url); }
      };
      img.onerror = function() {
        if (!settled) { settled = true; clearTimeout(timer); resolve('https://via.placeholder.com/150'); }
      };
      img.src = url;
    } catch (e) {
      resolve('https://via.placeholder.com/150');
    }
  });
}

// ============================================
// Page 1 (Untitled-1.html) - Main Page Scripts
// ============================================

// Поиск
function initSearch() {
  const searchInput = document.getElementById('simple-search');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) {
          const url = `https://ru.wikipedia.org/wiki/${encodeURIComponent(query)}`;
          window.open(url, '_blank');
        }
      }
    });
  }
}

// Login/Registration dropdown и переключение вкладок
function initRegistrationDropdown() {
  const regButton = document.getElementById('filterDropdownButton');
  const regDropdown = document.getElementById('registerDropdown');
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginFormContainer = document.getElementById('loginFormContainer');
  const registerFormContainer = document.getElementById('registerFormContainer');
  
  if (regButton && regDropdown) {
    regButton.addEventListener('click', () => {
      regDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#filterDropdownButton') && 
          !e.target.closest('#registerDropdown') &&
          !e.target.closest('#loginFormContainer') &&
          !e.target.closest('#registerFormContainer')) {
        regDropdown.classList.add('hidden');
      }
    });
  }

  // Переключение между вкладками Login и Registration
  if (loginTab && registerTab && loginFormContainer && registerFormContainer) {
    loginTab.addEventListener('click', () => {
      loginTab.classList.add('text-blue-400', 'border-b-2', 'border-blue-500');
      loginTab.classList.remove('text-gray-400');
      registerTab.classList.remove('text-blue-400', 'border-b-2', 'border-blue-500');
      registerTab.classList.add('text-gray-400');
      loginFormContainer.classList.remove('hidden');
      registerFormContainer.classList.add('hidden');
    });

    registerTab.addEventListener('click', () => {
      registerTab.classList.add('text-blue-400', 'border-b-2', 'border-blue-500');
      registerTab.classList.remove('text-gray-400');
      loginTab.classList.remove('text-blue-400', 'border-b-2', 'border-blue-500');
      loginTab.classList.add('text-gray-400');
      registerFormContainer.classList.remove('hidden');
      loginFormContainer.classList.add('hidden');
    });
  }
}

// Загрузка аватара (глобальная переменная)
window.selectedAvatarFile = null;
function initAvatarUpload() {
  const avatarUpload = document.getElementById('avatarUpload');
  if (avatarUpload) {
    avatarUpload.addEventListener('change', function (event) {
      const file = event.target.files[0];
      if (file) {
        window.selectedAvatarFile = file;
        const reader = new FileReader();
        reader.onload = function (e) {
          const avatarPreview = document.getElementById('avatarPreview');
          if (avatarPreview) {
            avatarPreview.src = e.target.result;
          }
        };
        reader.readAsDataURL(file);
      }
    });
  }
}

// Вход пользователя
function initUserLogin() {
  const loginForm = document.getElementById('loginForm');
  if (!loginForm) return;

  loginForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    // Валидация
    if (!email || !password) {
      showNotification('Пожалуйста, заполните все поля!', 'error');
      return;
    }
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Вход...';
    submitBtn.disabled = true;
    
    try {
      // Ожидание готовности Firebase
      await waitForFirebase();
      
      if (!window.firebaseAuth || !window.firebaseDb) {
        throw new Error('Firebase не инициализирован');
      }
        // Устанавливаем сессионное хранение перед входом (гарантируем поведение при перезагрузке)
        try {
          if (window.setPersistence && window.browserSessionPersistence) {
            await window.setPersistence(window.firebaseAuth, window.browserSessionPersistence);
          }
        } catch (persistErr) {
          console.warn('Не удалось установить persistence перед входом:', persistErr);
        }

        // Вход пользователя
        const userCredential = await window.signInWithEmailAndPassword(
          window.firebaseAuth,
          email,
          password
        );
      
      const uid = userCredential.user.uid;

      // Immediately show minimal profile and success notification (don't fail login if profile load later fails)
      const minimalProfile = {
        email: userCredential.user.email || email,
        firstName: userCredential.user.displayName || 'Пользователь',
        lastName: '',
        avatarUrl: userCredential.user.photoURL || 'https://via.placeholder.com/150',
        displayName: userCredential.user.displayName || ''
      };

      // Show immediate profile and success UI
      try { showUserProfile(minimalProfile); } catch(e) { console.warn('showUserProfile minimal failed', e); }
      try { renderCompactProfile(minimalProfile); } catch(e) { /* ignore */ }

      // Update UI to success state
      submitBtn.innerHTML = '✅ Успешно!';
      submitBtn.classList.remove('from-blue-500', 'to-blue-600');
      submitBtn.classList.add('from-green-500', 'to-green-600');
      showNotification(`Добро пожаловать, ${minimalProfile.firstName}!`, 'success');

      // Close dropdown and reset form shortly
      setTimeout(() => {
        const registerDropdown = document.getElementById('registerDropdown');
        if (registerDropdown) registerDropdown.classList.add('hidden');
        try { this.reset(); } catch(e) {}
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('from-green-500', 'to-green-600');
        submitBtn.classList.add('from-blue-500', 'to-blue-600');
      }, 800);

      // Separately try to load richer profile data from Firestore; failures here shouldn't mark login as failed
      (async () => {
        try {
          console.log('🔄 Попытка загрузить данные пользователя из Firestore...');
          const usersRef = window.collection(window.firebaseDb, 'users');
          const q = window.query(usersRef, window.where('uid', '==', uid));
          const querySnapshot = await window.getDocs(q);
          if (!querySnapshot.empty) {
            const userDoc = querySnapshot.docs[0];
            const data = userDoc.data();
            const userData = {
              firstName: data.firstName || minimalProfile.firstName,
              lastName: data.lastName || minimalProfile.lastName,
              email: data.email || minimalProfile.email,
              avatarUrl: data.avatarUrl || minimalProfile.avatarUrl,
              displayName: data.displayName || minimalProfile.displayName
            };
            console.log('✅ Данные пользователя из Firestore:', userData);
            try { showUserProfile(userData); } catch(e){/*ignore*/}
            try { renderCompactProfile(userData); } catch(e){/*ignore*/}
          } else {
            console.warn('⚠️ Данные пользователя не найдены в Firestore');
          }
        } catch (err) {
          console.warn('Ошибка при загрузке профиля после входа (не фатально):', err);
        }
      })();
      
    } catch (error) {
      console.error('❌ Ошибка входа:', error);
      let errorMessage = 'Произошла ошибка при входе.';
      
      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Пользователь не найден!';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Неверный пароль!';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Неверный формат email!';
      } else if (error.code === 'auth/invalid-credential') {
        errorMessage = 'Неверный email или пароль!';
      }
      
      showNotification(errorMessage, 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Регистрация пользователя
function initUserRegistration() {
  const registerForm = document.getElementById('registerForm');
  if (!registerForm) return;

  registerForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    // Валидация
    if (!firstName || !lastName || !email || !password) {
      showNotification('Пожалуйста, заполните все поля!', 'error');
      return;
    }
    
    if (password !== confirmPassword) {
      showNotification('Пароли не совпадают!', 'error');
      return;
    }
    
    if (password.length < 6) {
      showNotification('Пароль должен содержать минимум 6 символов!', 'error');
      return;
    }
    
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Регистрация...';
    submitBtn.disabled = true;
    
    try {
      // Ожидание готовности Firebase
      await waitForFirebase();
      
      if (!window.firebaseAuth || !window.firebaseDb) {
        throw new Error('Firebase не инициализирован');
      }
        // Устанавливаем сессионное хранение перед регистрацией (чтобы сразу после регистрации сессия сохранялась)
        try {
          if (window.setPersistence && window.browserSessionPersistence) {
            await window.setPersistence(window.firebaseAuth, window.browserSessionPersistence);
          }
        } catch (persistErr) {
          console.warn('Не удалось установить persistence перед регистрацией:', persistErr);
        }

        // Создание пользователя в Firebase Authentication
        const userCredential = await window.createUserWithEmailAndPassword(
          window.firebaseAuth,
          email,
          password
        );
      
      const uid = userCredential.user.uid;
      let avatarUrl = 'https://via.placeholder.com/150';
      
      // 1. Обработка аватара ПЕРВОЙ (чтобы получить правильный avatarUrl)
      if (window.selectedAvatarFile) {
        try {
          console.log('📸 Обработка аватара...');
          const reader = new FileReader();
          avatarUrl = await new Promise((resolve) => {
            reader.onload = function(e) {
              resolve(e.target.result);
            };
            reader.readAsDataURL(window.selectedAvatarFile);
          });
          console.log('✅ Аватар обработан');
        } catch (avatarError) {
          console.error('❌ Ошибка загрузки аватара:', avatarError);
        }
      }
      
      // 2. Сохранение пользователя в Firestore
      try {
        console.log('💾 Сохранение данных пользователя в Firestore...');
        console.log('Данные для сохранения:', {
          uid: uid,
          firstName: firstName,
          lastName: lastName,
          email: email,
          avatarUrl: avatarUrl
        });
        
        const userDocRef = await window.addDoc(
          window.collection(window.firebaseDb, 'users'), 
          {
            uid: uid,
            firstName: firstName,
            lastName: lastName,
            email: email,
            avatarUrl: avatarUrl,
            createdAt: window.Timestamp.now(),
            displayName: `${firstName} ${lastName}`,
            phone: '',
            role: 'user',
            lastLogin: window.Timestamp.now()
          }
        );
        
        console.log('✅ Пользователь сохранен в Firestore с ID:', userDocRef.id);
        
      } catch (firestoreError) {
        console.error('❌ Ошибка сохранения в Firestore:', firestoreError);
        console.error('Код ошибки:', firestoreError.code);
        console.error('Сообщение:', firestoreError.message);
        // Уведомление об ошибке убрано - показываем только успешную регистрацию
      }
      
      // 3. Показ профиля пользователя
      console.log('👤 Показ профиля пользователя...');
      showUserProfile({
        firstName: firstName,
        lastName: lastName,
        email: email,
        avatarUrl: avatarUrl
      });
      try { renderCompactProfile({ firstName: firstName, lastName: lastName, email: email, avatarUrl: avatarUrl, displayName: firstName }); } catch(e) {}
      
      // 4. Обновление списка пользователей
      console.log('🔄 Обновление списка пользователей...');
      setTimeout(() => {
        loadRegisteredUsers();
      }, 1000);
      
      // 5. Успешная регистрация
      submitBtn.innerHTML = '✅ Успешно!';
      submitBtn.classList.remove('from-green-500', 'to-green-600');
      submitBtn.classList.add('from-blue-500', 'to-blue-600');
      
      showNotification(`Регистрация успешна! Добро пожаловать, ${firstName}!`, 'success');
      
      // Закрытие формы и сброс через 1 секунду
      setTimeout(() => {
        const registerDropdown = document.getElementById('registerDropdown');
        if (registerDropdown) registerDropdown.classList.add('hidden');
        this.reset();
        const avatarPreview = document.getElementById('avatarPreview');
        if (avatarPreview) avatarPreview.src = 'https://via.placeholder.com/150';
        window.selectedAvatarFile = null;
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('from-blue-500', 'to-blue-600');
        submitBtn.classList.add('from-green-500', 'to-green-600');
      }, 1000);
      
    } catch (error) {
      console.error('❌ Общая ошибка регистрации:', error);
      let errorMessage = 'Произошла ошибка при регистрации.';
      
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Этот email уже зарегистрирован!';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Неверный формат email!';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Пароль слишком слабый!';
      }
      
      showNotification(errorMessage, 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// Функция для отображения профиля пользователя
function showUserProfile(userData) {
  const userProfileSection = document.getElementById('userProfileSection');
  const registrationSection = document.getElementById('registrationSection');
  const logoSection = document.getElementById('logoSection');
  const logoIcon = document.getElementById('logoIcon');
  const welcomeMessage = document.getElementById('welcomeMessage');
  const welcomeUserName = document.getElementById('welcomeUserName');
  
  // Скрываем секцию регистрации
  if (registrationSection) {
    registrationSection.classList.add('hidden');
  }
  
  // Показываем секцию профиля пользователя
  if (userProfileSection) {
    userProfileSection.classList.remove('hidden');
    
    // Обновляем данные профиля
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const userAvatar = document.getElementById('userAvatar');
    
    if (userName) {
      userName.textContent = userData.firstName || userData.displayName || 'Пользователь';
    }
    if (userEmail) {
      userEmail.textContent = userData.email || '';
    }
    if (userAvatar) {
      // preload and set avatar with graceful fallback
      const avatarCandidate = userData.avatarUrl || userData.photoURL || 'https://via.placeholder.com/150';
      preloadImage(avatarCandidate).then((finalUrl) => {
        try {
          userAvatar.src = finalUrl;
        } catch (e) { /* ignore DOM removal races */ }
      });
      userAvatar.onerror = function() { this.src = 'https://via.placeholder.com/150'; };
    }
    
    // If there is an old standalone sign-out button in DOM, remove it to avoid duplicates
    const oldBtn = document.getElementById('signOutBtn');
    if (oldBtn) oldBtn.remove();
  }
  
  // Включаем компактный режим для логотипа - скрываем весь текст, оставляем только иконку
  if (logoSection) {
    logoSection.classList.remove('logo-default');
    logoSection.classList.add('logo-compact');
  }
  
  // Добавляем анимации shimmer и glitter к иконке логотипа
  if (logoIcon) {
    logoIcon.classList.add('logo-shimmer', 'logo-glitter');
  }
  
  // Показываем приветственное сообщение с анимацией
  if (welcomeMessage && welcomeUserName) {
    welcomeUserName.textContent = userData.firstName || userData.displayName || 'Пользователь';
    welcomeMessage.classList.remove('hidden');
    // Принудительно запускаем анимацию
    setTimeout(() => {
      welcomeMessage.style.animation = 'none';
      setTimeout(() => {
        welcomeMessage.style.animation = '';
      }, 10);
    }, 100);
  }
}

// Compact profile button in header which toggles a dropdown with actions (Edit / Sign out)
function renderCompactProfile(userData) {
  // Prefer to place the compact profile directly after the visible profile block
  const profileBlock = document.getElementById('userProfileSection');
  // Fallback parent
  let parent = document.getElementById('headerControls') || document.getElementById('logoSection') || document.body;

  // Remove existing compact if present
  const existing = document.getElementById('compactProfileWrap');
  if (existing) existing.remove();

  const wrap = document.createElement('div');
  wrap.id = 'compactProfileWrap';
  wrap.style.position = 'relative';
  wrap.className = 'ml-4 profile-pulse';

  const btn = document.createElement('button');
  btn.id = 'compactProfileBtn';
  btn.className = 'flex items-center gap-2 profile-btn compact transition-all';
  btn.style.alignItems = 'center';
  btn.innerHTML = `
    <img src="https://via.placeholder.com/150" data-src="${userData.avatarUrl || ''}" alt="avatar" class="w-10 h-10 rounded-full border-2 object-cover" onerror="this.src='https://via.placeholder.com/150'">
    <span class="text-sm text-white hidden md:inline">${(userData.firstName || userData.displayName || '').slice(0,12)}</span>
  `;

  const dropdown = document.createElement('div');
  dropdown.id = 'compactProfileDropdown';
  dropdown.style.position = 'absolute';
  dropdown.style.right = '0';
  dropdown.style.top = 'calc(100% + 8px)';
  dropdown.style.display = 'none';
  // Apply animated border shimmer and site look
  dropdown.className = 'bg-gray-800 text-white rounded-lg p-3 z-50 profile-border-shimmer';
  dropdown.innerHTML = `
    <div class="flex items-center gap-3 mb-2">
      <img src="https://via.placeholder.com/150" data-src="${userData.avatarUrl || ''}" class="w-12 h-12 rounded-full object-cover" onerror="this.src='https://via.placeholder.com/150'">
      <div>
        <div class="font-bold">${escapeHtml(userData.firstName || userData.displayName || 'Пользователь')}</div>
        <div class="text-xs text-gray-300">${escapeHtml((userData.email || '').slice(0,28))}</div>
      </div>
    </div>
    <div class="flex flex-col gap-2">
      <button id="compactEditBtn" class="px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded">Редактировать профиль</button>
      <button id="compactSignOutBtn" class="px-3 py-2 bg-red-600 hover:bg-red-700 rounded">Выйти</button>
    </div>
  `;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
  });

  // Close dropdown on outside click
  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) {
      dropdown.style.display = 'none';
    }
  });

  wrap.appendChild(btn);
  wrap.appendChild(dropdown);

  // Start preloading images for compact UI elements and swap when ready
  try {
    const smallImg = btn.querySelector('img');
    const bigImg = dropdown.querySelector('img');
    const smallCandidate = smallImg && smallImg.getAttribute('data-src');
    const bigCandidate = bigImg && bigImg.getAttribute('data-src');
    if (smallCandidate) {
      preloadImage(smallCandidate).then((u) => { if (smallImg) smallImg.src = u; });
    }
    if (bigCandidate) {
      preloadImage(bigCandidate).then((u) => { if (bigImg) bigImg.src = u; });
    }
  } catch (e) { /* ignore preload errors */ }

  // If a visible profile block exists, insert compact wrap right after it so dropdown appears beneath that block
  if (profileBlock && profileBlock.parentNode) {
    profileBlock.parentNode.insertBefore(wrap, profileBlock.nextSibling);
  } else {
    parent.appendChild(wrap);
  }

  // Wire actions
  const signOutBtn = dropdown.querySelector('#compactSignOutBtn');
  if (signOutBtn) signOutBtn.addEventListener('click', async () => {
    try {
      if (window.signOut && window.firebaseAuth) {
        await window.signOut(window.firebaseAuth);
      } else if (window.firebaseAuth && window.firebaseAuth.signOut) {
        await window.firebaseAuth.signOut();
      }
      showNotification('Вы вышли из аккаунта', 'info');
      dropdown.style.display = 'none';
      // remove compact UI
      const ex = document.getElementById('compactProfileWrap'); if (ex) ex.remove();
    } catch (err) {
      console.error('Ошибка при выходе:', err);
      showNotification('Не удалось выйти', 'error');
    }
  });

  const editBtn = dropdown.querySelector('#compactEditBtn');
  if (editBtn) editBtn.addEventListener('click', () => {
    dropdown.style.display = 'none';
    openEditProfileModal();
  });
}

// Edit Profile Modal (simple, site-styled)
function openEditProfileModal() {
  // If modal exists, show
  let modal = document.getElementById('editProfileModal');
  if (modal) { modal.style.display = 'flex'; return; }

  modal = document.createElement('div');
  modal.id = 'editProfileModal';
  modal.style.position = 'fixed';
  modal.style.inset = '0';
  modal.style.display = 'flex';
  modal.style.alignItems = 'center';
  modal.style.justifyContent = 'center';
  modal.style.background = 'rgba(0,0,0,0.6)';
  modal.style.zIndex = '60';

  modal.innerHTML = `
    <div class="bg-gradient-to-b from-gray-800 to-gray-900 text-white rounded-xl p-6 w-full max-w-md">
      <h3 class="text-lg font-bold mb-4">Редактирование профиля</h3>
      <form id="editProfileForm" class="flex flex-col gap-3">
        <label class="text-sm text-gray-300">Имя</label>
        <input id="editFirstName" class="p-2 rounded bg-gray-700 border border-gray-600" />
        <label class="text-sm text-gray-300">Фамилия</label>
        <input id="editLastName" class="p-2 rounded bg-gray-700 border border-gray-600" />
        <label class="text-sm text-gray-300">Email (нельзя изменить)</label>
        <input id="editEmail" class="p-2 rounded bg-gray-700 border border-gray-600" disabled />
        <label class="text-sm text-gray-300">Аватар (файл или URL)</label>
        <input id="editAvatarFile" type="file" accept="image/*" class="p-2 rounded bg-gray-700 border border-gray-600" />
        <input id="editAvatarUrl" placeholder="Или вставьте URL" class="p-2 rounded bg-gray-700 border border-gray-600" />
        <div class="flex justify-end gap-2 mt-2">
          <button type="button" id="editCancel" class="px-4 py-2 bg-gray-600 rounded">Отмена</button>
          <button type="submit" class="px-4 py-2 bg-blue-600 rounded">Сохранить</button>
        </div>
      </form>
    </div>
  `;

  document.body.appendChild(modal);

  // Prefill current user data
  const user = (window.firebaseAuth && window.firebaseAuth.currentUser) || null;
  if (user) {
    // try to fetch user doc
    (async () => {
      try {
        await waitForFirebase();
        if (!window.firebaseDb) return;
        const usersRef = window.collection(window.firebaseDb, 'users');
        const q = window.query(usersRef, window.where('uid', '==', user.uid));
        const snap = await window.getDocs(q);
        if (!snap.empty) {
          const doc = snap.docs[0];
          const data = doc.data();
          const fn = document.getElementById('editFirstName'); if (fn) fn.value = data.firstName || '';
          const ln = document.getElementById('editLastName'); if (ln) ln.value = data.lastName || '';
          const em = document.getElementById('editEmail'); if (em) em.value = data.email || user.email || '';
          const avU = document.getElementById('editAvatarUrl'); if (avU) avU.value = data.avatarUrl || '';
        } else {
          const em = document.getElementById('editEmail'); if (em) em.value = user.email || '';
        }
      } catch (err) { console.warn('prefill edit profile', err); }
    })();
  }

  // Handlers
  const cancel = document.getElementById('editCancel');
  cancel && cancel.addEventListener('click', () => { modal.style.display = 'none'; });

  const form = document.getElementById('editProfileForm');
  form && form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fn = document.getElementById('editFirstName').value.trim();
    const ln = document.getElementById('editLastName').value.trim();
    const avatarUrlInput = document.getElementById('editAvatarUrl').value.trim();
    const avatarFileInput = document.getElementById('editAvatarFile');

    let finalAvatar = avatarUrlInput || '';
    if (avatarFileInput && avatarFileInput.files && avatarFileInput.files[0]) {
      try {
        const file = avatarFileInput.files[0];
        finalAvatar = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (ev) => resolve(ev.target.result);
          reader.readAsDataURL(file);
        });
      } catch (err) { console.warn('avatar read', err); }
    }

    // Update Firestore user doc (find by uid)
    try {
      await waitForFirebase();
      const user = (window.firebaseAuth && window.firebaseAuth.currentUser) || null;
      if (!user) throw new Error('No auth user');
      const usersRef = window.collection(window.firebaseDb, 'users');
      const q = window.query(usersRef, window.where('uid', '==', user.uid));
      const snap = await window.getDocs(q);
      if (!snap.empty) {
        const userDoc = snap.docs[0];
        const docRef = window.doc(window.firebaseDb, 'users', userDoc.id);
        const updates = { firstName: fn, lastName: ln };
        if (finalAvatar) updates.avatarUrl = finalAvatar;
        if (window.updateDoc) {
          await window.updateDoc(docRef, updates);
        } else if (window.setDoc) {
          await window.setDoc(docRef, Object.assign({}, userDoc.data(), updates));
        }
      } else {
        // create new doc
        const data = { uid: user.uid, firstName: fn, lastName: ln, email: user.email, avatarUrl: finalAvatar, createdAt: window.Timestamp ? window.Timestamp.now() : null };
        await window.addDoc(window.collection(window.firebaseDb, 'users'), data);
      }

      showNotification('Профиль обновлён', 'success');
      modal.style.display = 'none';

      // Refresh UI: call showUserProfile and compact button
      const updated = { firstName: fn, lastName: ln, email: user.email, avatarUrl: finalAvatar, displayName: fn };
      showUserProfile(updated);
      renderCompactProfile(updated);
    } catch (err) {
      console.error('Ошибка обновления профиля:', err);
      showNotification('Ошибка при сохранении профиля', 'error');
    }
  });
}


// Загрузка зарегистрированных пользователей
async function loadRegisteredUsers() {
  try {
    await waitForFirebase();
    
    if (!window.firebaseDb) {
      return;
    }
    
    const usersRef = window.collection(window.firebaseDb, 'users');
    const q = window.query(usersRef, window.orderBy('createdAt', 'desc'));
    const querySnapshot = await window.getDocs(q);
    
    const usersContainer = document.getElementById('registeredUsers');
    if (!usersContainer) return;
    
    usersContainer.innerHTML = '';
    
    querySnapshot.forEach((doc) => {
      const userData = doc.data();
      const userCard = document.createElement('div');
      userCard.className = 'flex flex-col items-center scroll-animate';
      userCard.innerHTML = `
        <div class="relative mb-3">
          <img src="${userData.avatarUrl || 'https://via.placeholder.com/150'}" 
               alt="${userData.displayName || userData.email}"
               class="w-20 h-20 rounded-full object-cover border-4 border-blue-500 shadow-lg hover:scale-110 transition-transform duration-300"
               onerror="this.src='https://via.placeholder.com/150'">
        </div>
        <p class="text-sm font-semibold text-white text-center">${userData.firstName || ''}</p>
        <p class="text-xs text-gray-400 text-center truncate w-full">${userData.email || ''}</p>
      `;
      usersContainer.appendChild(userCard);
    });
    
    if (querySnapshot.empty) {
      usersContainer.innerHTML = '<p class="col-span-full text-center text-gray-400">Пока нет зарегистрированных пользователей</p>';
    }
  } catch (error) {
    console.error('Ошибка загрузки пользователей:', error);
  }
}

// Слайдшоу
function initSlideshow() {
  const slideshow = document.getElementById('slideshow');
  if (!slideshow) return;

  const images = [
    "img/log.jpg",
    "img/log2.jpg",
    "img/log3.jpg"
  ];
  let index = 0;

  setInterval(() => {
    index = (index + 1) % images.length;
    slideshow.style.opacity = 0;
    setTimeout(() => {
      slideshow.src = images[index];
      slideshow.style.opacity = 1;
    }, 500);
  }, 5000);
}

// Инициализация слушателей Firebase: сессия, состояние аутентификации и реальное время для списка пользователей
async function initFirebaseAuthListeners() {
  try {
    await waitForFirebase();

    if (!window.firebaseAuth || !window.firebaseDb) {
      console.warn('Firebase auth/db not available for listeners');
      return;
    }

    // Устанавливаем сессионное хранение (останавливается при закрытии вкладки/браузера)
    try {
      if (window.setPersistence && window.browserSessionPersistence) {
        await window.setPersistence(window.firebaseAuth, window.browserSessionPersistence);
        console.log('Firebase auth: browserSessionPersistence set');
      }
    } catch (persistErr) {
      console.warn('Не удалось установить persistence:', persistErr);
    }

    // Слушаем изменения состояния авторизации, чтобы сохранять профиль на странице после перезагрузки
    if (window.onAuthStateChanged) {
      window.onAuthStateChanged(window.firebaseAuth, async (user) => {
        if (user) {
          try {
            // Попробуем найти профиль в коллекции 'users' по uid (используем query/getDocs, эти helpers экспортируются)
            try {
              if (window.collection && window.query && window.where && window.getDocs) {
                const usersRef = window.collection(window.firebaseDb, 'users');
                const q = window.query(usersRef, window.where('uid', '==', user.uid));
                const qs = await window.getDocs(q);
                if (qs && !qs.empty && qs.docs && qs.docs.length > 0) {
                  const data = qs.docs[0].data();
                  const profileData = {
                    firstName: data.firstName || data.displayName || '',
                    lastName: data.lastName || '',
                    email: data.email || user.email || '',
                    avatarUrl: data.avatarUrl || data.photoURL || user.photoURL || 'https://via.placeholder.com/150',
                    displayName: data.displayName || ''
                  };
                  showUserProfile(profileData);
                  try { renderCompactProfile(profileData); } catch(e){/* ignore */}
                  return;
                }
              }
            } catch (qerr) {
              console.warn('Ошибка получения профиля через query:', qerr);
            }

            // Если данных о пользователе в БД нет, используем информацию из объекта user
            const profileData = {
              firstName: user.displayName || '',
              lastName: '',
              email: user.email || '',
              avatarUrl: user.photoURL || 'https://via.placeholder.com/150',
              displayName: user.displayName || ''
            };
            showUserProfile(profileData);
            try { renderCompactProfile(profileData); } catch(e){/* ignore */}
          } catch (err) {
            console.warn('Ошибка при загрузке профиля пользователя в onAuthStateChanged:', err);
          }
        } else {
          // Пользователь вышел — скрываем профиль
          const userProfileSection = document.getElementById('userProfileSection');
          if (userProfileSection) userProfileSection.classList.add('hidden');
        }
      });
    }
  } catch (err) {
    console.error('initFirebaseAuthListeners error:', err);
  }
}

// Режим реального времени: слушаем изменения в коллекции 'users' и обновляем контейнер с пользователями
async function initRealtimeUsersListener() {
  try {
    await waitForFirebase();
    if (!window.firebaseDb) return;

    if (!window.collection || !window.onSnapshot || !window.query || !window.orderBy) {
      console.warn('Realtime firestore helpers are not available on window');
      return;
    }

    const usersRef = window.collection(window.firebaseDb, 'users');
    const q = window.query(usersRef, window.orderBy('createdAt', 'desc'));

    // Подключаем слушатель изменения коллекции
    window.onSnapshot(q, (snapshot) => {
      const usersContainer = document.getElementById('registeredUsers');
      const ourList = document.getElementById('our-users-list');

      // Prepare arrays
      const docs = snapshot.docs || [];

      // Render into registeredUsers if present
      if (usersContainer) {
        usersContainer.innerHTML = '';
        if (docs.length === 0) {
          usersContainer.innerHTML = '<p class="col-span-full text-center text-gray-400">Пока нет зарегистрированных пользователей</p>';
        } else {
          docs.forEach((doc) => {
            const userData = doc.data();
            const userCard = document.createElement('div');
            userCard.className = 'flex flex-col items-center scroll-animate';
            userCard.innerHTML = `
              <div class="relative mb-3">
                <img src="${userData.avatarUrl || 'https://via.placeholder.com/150'}" 
                     alt="${userData.displayName || userData.email || ''}"
                     class="w-20 h-20 rounded-full object-cover border-4 border-blue-500 shadow-lg hover:scale-110 transition-transform duration-300"
                     onerror="this.src='https://via.placeholder.com/150'">
              </div>
              <p class="text-sm font-semibold text-white text-center">${userData.firstName || ''}</p>
              <p class="text-xs text-gray-400 text-center truncate w-full">${userData.email || ''}</p>
            `;
            usersContainer.appendChild(userCard);
          });
        }
      }

      // Render a centered gallery for the main 'Наши пользователи' block if present
      if (ourList) {
        ourList.innerHTML = '';
        const grid = document.createElement('div');
        grid.className = 'flex flex-wrap gap-6 justify-center items-center';

        if (docs.length === 0) {
          const p = document.createElement('p');
          p.className = 'text-center text-gray-400 w-full';
          p.textContent = 'Пока нет зарегистрированных пользователей';
          ourList.appendChild(p);
        } else {
          docs.forEach((doc) => {
            const u = doc.data();
            const item = document.createElement('div');
            item.className = 'flex flex-col items-center w-28';
            item.innerHTML = `
              <div class="w-24 h-24 rounded-full overflow-hidden mb-2">
                <img src="${u.avatarUrl || 'https://via.placeholder.com/150'}" alt="${u.displayName || u.email || ''}" class="w-full h-full object-cover" onerror="this.src='https://via.placeholder.com/150'">
              </div>
              <div class="text-sm font-semibold text-white text-center truncate">${u.firstName || u.displayName || ''}</div>
            `;
            grid.appendChild(item);
          });
          ourList.appendChild(grid);
        }
      }
    }, (err) => {
      console.error('Realtime users listener error:', err);
    });

  } catch (err) {
    console.error('initRealtimeUsersListener error:', err);
  }
}

// ============================================
// Page 2 (Untitled-2.html) - Booking Plans
// ============================================

// Функция для перехода на страницу бронирования
function redirectToBooking(plan) {
  // Сохраняем выбранный план в localStorage
  localStorage.setItem('selectedPlan', plan);
  
  // Оптимизированный переход на страницу бронирования
  window.location.href = 'Untitled-5.html';
}

// Инициализация кнопок бронирования
function initBookingButtons() {
  // Используем делегирование событий для работы даже если кнопки загружаются динамически
  document.addEventListener('click', function(e) {
    if (e.target.closest('.book-btn')) {
      const button = e.target.closest('.book-btn');
      const plan = button.getAttribute('data-plan');
      if (plan) {
        redirectToBooking(plan);
      }
    }
  });
  
  // Также добавляем обработчики напрямую для существующих кнопок
  const bookButtons = document.querySelectorAll('.book-btn');
  bookButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const plan = this.getAttribute('data-plan');
      if (plan) {
        redirectToBooking(plan);
      }
    });
  });
}

// ============================================
// Page 3 (Untitled-3.html) - Team Page
// ============================================

// Дополнительная анимация для карточек команды
function initTeamCardAnimations() {
  document.querySelectorAll('.team-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(-10px) scale(1)';
    });
  });
}

// ============================================
// Page 4 (Untitled-4.html) - Route Details
// ============================================

// История маршрута
function initRouteHistory() {
  const showHistoryBtn = document.getElementById('showHistoryBtn');
  if (!showHistoryBtn) return;

  showHistoryBtn.addEventListener('click', function() {
    const block = document.getElementById('historyBlock');
    const icon = this.querySelector('svg');
    
    if (!block) return;
    
    if (block.style.display === 'none' || block.style.display === '') {
      block.style.display = 'block';
      this.textContent = ' Скрыть историю';
      if (icon) icon.style.transform = 'rotate(180deg)';
    } else {
      block.style.display = 'none';
      this.textContent = ' 📖 История маршрута';
      if (icon) icon.style.transform = 'rotate(0deg)';
    }
  });
}

// Дополнительная анимация для изображений
function initImageHover() {
  document.querySelectorAll('.image-hover').forEach(image => {
    image.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    image.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(-10px) scale(1)';
    });
  });
}

// ============================================
// Page 5 (Untitled-5.html) - Booking Form
// ============================================

// Динамическое отображение поля размера группы
function initGroupSizeToggle() {
  const tourTypeSelect = document.getElementById('tourType');
  const groupSizeContainer = document.getElementById('groupSizeContainer');
  const groupSizeInput = document.getElementById('groupSize');

  if (!tourTypeSelect || !groupSizeContainer || !groupSizeInput) return;

  tourTypeSelect.addEventListener('change', function() {
    if (this.value === 'group') {
      groupSizeContainer.classList.add('show');
      groupSizeInput.required = true;
      // Анимация появления
      setTimeout(() => {
        groupSizeContainer.style.opacity = '1';
        groupSizeContainer.style.transform = 'translateY(0)';
      }, 100);
    } else {
      groupSizeContainer.classList.remove('show');
      groupSizeInput.required = false;
      groupSizeInput.value = '';
      groupSizeContainer.style.opacity = '0';
      groupSizeContainer.style.transform = 'translateY(-10px)';
    }
  });
}

// Создание бронирования в Firebase
async function createBooking(bookingData) {
  try {
    await waitForFirebase();
    
    if (!window.firebaseDb) {
      throw new Error('Firebase не инициализирован');
    }

    const booking = {
      firstName: bookingData.firstName,
      lastName: bookingData.lastName,
      email: bookingData.email,
      tourType: bookingData.tourType,
      phone: bookingData.phone || '',
      participants: bookingData.participants || 1,
      groupSize: bookingData.groupSize || null,
      status: 'pending',
      createdAt: window.Timestamp.now(),
      bookingDate: window.Timestamp.fromDate(new Date())
    };

    // Добавляем в коллекцию bookings
    const docRef = await window.addDoc(
      window.collection(window.firebaseDb, 'bookings'), 
      booking
    );

    console.log('Бронирование создано с ID:', docRef.id);
    return docRef.id;
    
  } catch (error) {
    console.error('Ошибка создания бронирования:', error);
    throw error;
  }
}

// Обработка отправки формы бронирования
function initBookingForm() {
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;

  bookingForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Анимация отправки
    const submitBtn = this.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '⏳ Отправка...';
    submitBtn.disabled = true;
    
    // Получаем данные формы
    const firstNameInput = document.getElementById('firstName');
    const lastNameInput = document.getElementById('lastName');
    const emailInput = document.getElementById('email');
    const tourTypeSelect = document.getElementById('tourType');
    const groupSizeInput = document.getElementById('groupSize');
    
    const formData = {
      firstName: firstNameInput ? firstNameInput.value.trim() : '',
      lastName: lastNameInput ? lastNameInput.value.trim() : '',
      email: emailInput ? emailInput.value.trim() : '',
      tourType: tourTypeSelect ? tourTypeSelect.value : '',
      groupSize: tourTypeSelect && tourTypeSelect.value === 'group' && groupSizeInput ? groupSizeInput.value : null,
      participants: tourTypeSelect && tourTypeSelect.value === 'group' && groupSizeInput ? parseInt(groupSizeInput.value) || 1 : 1
    };
    
    // Валидация
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.tourType) {
      showNotification('Пожалуйста, заполните все обязательные поля!', 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      return;
    }
    
    try {
      const bookingId = await createBooking(formData);
      
      // Успешная отправка
      submitBtn.innerHTML = '✅ Успешно!';
      submitBtn.classList.remove('from-blue-600', 'to-blue-700');
      submitBtn.classList.add('from-green-600', 'to-green-700');
      
      // Красивое уведомление
      showNotification('Заявка принята! Мы свяжемся с вами в ближайшее время', 'success');
      
      // Сброс формы
      setTimeout(() => {
        this.reset();
        const groupSizeContainer = document.getElementById('groupSizeContainer');
        if (groupSizeContainer) {
          groupSizeContainer.classList.remove('show');
          groupSizeContainer.style.opacity = '0';
          groupSizeContainer.style.transform = 'translateY(-10px)';
        }
        
        // Возвращаем кнопку в исходное состояние
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.classList.remove('from-green-600', 'to-green-700');
        submitBtn.classList.add('from-blue-600', 'to-blue-700');
      }, 2000);
      
    } catch (error) {
      console.error('Ошибка бронирования:', error);
      showNotification('Ошибка при бронировании. Попробуйте еще раз.', 'error');
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

// ============================================
// Common Functions - Scroll Animations
// ============================================

// Анимация появления при скролле
function animateOnScroll() {
  const elements = document.querySelectorAll('.scroll-animate, .form-element');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('animated');
    }
  });
  
  // Также сразу добавляем класс animated для всех form-element на странице бронирования
  const formElements = document.querySelectorAll('.form-element');
  formElements.forEach((element, index) => {
    setTimeout(() => {
      element.classList.add('animated');
    }, index * 100);
  });
}

// Инициализация анимаций при скролле
function initScrollAnimations() {
  window.addEventListener('scroll', animateOnScroll);
  window.addEventListener('load', animateOnScroll);
  
  // Автоматическая анимация формы при загрузке
  setTimeout(() => {
    animateOnScroll();
  }, 500);
}

// ============================================
// Page Initialization
// ============================================

// Инициализация всех функций при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
  // Общие функции
  initScrollAnimations();
  
  // Page 1 (Untitled-1.html)
  initSearch();
  initRegistrationDropdown();
  initAvatarUpload();
  initUserLogin();
  initUserRegistration();
  initSlideshow();
  
  // Инициализация Firebase listeners: сессия, auth-state и realtime список пользователей
  // Эти функции ждут готовности Firebase внутри себя
  initFirebaseAuthListeners();
  initRealtimeUsersListener();
  
  // Page 2 (Untitled-2.html)
  initBookingButtons();
  
  // Page 3 (Untitled-3.html)
  initTeamCardAnimations();
  
  // Page 4 (Untitled-4.html)
  initRouteHistory();
  initImageHover();
  
  // Page 5 (Untitled-5.html)
  initGroupSizeToggle();
  initBookingForm();
});

