const dict = {
    uk: {
        appTitle: "🔥 Трекер", navCalc: "Норма", navDiary: "Щоденник", navGallery: "Галерея", navContact: "Контакти",
        btnProfile: "+ Профіль", titleGoal: "Моя ціль та норма",
        lblGender: "Стать", optMale: "Чоловіча", optFemale: "Жіноча",
        lblWeight: "Вага (кг)", lblHeight: "Зріст (см)", lblAge: "Вік", lblGoal: "Мета",
        optMaintain: "Утримання", optLose: "Схуднення", optGain: "Набір маси",
        btnCalc: "Розрахувати норму", btnEditNorm: "Змінити параметри", titleDiary: "Щоденник",
        btnClearDay: "Очистити день", titleDB: "База продуктів", btnScan: "📷 Скан",
        btnDish: "🍲 Зібрати страву", btnProduct: "+ Продукт", txtTouch: "Торкніться продукту, щоб додати у щоденник.",
        galleryTitle: "Галерея здорового харчування", galleryMotivation: "Здорове харчування — це інвестиція у своє тіло, яка повертається силою та енергією. Будуй найкращу версію себе щодня!",
        contactUsTitle: "Зв'яжіться з нами", formName: "Ваше ім'я", formEmail: "Ваш Email", formMsg: "Повідомлення", formSubmit: "Відправити повідомлення",
        settingsTitle: "Налаштування", themeDark: "Темна тема", lblLang: "Мова",
        btnDelProfile: "🗑 Видалити акаунт", titleNewProd: "Новий продукт", lblName: "Назва", 
        lblP: "Білки (на 100г)", lblF: "Жири (на 100г)", lblC: "Вуглеводи (на 100г)", lblPhoto: "Фото (необов'язково)", 
        btnSaveProd: "Зберегти", lblAddIng: "Додати інгредієнти:", txtAddIng: "Додайте інгредієнти для розрахунку...",
        promptProfile: "Введіть ім'я нового профілю:", promptGrams: "Скільки грамів ви з'їли?",
        errCalcFirst: "Спершу розрахуйте норму калорій!", errFillAll: "Заповніть всі поля!",
        confirmClearDay: "Очистити всі записи за цей день?", confirmDelProd: "Видалити цей продукт з бази?",
        confirmDelProfile: "УВАГА! Ви впевнені, що хочете видалити цей акаунт?", msgSent: "Повідомлення успішно відправлено!",
        strCals: "Калорії", strProt: "Біл", strFat: "Жир", strCarb: "Вуг", strTotalW: "Загальна вага", strFinalMacros: "Підсумкові БЖВ (на 100г)",
        defaultProfile: "Мій профіль", days: ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'], btnDailyTip: "💡 Порада дня",
        tips: [
            "Пийте склянку води за 30 хвилин до їжі. Це покращує травлення.",
            "Додавайте свіжі овочі до кожного прийому їжі для балансу клітковини.",
            "Не пропускайте сніданок — він запускає ваш метаболізм на весь день.",
            "Складні вуглеводи дають енергію набагато довше, ніж солодощі.",
            "Додавайте джерело білка у кожен прийом їжі — це допоможе довше залишатися ситим."
        ]
    },
    en: {
        appTitle: "🔥 Tracker", navCalc: "Norm", navDiary: "Diary", navGallery: "Gallery", navContact: "Contact",
        btnProfile: "+ Profile", titleGoal: "My Goal & Norm",
        lblGender: "Gender", optMale: "Male", optFemale: "Female",
        lblWeight: "Weight (kg)", lblHeight: "Height (cm)", lblAge: "Age", lblGoal: "Goal",
        optMaintain: "Maintain", optLose: "Lose Weight", optGain: "Gain Muscle",
        btnCalc: "Calculate Norm", btnEditNorm: "Edit Parameters", titleDiary: "Diary",
        btnClearDay: "Clear Day", titleDB: "Food Database", btnScan: "📷 Scan",
        btnDish: "🍲 Build Dish", btnProduct: "+ Product", txtTouch: "Tap a product to add it to your diary.",
        galleryTitle: "Healthy Food Gallery", galleryMotivation: "Healthy eating is an investment in your body that pays off in strength and energy.",
        contactUsTitle: "Contact Us", formName: "Your Name", formEmail: "Your Email", formMsg: "Message", formSubmit: "Send Message",
        settingsTitle: "Settings", themeDark: "Dark Theme", lblLang: "Language",
        btnDelProfile: "🗑 Delete Account", titleNewProd: "New Product", lblName: "Name", 
        lblP: "Protein (per 100g)", lblF: "Fat (per 100g)", lblC: "Carbs (per 100g)", lblPhoto: "Photo (optional)", 
        btnSaveProd: "Save", lblAddIng: "Add Ingredients:", txtAddIng: "Add ingredients to calculate...",
        promptProfile: "Enter name for the new profile:", promptGrams: "How many grams did you eat?",
        errCalcFirst: "Calculate your calorie norm first!", errFillAll: "Please fill in all fields!",
        confirmClearDay: "Clear all entries for this day?", confirmDelProd: "Delete this product from database?",
        confirmDelProfile: "WARNING! Are you sure you want to delete this account?", msgSent: "Message sent successfully!",
        strCals: "Calories", strProt: "Pro", strFat: "Fat", strCarb: "Carb", strTotalW: "Total weight", strFinalMacros: "Final Macros (per 100g)",
        defaultProfile: "My Profile", days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], btnDailyTip: "💡 Tip of the Day",
        tips: [
            "Drink a glass of water 30 minutes before a meal.",
            "Add fresh vegetables to every meal.",
            "Don't skip breakfast — it jump-starts your metabolism.",
            "Complex carbs give you energy much longer than sweets.",
            "Add a source of protein to every meal."
        ]
    }
};

