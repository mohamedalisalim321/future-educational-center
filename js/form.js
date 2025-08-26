

function getSchoolName(code) {
    switch (code) {
        case "primary": return "الابتدائي";
        case "preparatory": return "الإعدادي";
        case "highschool": return "الثانوي";
        default: return "غير محددة";
    }
}

const firebaseConfig = {
    apiKey: "AIzaSyCnAAuf1LVj8aoNFS97C1_OzYNJTrvffE0",
    authDomain: "future-educational-center.firebaseapp.com",
    projectId: "future-educational-center",
    storageBucket: "future-educational-center.firebasestorage.app",
    messagingSenderId: "993364618436",
    appId: "1:993364618436:web:e64af96f19e356a432ed91",
    measurementId: "G-PMFJN214D3",
};

firebase.initializeApp(firebaseConfig);
var db = firebase.firestore();

const urlParams = new URLSearchParams(window.location.search);
const teacher = urlParams.get('teacher') || "غير محدد";
const school = urlParams.get('school') || "";

const schoolName = getSchoolName(school);

document.getElementById("teacherName").textContent = "المعلم: " + teacher;
document.getElementById("schoolLevel").textContent = "المرحلة: " + schoolName;

document.getElementById("bookingForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const studentGrade = document.getElementById("studentGrade").value.trim();
    const phoneNumber = document.getElementById("phoneNumber").value.trim();
    const fatherPhone = document.getElementById("fatherPhone").value.trim();

    if (!studentName || !phoneNumber || !fatherPhone) return;

    if (!/^\d{11}$/.test(phoneNumber)) {
        alert("رقم الهاتف يجب أن يكون 11 رقمًا.");
        return;
    }

    if (!/^\d{11}$/.test(fatherPhone)) {
        alert("رقم ولي الأمر يجب أن يكون 11 رقمًا.");
        return;
    }

    const bookingData = {
        studentName,
        studentGrade,
        phoneNumber,
        fatherPhone,
        teacher,
        schoolName,
        timestamp: new Date().toLocaleDateString()
    };
    
    db.collection("bookings").add(bookingData)
    .then(() => {
        alert(`${studentName}\n🎉 مبروك! تم إرسال الحجز بنجاح.\n📞 سيتم التواصل معك قريبًا على الرقم: ${fatherPhone}`);
        document.getElementById("bookingForm").reset();
    })
    .catch((error) => {
        console.error("فشل في إرسال الحجز:", error);
        alert("حدث خطأ أثناء الإرسال.");
    });

});