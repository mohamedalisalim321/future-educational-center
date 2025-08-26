const primaryTeachers = [
    {
        "name": "أحمد علي سليم",
        "subject": "اللغة الأنجليزية",
        "photo": "../assets/teachers/احمد علي سليم.jpeg",
    },
    {
        "name": "صلاح فتحي",
        "subject": "اللغة العربية",
        "photo": "../assets/teachers/صلاح فتحي.jpg",
    },
    {
        "name": "هشام عبادة",
        "subject": "اللغة العربية",
        "photo": "../assets/teachers/هشام عبادة.jpg",
    },    
    {
        "name": "نجوي",
        "subject": "اللغة العربية",
        "photo": "../assets/future.png",
    },
    {
        "name": "أيمن ذكي",
        "subject": "الرياضيات",
        "photo": "../assets/teachers/ايمن ذكي.jpg",
    },
    {
        "name": "محمود حمدي",
        "subject": "الدراسات الأجتماعية",
        "photo": "../assets/teachers/محمود حمدي.jpeg",
    },
    {
        "name": "ياسمين الأنصاري",
        "subject": "علوم",
        "photo": "../assets/future.png",
    },
    {
        "name": "زينب أحمد سليم",
        "subject": "تأسيس",
        "photo": "../assets/future.png",
    },
];

const preparatoryTeachers = [
    {
        "name": "أحمد علي سليم",
        "subject": "اللغة الأنجليزية",
        "photo": "../assets/teachers/احمد علي سليم.jpeg",
    },
    {
        "name": "سيد عودة",
        "subject": "اللغة العربية",
        "photo": "../assets/teachers/سيد عودة.jpg",
    },
    {
        "name": "كامل طه",
        "subject": "اللغة العربية",
        "photo": "../assets/teachers/كامل طه.jpg",
    },
    {
        "name": "رأفت نمر",
        "subject": "الرياضيات",
        "photo": "../assets/teachers/رأفت النمر.jpg",
    },
    {
        "name": "محمود حمدي",
        "subject": "دراسات أجتماعية",
        "photo": "../assets/teachers/محمود حمدي.jpeg",
    },

    {
        "name": "ياسمين الأنصاري",
        "subject": "علوم",
        "photo": "../assets/future.png",
    },

];

const highschoolTeachers = [
    {
        "name": "أيمن قاسم",
        "subject": "اللغة الأنجليزية",
        "photo": "../assets/teachers/ايمن قاسم.jpg",
    },
    {
        "name": "سيد عودة",
        "subject": "اللغة العربية",
        "photo": "../assets/teachers/سيد عودة.jpg",
    },
    {
        "name": "محمود حمدي",
        "subject": "تاريخ وجغرافيا",
        "photo": "../assets/teachers/محمود حمدي.jpeg",
    },

    {
        "name": "محمد النمر",
        "subject": "أحياء وعلوم متكاملة",
        "photo": "../assets/teachers/محمد النمر.jpg",
    },
    {
        "name": "عبدالله جعفر",
        "subject": "فيزياء وكيمياء وعلوم متكاملة",
        "photo": "../assets/teachers/عبدالله جعفر.jpg",
    },
];

const teachersContainer = document.getElementById("teachers-container");

function createTeacherWidget(teacher, school, aosEffect = 'fade-up', aosDelay = 0) {
    const teacherDiv = document.createElement("div");
    teacherDiv.className = "teacher-widget";
    teacherDiv.setAttribute("data-aos", aosEffect);
    teacherDiv.setAttribute("data-aos-delay", aosDelay.toString());

    // --- Teacher Photo (Directly appended) ---
    const img = document.createElement("img");
    img.src = teacher.photo;
    img.alt = `صورة ${teacher.name}`;
    img.className = "teacher-photo";
    teacherDiv.appendChild(img);

    // --- Teacher Info ---
    const infoDiv = document.createElement("div");
    infoDiv.className = "teacher-info";

    const nameHeading = document.createElement("h3");
    nameHeading.className = "teacher-name";
    nameHeading.textContent = teacher.name;
    infoDiv.appendChild(nameHeading);

    // Subject Detail Item with Icon
    const subjectDetail = document.createElement("p");
    subjectDetail.className = "teacher-detail-item";
    subjectDetail.innerHTML = `<i class="fa-solid fa-book"></i> المادة: ${teacher.subject}`;
    infoDiv.appendChild(subjectDetail);

    // Book Button
    const bookButton = document.createElement("button");
    bookButton.className = "book-button";
    bookButton.textContent = "احجز موعد";

    if (bookButton) {
        bookButton.addEventListener("click", function () {
            const teacherName = teacher.name; // Make sure 'teacher' object exists
            const schoolName = school;
            window.location.href = `form.html?teacher=${encodeURIComponent(teacherName)}&school=${schoolName}`;
        });
    }

    infoDiv.appendChild(bookButton);
    teacherDiv.appendChild(infoDiv);

    return teacherDiv;
}

function getTeachersList(school) {
    if (school == "primary") return primaryTeachers;
    else if (school == "preparatory") return preparatoryTeachers;
    else if (school == "highschool") return highschoolTeachers;
}

document.addEventListener("DOMContentLoaded", function () {
    AOS.init({
        duration: 800,
        once: true,
        easing: 'ease-in-out'
    });


    if (teachersContainer) {

        const urlParams = new URLSearchParams(window.location.search);
        const school = urlParams.get('school') || "";

        const teachersList = getTeachersList(school)

        teachersList.forEach((teacher, index) => {
            const aosDelay = index * 150;
            const widget = createTeacherWidget(teacher, school, 'fade-up', aosDelay);
            teachersContainer.appendChild(widget);
        });
    } else {
        console.error("Teachers container not found!");
    }
});