let currentLang = localStorage.getItem('trackerLang') || 'uk';
function t(key) { return dict[currentLang][key] || key; }

function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(dict[currentLang][key]) el.innerText = dict[currentLang][key];
    });
    document.getElementById('lang-select').value = currentLang;
}

function changeLang() {
    currentLang = document.getElementById('lang-select').value;
    localStorage.setItem('trackerLang', currentLang);
    applyTranslations(); generateCalendarDays(); initTabs(); renderDiary();
    if(dailyTarget.cals > 0) updateCalcSummaryUI();
}

function initTheme() {
    const isDark = localStorage.getItem('trackerTheme') === 'dark';
    if (isDark) { document.body.classList.add('dark-theme'); document.getElementById('theme-toggle').checked = true; }
}

function toggleTheme() {
    const isDark = document.getElementById('theme-toggle').checked;
    if (isDark) { document.body.classList.add('dark-theme'); localStorage.setItem('trackerTheme', 'dark'); } 
    else { document.body.classList.remove('dark-theme'); localStorage.setItem('trackerTheme', 'light'); }
}

// Lightbox
function openLightbox(imageSrc) { document.getElementById('lightbox').style.display = 'flex'; document.getElementById('lightbox-img').src = imageSrc; }
function closeLightbox() { document.getElementById('lightbox').style.display = 'none'; }

function submitForm(e) { e.preventDefault(); alert(t('msgSent')); e.target.reset(); }

const db = new Dexie("CalorieTrackerDB");
db.version(2).stores({ products: 'id, name, profile', diary: 'id, day, profile' });

// Змінені шляхи на ЛОКАЛЬНУ папку img/
const defaultProducts = [
    { id: 1, name: "Куряче філе / Chicken breast", p: 23, f: 1.2, c: 0, kcal: 110, img: "img/filet.jpg", isDefault: true },
    { id: 2, name: "Гречка / Buckwheat", p: 12.6, f: 3.3, c: 62.1, kcal: 313, img: "img/greczka.jpg", isDefault: true },
    { id: 3, name: "Яйце / Egg", p: 13, f: 11, c: 1.1, kcal: 155, img: "img/jajko.jpg", isDefault: true },
    { id: 4, name: "Вівсянка / Oatmeal", p: 16.9, f: 6.9, c: 66.2, kcal: 389, img: "img/oatmeal.jpg", isDefault: true },
    { id: 5, name: "Сир кисломол. / Cottage cheese", p: 16.7, f: 9, c: 2, kcal: 157, img: "img/cottage.jpg", isDefault: true },
    { id: 6, name: "Рис / Rice", p: 7, f: 1, c: 78, kcal: 345, img: "img/ryz.jpg", isDefault: true },
    { id: 7, name: "Skyr Fruvita / Pilos", p: 12, f: 0, c: 4, kcal: 64, img: "img/sryr.jpg", isDefault: true },
    { id: 8, name: "Peanut Butter 100%", p: 27, f: 52, c: 12, kcal: 635, img: "img/peanut.jpg", isDefault: true },
    { id: 9, name: "WPC 80 Whey Protein", p: 78, f: 5, c: 6, kcal: 381, img: "img/protein.jpg", isDefault: true },
    { id: 10, name: "Фарш індички / Turkey mince", p: 18, f: 7, c: 0, kcal: 135, img: "img/turkey.jpg", isDefault: true },
    { id: 11, name: "Twaróg chudy / Lean curd", p: 19.8, f: 0.5, c: 3.5, kcal: 98, img: "img/twarog.jpg", isDefault: true },
    { id: 12, name: "Łosoś wędzony / Smoked salmon", p: 20, f: 13, c: 0, kcal: 197, img: "img/salmon.jpg", isDefault: true },
    { id: 13, name: "Tortilla Wraps (Snack Day)", p: 8.5, f: 7.5, c: 53, kcal: 315, img: "img/tortilla.jpg", isDefault: true },
    { id: 14, name: "Makaron / Pasta (Durum)", p: 12, f: 1.5, c: 72, kcal: 350, img: "img/pasta.jpg", isDefault: true },
    { id: 15, name: "Mozzarella light", p: 20, f: 9, c: 1.5, kcal: 165, img: "img/mozzarella.jpg", isDefault: true }
];

