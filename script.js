let miniDatabase = JSON.parse(localStorage.getItem('study_mini_db')) || {};
const targetLetters = ['س', 'م', 'ق', 'ف', 'ن', 'ب', 'د', 'ر', 'ل', 'ج', 'ه', 'و', 'ي', 'أ', 'ت', 'ك', 'ط', 'ح', 'ص', 'ع'];

// قاعدة البيانات الشاملة للمواد والدروس
const subjectsData = {
    math: {
        title: "قسم الرياضيات المتقدمة",
        icon: "fa-calculator",
        desc: "الجبر، حساب المثلثات، والتفاضل والتكامل.",
        lessons: [
            { id: 1, name: "الدوال الحقيقية ومجالها", explanation: "إيجاد أوسع مجال للدوال الجبرية والكسرية والجذرية.", laws: "• مجال الدالة الكسرية: ح - أصفار المقام.\n• جذر زوجي: ما تحت الجذر أكبر من أو يساوي صفر.", quizQuestion: "ما مجال الدالة د(س) = 5 / (س - 2) ؟", correctAnswer: "ح - {2}" },
            { id: 2, name: "النهايات والاتصال", explanation: "حساب نهاية الدوال عند نقطة بالتعويض المباشر والتحليل.", laws: "• نهاية (س^ن - أ^ن)/(س - أ) = ن × أ^(ن-1)", quizQuestion: "أوجد نهاية (س^2 - 4) / (س - 2) عندما س تؤول لـ 2.", correctAnswer: "4" }
        ]
    },
    physics: {
        title: "قسم الفيزياء التطبيقية",
        icon: "fa-atom",
        desc: "الكهربية التياريه وقوانين الدوائر المغلقة.",
        lessons: [
            { id: 1, name: "قانون أوم وتوصيل المقاومات", explanation: "العلاقة بين فرق الجهد، شدة التيار، والمقاومة الكهربية.", laws: "• فرق الجهد = التيار × المقاومة.\n• التوالي: مَ = م1 + م2.", quizQuestion: "مقاومتان 3 و 5 أوم على التوالي، فما المقاومة المكافئة؟", correctAnswer: "8" }
        ]
    },
    arabic: {
        title: "قسم اللغة العربية",
        icon: "fa-book-bookmark",
        desc: "قواعد النحو الشاملة وإعراب الأفعال.",
        lessons: [
            { id: 1, name: "إعراب الفعل المضارع", lessons: "حالات رفع ونصب وجزم الفعل المضارع.", laws: "• أدوات النصب: أن، لن، كي، حتى، لام التعليل.", quizQuestion: "ما إعراب الفعل في (لن يضيعَ الحق)؟", correctAnswer: "فعل مضارع منصوب" }
        ]
    },
    history: {
        title: "قسم التاريخ",
        icon: "fa-landmark",
        desc: "الحضارات القديمة والعصور التاريخية.",
        lessons: [
            { id: 1, name: "حضارات الوادي القديم", explanation: "دور الأنهار في قيام واستقرار الحضارات الكبرى.", laws: "• توافر المياه وتجانس المناخ من أساسيات قيام الحضارة.", quizQuestion: "على ضفاف أي نهر قامت الحضارة المصرية؟", correctAnswer: "النيل" }
        ]
    },
    integrated_science: {
        title: "قسم العلوم المتكاملة",
        icon: "fa-flask",
        desc: "الغلاف الجوي والمناخ والطاقة.",
        lessons: [
            { id: 1, name: "طبقات الغلاف الجوي", explanation: "دراسة التروبوسفير والستراتوسفير وأهميتها.", laws: "• التروبوسفير هي الطبقة المسؤولة عن الطقس والمناخ.", quizQuestion: "ما اسم طبقة الغلاف الجوي القريبة من سطح الأرض؟", correctAnswer: "التروبوسفير" }
        ]
    },
    programming: {
        title: "قسم البرمجة",
        icon: "fa-code",
        desc: "أساسيات لغة بايثون والخوارزميات.",
        lessons: [
            { id: 1, name: "أساسيات لغة بايثون (Python)", explanation: "المتغيرات، وأنواع البيانات، وطباعة المخرجات.", laws: "• تستخدم دالة print لطباعة النصوص.", quizQuestion: "ما الدالة المستخدمة للطباعة في بايثون؟", correctAnswer: "print" }
        ]
    },
    french: {
        title: "قسم اللغة الفرنسية",
        icon: "fa-language",
        desc: "تصريف الأفعال وأدوات النكرة والمعرفة.",
        lessons: [
            { id: 1, name: "أفعال المجموعة الأولى", explanation: "قواعد تصريف أفعال المجموعة الأولى المنتهية بـ er.", laws: "• نهايات الضمير Je هي e.", quizQuestion: "ما هي نهاية تصريف أفعال المجموعة الأولى مع الضمير Je؟", correctAnswer: "e" }
        ]
    }
};

let currentActiveSubject = null;
let currentActiveLesson = null;

// بناء الواجهة الرئيسية ديناميكياً لتفادي أي أخطاء في تفعيل الأزرار
document.addEventListener("DOMContentLoaded", () => {
    renderSubjects();
});

function renderSubjects() {
    let grid = document.getElementById('subjects-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (let key in subjectsData) {
        let sub = subjectsData[key];
        let card = document.createElement('div');
        card.className = 'course-card';
        card.onclick = () => openSubject(key);
        card.innerHTML = `
            <div class="course-header">
                <i class="fa-solid ${sub.icon}"></i>
            </div>
            <div class="course-body">
                <div>
                    <h3>${sub.title}</h3>
                    <p>${sub.desc}</p>
                </div>
                <button class="btn-main" style="margin-top: 15px;"><i class="fa-solid fa-arrow-left"></i> تصفح المادة</button>
            </div>
        `;
        grid.appendChild(card);
    }
}