let displayDays = []; let currentDayId = ''; let productsDB = []; let weeklyData = {}; let scannedImageUrl = ""; 
let profiles = JSON.parse(localStorage.getItem('trackerProfiles')) || [];
if(profiles.length === 0) profiles = [dict[currentLang].defaultProfile || 'Мій профіль'];

let currentProfile = localStorage.getItem('currentProfile') || profiles[0];
let dailyTarget = JSON.parse(localStorage.getItem(`dailyTarget_${currentProfile}`)) || { cals: 0, p: 0, f: 0, c: 0 };
let currentDishIngredients = [];

window.onload = async () => {
    initTheme(); applyTranslations(); initProfiles(); generateCalendarDays(); initTabs();
    await loadDatabase();
    if (dailyTarget.cals > 0) { updateCalcSummaryUI(); renderDiary(); }
};

function initProfiles() {
    const select = document.getElementById('profile-select'); select.innerHTML = '';
    profiles.forEach(p => { const opt = document.createElement('option'); opt.value = p; opt.innerText = p; if(p === currentProfile) opt.selected = true; select.appendChild(opt); });
}

async function switchProfile() {
    currentProfile = document.getElementById('profile-select').value; localStorage.setItem('currentProfile', currentProfile);
    dailyTarget = JSON.parse(localStorage.getItem(`dailyTarget_${currentProfile}`)) || { cals: 0, p: 0, f: 0, c: 0 };
    if (dailyTarget.cals > 0) updateCalcSummaryUI(); else editNorm();
    await loadDatabase(); renderDiary();
}

function createNewProfile() {
    const name = prompt(t('promptProfile'));
    if(name && !profiles.includes(name)) {
        profiles.push(name); localStorage.setItem('trackerProfiles', JSON.stringify(profiles));
        currentProfile = name; localStorage.setItem('currentProfile', currentProfile);
        dailyTarget = { cals: 0, p: 0, f: 0, c: 0 }; initProfiles(); switchProfile();
    }
}

async function deleteCurrentProfile() {
    if(confirm(t('confirmDelProfile'))) {
        await db.diary.where('profile').equals(currentProfile).delete();
        await db.products.where('profile').equals(currentProfile).delete();
        localStorage.removeItem(`dailyTarget_${currentProfile}`);
        profiles = profiles.filter(p => p !== currentProfile);
        if(profiles.length === 0) profiles = [t('defaultProfile')]; 
        localStorage.setItem('trackerProfiles', JSON.stringify(profiles));
        currentProfile = profiles[0]; localStorage.setItem('currentProfile', currentProfile);
        closeModal('settings-modal'); initProfiles(); await switchProfile();
    }
}

function generateCalendarDays() {
    displayDays = []; const today = new Date();
    for(let i = 6; i >= 0; i--) {
        const d = new Date(today); d.setDate(today.getDate() - i);
        const id = d.toISOString().split('T')[0];
        const dayName = dict[currentLang].days[d.getDay()];
        const dateStr = `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth()+1).toString().padStart(2, '0')}`;
        displayDays.push({ id, label: dayName, date: dateStr }); weeklyData[id] = [];
    }
    currentDayId = displayDays[displayDays.length - 1].id; 
}

async function loadDatabase() {
    try {
        await Promise.all(defaultProducts.map(p => db.products.put({...p, profile: 'all'})));
        productsDB = await db.products.filter(p => p.profile === 'all' || p.profile === currentProfile || p.isDefault).toArray();
        renderProducts(); populateDishSelect();
        displayDays.forEach(d => weeklyData[d.id] = []);
        const profileDiary = await db.diary.filter(entry => entry.profile === currentProfile).toArray();
        profileDiary.forEach(entry => { if (weeklyData[entry.day]) weeklyData[entry.day].push(entry); });
    } catch (e) { console.error(e); }
}

function initTabs() {
    const tabsContainer = document.getElementById('days-tabs'); tabsContainer.innerHTML = '';
    displayDays.forEach((dayObj, index) => {
        const tab = document.createElement('div'); tab.className = `tab ${dayObj.id === currentDayId ? 'active' : ''}`;
        const isToday = index === displayDays.length - 1;
        tab.innerHTML = `<span>${dayObj.label} ${isToday ? '🔥' : ''}</span><span class="tab-date">${dayObj.date}</span>`;
        tab.onclick = () => { currentDayId = dayObj.id; document.querySelectorAll('.tab').forEach(t => t.classList.remove('active')); tab.classList.add('active'); renderDiary(); };
        tabsContainer.appendChild(tab);
    });
    setTimeout(() => { tabsContainer.scrollLeft = tabsContainer.scrollWidth; }, 100);
}

function calculateNorm() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const age = parseFloat(document.getElementById('age').value);
    const goal = document.getElementById('goal').value;
    const gender = document.getElementById('gender').value;

    if(!weight || !height || !age) { alert(t('errFillAll')); return; }
    let bmr = (10 * weight) + (6.25 * height) - (5 * age);
    bmr += (gender === 'male') ? 5 : -161;
    let tdee = bmr * 1.55; 
    if (goal === 'lose') tdee -= 500; if (goal === 'gain') tdee += 300;

    dailyTarget = { cals: Math.round(tdee), p: Math.round(weight * 2.2), f: Math.round(weight * 1.0), c: Math.round((tdee - (weight * 2.2 * 4) - (weight * 1.0 * 9)) / 4) };
    localStorage.setItem(`dailyTarget_${currentProfile}`, JSON.stringify(dailyTarget));
    updateCalcSummaryUI(); renderDiary();
}

function updateCalcSummaryUI() {
    document.getElementById('calc-form-container').classList.add('hidden'); document.getElementById('calc-summary-container').classList.remove('hidden');
    document.getElementById('display-cals').innerText = `${dailyTarget.cals} kcal`;
    document.getElementById('display-macros').innerText = `${t('strProt')}: ${dailyTarget.p}g | ${t('strFat')}: ${dailyTarget.f}g | ${t('strCarb')}: ${dailyTarget.c}g`;
}

function editNorm() { document.getElementById('calc-summary-container').classList.add('hidden'); document.getElementById('calc-form-container').classList.remove('hidden'); }