function showHome() {
    document.getElementById('home-view').style.display = 'block';
    document.getElementById('subject-view').style.display = 'none';
    document.getElementById('lesson-view').style.display = 'none';
}

function openSubject(subjectKey) {
    currentActiveSubject = subjectKey;
    let data = subjectsData[subjectKey];
    if (!data) return;

    document.getElementById('home-view').style.display = 'none';
    document.getElementById('subject-view').style.display = 'block';
    document.getElementById('subject-category-title').innerText = data.title;

    let listContainer = document.getElementById('lessons-grid');
    listContainer.innerHTML = '';

    data.lessons.forEach(lesson => {
        let card = document.createElement('div');
        card.className = 'course-card';
        card.onclick = () => openLesson(lesson.id);
        card.innerHTML = `
            <div class="course-header" style="padding: 15px;">
                <i class="fa-solid fa-book-open" style="font-size: 28px;"></i>
            </div>
            <div class="course-body">
                <div>
                    <h3>${lesson.name}</h3>
                    <p>${lesson.explanation}</p>
                </div>
                <button class="btn-main" style="margin-top: 15px;"><i class="fa-solid fa-play"></i> ابدأ الدرس</button>
            </div>
        `;
        listContainer.appendChild(card);
    });
}

function openLesson(lessonId) {
    let data = subjectsData[currentActiveSubject];
    let lesson = data.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    currentActiveLesson = lesson;

    document.getElementById('subject-view').style.display = 'none';
    document.getElementById('lesson-view').style.display = 'block';

    document.getElementById('lesson-title-heading').innerText = lesson.name;
    document.getElementById('lesson-explanation-text').innerText = lesson.explanation;
    document.getElementById('lesson-laws-text').innerText = lesson.laws;
    document.getElementById('lesson-quiz-q').innerText = lesson.quizQuestion;
    document.getElementById('quiz-answer-input').value = '';
    document.getElementById('quiz-result').innerText = '';
}

function goBackToSubject() {
    document.getElementById('lesson-view').style.display = 'none';
    document.getElementById('subject-view').style.display = 'block';
}

function submitQuiz() {
    let ans = document.getElementById('quiz-answer-input').value.trim();
    let res = document.getElementById('quiz-result');
    if (!ans) {
        res.style.color = "#ef4444";
        res.innerText = "الرجاء كتابة الإجابة أولاً.";
        return;
    }
    if (ans.toLowerCase().includes(currentActiveLesson.correctAnswer.toLowerCase()) || currentActiveLesson.correctAnswer.toLowerCase().includes(ans.toLowerCase())) {
        res.style.color = "#10b981";
        res.innerText = "🎉 إجابة صحيحة تماماً! أحسنت الاستيعاب.";
    } else {
        res.style.color = "#d97706";
        res.innerText = "⚠️ الإجابة النموذجية هي: " + currentActiveLesson.correctAnswer;
    }
}

function openSecretPanel() {
    document.getElementById('secret-crypto-panel').style.display = 'flex';
}

function closeSecretPanel() {
    document.getElementById('secret-crypto-panel').style.display = 'none';
    document.getElementById('access-pass-input').value = '';
}

function verifyStudyAccess() {
    let pass = document.getElementById('access-pass-input').value;
    if (pass === "study123") {
        closeSecretPanel();
        document.getElementById('actual-crypto-panel').style.display = 'flex';
    } else {
        showToast("رمز التحقق غير صحيح!");
    }
}

function closeActualCrypto() {
    document.getElementById('actual-crypto-panel').style.display = 'none';
}

function encryptText() {
    let text = document.getElementById('crypto-input').value.trim();
    let outputField = document.getElementById('crypto-output');
    if (!text) {
        showToast("اكتب نصاً أولاً!");
        return;
    }

    let foundLetter = Object.keys(miniDatabase).find(key => miniDatabase[key] === text);
    if (foundLetter) {
        outputField.value = foundLetter;
        return;
    }

    let availableLetters = targetLetters.filter(l => !miniDatabase[l]);
    if (availableLetters.length === 0) {
        showToast("نفدت الحروف المتاحة!");
        return;
    }

    let assignedLetter = availableLetters[0];
    miniDatabase[assignedLetter] = text;
    localStorage.setItem('study_mini_db', JSON.stringify(miniDatabase));
    outputField.value = assignedLetter;
}

function decryptText() {
    let letter = document.getElementById('crypto-input').value.trim();
    let outputField = document.getElementById('crypto-output');
    if (!letter) {
        showToast("أدخل الحرف المشفر!");
        return;
    }

    if (miniDatabase[letter]) {
        outputField.value = miniDatabase[letter];
    } else {
        outputField.value = "هذا الحرف غير مسجل!";
    }
}

function copyResult() {
    let outputField = document.getElementById('crypto-output');
    if (!outputField.value) return;
    navigator.clipboard.writeText(outputField.value).then(() => {
        showToast("تم النسخ بنجاح!");
    });
}

function showToast(msg) {
    let toast = document.getElementById('custom-toast');
    if (!toast) return;
    toast.innerText = msg;
    toast.style.display = 'block';
    setTimeout(() => { toast.style.display = 'none'; }, 2500);
}