function renderDiary() {
    const list = document.getElementById('food-list'); const summary = document.getElementById('day-summary');
    list.innerHTML = ''; let totalKcal = 0, totalP = 0, totalF = 0, totalC = 0;

    weeklyData[currentDayId].forEach(food => {
        totalKcal += food.kcal; totalP += parseFloat(food.p); totalF += parseFloat(food.f); totalC += parseFloat(food.c);
        const div = document.createElement('div'); div.className = 'food-item';
        div.innerHTML = `
            <div class="food-item-info">
                <img src="${food.img || 'img/default.png'}" class="food-item-img">
                <div>
                    <div style="font-weight: 700; font-size: 15px;">${food.name} <span style="font-weight: 500; color: var(--text-light); font-size: 13px;">(${food.weight} g)</span></div>
                    <div style="font-size: 13px; color: var(--text-light); margin-top: 2px;">${food.kcal} kcal | P: ${food.p}g | F: ${food.f}g | C: ${food.c}g</div>
                </div>
            </div>
            <button class="btn-danger btn-sm" onclick="deleteFromDiary(${food.id})">✖</button>
        `;
        list.appendChild(div);
    });

    if(dailyTarget.cals > 0) {
        const pCals = Math.min((totalKcal / dailyTarget.cals) * 100, 100);
        const pProt = Math.min((totalP / dailyTarget.p) * 100, 100);
        const pFat = Math.min((totalF / dailyTarget.f) * 100, 100);
        const pCarb = Math.min((totalC / dailyTarget.c) * 100, 100);
        const isOver = totalKcal > dailyTarget.cals;
        summary.innerHTML = `
            <div style="background: var(--card-bg); padding: 15px; border-radius: 12px; border: 1px solid var(--border);">
                <div class="progress-group"><div class="progress-header"><span>${t('strCals')}</span><span style="color: ${isOver ? 'var(--danger)' : 'var(--text)'}">${Math.round(totalKcal)} / ${dailyTarget.cals}</span></div><div class="progress-bar-bg"><div class="progress-bar-fill" style="width: ${pCals}%; background: ${isOver ? 'var(--danger)' : 'var(--primary)'};"></div></div></div>
                <div class="macros-bars">
                    <div class="progress-group" style="margin:0;"><div class="progress-header" style="font-size:11px;"><span>${t('strProt')}</span><span>${Math.round(totalP)}/${dailyTarget.p}</span></div><div class="progress-bar-bg" style="height: 6px;"><div class="progress-bar-fill" style="width: ${pProt}%; background: var(--protein);"></div></div></div>
                    <div class="progress-group" style="margin:0;"><div class="progress-header" style="font-size:11px;"><span>${t('strFat')}</span><span>${Math.round(totalF)}/${dailyTarget.f}</span></div><div class="progress-bar-bg" style="height: 6px;"><div class="progress-bar-fill" style="width: ${pFat}%; background: var(--fat);"></div></div></div>
                    <div class="progress-group" style="margin:0;"><div class="progress-header" style="font-size:11px;"><span>${t('strCarb')}</span><span>${Math.round(totalC)}/${dailyTarget.c}</span></div><div class="progress-bar-bg" style="height: 6px;"><div class="progress-bar-fill" style="width: ${pCarb}%; background: var(--carb);"></div></div></div>
                </div>
            </div>`;
    } else { summary.innerHTML = ''; }
}

async function addFoodToDiary(product) {
    if(dailyTarget.cals === 0) { alert(t('errCalcFirst')); editNorm(); return; }
    const weightInput = prompt(`${t('promptGrams')} ("${product.name}")`, "100");
    if(weightInput === null || weightInput.trim() === "" || isNaN(weightInput)) return;
    const mult = parseFloat(weightInput) / 100;
    const consumedItem = { id: Date.now(), day: currentDayId, profile: currentProfile, name: product.name, weight: parseFloat(weightInput), img: product.img, kcal: Math.round(product.kcal * mult), p: (product.p * mult).toFixed(1), f: (product.f * mult).toFixed(1), c: (product.c * mult).toFixed(1) };
    weeklyData[currentDayId].push(consumedItem); await db.diary.add(consumedItem); renderDiary();
}

async function clearCurrentDay() {
    if(confirm(t('confirmClearDay'))) { const entriesToClear = weeklyData[currentDayId].map(f => f.id); await db.diary.bulkDelete(entriesToClear); weeklyData[currentDayId] = []; renderDiary(); }
}

async function deleteFromDiary(id) { await db.diary.delete(id); weeklyData[currentDayId] = weeklyData[currentDayId].filter(f => f.id !== id); renderDiary(); }

function renderProducts() {
    const grid = document.getElementById('products-grid'); grid.innerHTML = '';
    productsDB.forEach(prod => {
        const card = document.createElement('div'); card.className = 'product-card';
        card.innerHTML = `
            ${!prod.isDefault ? `<button class="delete-product" onclick="deleteFromDB(${prod.id}, event)">×</button>` : ''}
            <img src="${prod.img || 'img/default.png'}" class="product-img">
            <div class="product-name">${prod.name}</div>
            <div class="product-macros">${prod.kcal} kcal<br>P:${prod.p} F:${prod.f} C:${prod.c}</div>
        `;
        card.onclick = () => addFoodToDiary(prod); grid.appendChild(card);
    });
}

function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; scannedImageUrl = ""; }

function saveNewProduct() {
    const name = document.getElementById('new-name').value; const kcal = parseFloat(document.getElementById('new-kcal').value);
    if(!name || isNaN(kcal)) { alert(t('errFillAll')); return; }
    const newProd = { id: Date.now(), profile: currentProfile, name, kcal, p: parseFloat(document.getElementById('new-p').value)||0, f: parseFloat(document.getElementById('new-f').value)||0, c: parseFloat(document.getElementById('new-c').value)||0, img: scannedImageUrl, isDefault: false };
    const fileInput = document.getElementById('new-img');
    if (fileInput.files && fileInput.files[0]) { const reader = new FileReader(); reader.onload = async function(e) { newProd.img = e.target.result; await finalizeAddingProduct(newProd); }; reader.readAsDataURL(fileInput.files[0]); } else { finalizeAddingProduct(newProd); }
}

async function finalizeAddingProduct(newProd) {
    try { await db.products.add(newProd); productsDB.push(newProd); renderProducts(); populateDishSelect(); closeModal('add-product-modal'); document.querySelectorAll('#add-product-modal input').forEach(input => input.value = ''); } catch (e) { alert('Error.'); }
}

async function deleteFromDB(id, event) {
    event.stopPropagation(); if(confirm(t('confirmDelProd'))) { await db.products.delete(id); productsDB = productsDB.filter(p => p.id !== id); renderProducts(); populateDishSelect(); }
}

function populateDishSelect() {
    const select = document.getElementById('dish-product-select'); select.innerHTML = '';
    [...productsDB].sort((a,b) => a.name.localeCompare(b.name)).forEach(p => { const opt = document.createElement('option'); opt.value = p.id; opt.innerText = p.name; select.appendChild(opt); });
}

function addIngredientToDish() {
    const prodId = parseInt(document.getElementById('dish-product-select').value); const weight = parseFloat(document.getElementById('dish-product-weight').value);
    if(!weight || weight <= 0) return; const product = productsDB.find(p => p.id === prodId); if(!product) return;
    const mult = weight / 100; currentDishIngredients.push({ name: product.name, weight: weight, kcal: product.kcal * mult, p: product.p * mult, f: product.f * mult, c: product.c * mult });
    document.getElementById('dish-product-weight').value = ''; renderDishSummary();
}

function renderDishSummary() {
    const list = document.getElementById('dish-ingredients-list'); const summary = document.getElementById('dish-calc-summary');
    list.innerHTML = ''; if(currentDishIngredients.length === 0) { summary.innerHTML = t('txtAddIng'); return; }
    let totW = 0, totKcal = 0, totP = 0, totF = 0, totC = 0;
    currentDishIngredients.forEach((ing, index) => {
        totW += ing.weight; totKcal += ing.kcal; totP += ing.p; totF += ing.f; totC += ing.c;
        list.innerHTML += `<div style="display:flex; justify-content:space-between; border-bottom:1px solid var(--border); padding:4px 0;"><span>${ing.name} (${ing.weight}g)</span><button onclick="removeIngredient(${index})" style="background:none; border:none; color:var(--danger); cursor:pointer;">✖</button></div>`;
    });
    summary.innerHTML = `<strong>${t('strTotalW')}:</strong> ${totW}g<br><strong>${t('strFinalMacros')}:</strong><br><span style="color:var(--primary); font-weight:bold; font-size:16px;">${Math.round((totKcal / totW) * 100)} kcal</span> | P: ${((totP / totW) * 100).toFixed(1)}g | F: ${((totF / totW) * 100).toFixed(1)}g | C: ${((totC / totW) * 100).toFixed(1)}g`;
}

function removeIngredient(index) { currentDishIngredients.splice(index, 1); renderDishSummary(); }

async function saveDish() {
    const name = document.getElementById('dish-name').value; if(!name || currentDishIngredients.length === 0) { alert(t('errFillAll')); return; }
    let totW = 0, totKcal = 0, totP = 0, totF = 0, totC = 0;
    currentDishIngredients.forEach(ing => { totW += ing.weight; totKcal += ing.kcal; totP += ing.p; totF += ing.f; totC += ing.c; });
    await finalizeAddingProduct({ id: Date.now(), profile: currentProfile, name: name, kcal: Math.round((totKcal / totW) * 100), p: parseFloat(((totP / totW) * 100).toFixed(1)), f: parseFloat(((totF / totW) * 100).toFixed(1)), c: parseFloat(((totC / totW) * 100).toFixed(1)), img: "img/default.png", isDefault: false });
    closeModal('create-dish-modal'); currentDishIngredients = []; document.getElementById('dish-name').value = ''; renderDishSummary();
}

// Порада дня
const btnDailyTip = document.getElementById('btnDailyTip');
if (btnDailyTip) {
    btnDailyTip.addEventListener('click', () => {
        const tipsArray = dict[currentLang].tips;
        alert(tipsArray[Math.floor(Math.random() * tipsArray.length)]);
    });
}