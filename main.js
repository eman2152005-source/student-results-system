const studentsList = [];

class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("خطأ: اسم الطالب لا يمكن أن يكون فارغاً.");
        }
        this.#name = value.trim();
    }
    get name() { return this.#name; }

    set grade1(value) { this.#grade1 = this.validateNumber(value, "درجة المادة الأولى"); }
    get grade1() { return this.#grade1; }

    set grade2(value) { this.#grade2 = this.validateNumber(value, "درجة المادة الثانية"); }
    get grade2() { return this.#grade2; }

    set grade3(value) { this.#grade3 = this.validateNumber(value, "درجة المادة الثالثة"); }
    get grade3() { return this.#grade3; }

    set attendance(value) { this.#attendance = this.validateNumber(value, "نسبة الحضور"); }
    get attendance() { return this.#attendance; }

    validateNumber(value, fieldName) {
        if (value === "" || value === null || isNaN(value)) {
            throw new Error("خطأ: " + fieldName + " يجب ألا يكون فارغاً.");
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error("خطأ: " + fieldName + " يجب أن تكون قيمة بين 0 و 100.");
        }
        return num;
    }

    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addBtn = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

addBtn.addEventListener("click", () => {
    errorBox.innerHTML = "";

    try {
        const student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);
        renderStudentsList();

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.innerHTML = '<div class="alert alert-danger py-2 m-0">' + error.message + '</div>';
    }
});

function renderStudentsList() {
    if (studentsList.length === 0) {
        studentsBox.innerHTML = '<p class="text-muted">لا يوجد طلاب مضافين حتى الآن.</p>';
        return;
    }

    let html = '<ul class="list-group">';
    studentsList.forEach((st, index) => {
        let avg = st.getAverage().toFixed(2);
        html += '<li class="list-group-item d-flex justify-content-between align-items-center">' +
            '<span><strong>' + (index + 1) + '. ' + st.name + '</strong></span>' +
            '<span class="badge bg-primary rounded-pill">المتوسط: ' + avg + ' | الحضور: ' + st.attendance + '%</span>' +
            '</li>';
    });
    html += '</ul>';
    studentsBox.innerHTML = html;
}

mercyBtn.addEventListener("click", () => {
    errorBox.innerHTML = "";

    const strugglingStudents = studentsList.filter(st => {
        let avg = st.getAverage();
        return avg >= 40 && avg < 50;
    });

    if (strugglingStudents.length === 0) {
        reportBox.innerHTML = '<div class="alert alert-warning m-0">لا يوجد طلاب مستحقين للرأفة حالياً (المتوسطات بين 40 و 49).</div>';
        return;
    }

    const adjustedAverages = strugglingStudents.map(st => {
        let newAvg = st.getAverage() + 5;
        return newAvg > 100 ? 100 : newAvg;
    });

    const sumAverages = adjustedAverages.reduce((acc, curr) => acc + curr, 0);
    const generalAverageAfterMercy = sumAverages / adjustedAverages.length;

    let namesListHtml = strugglingStudents.map(st => '<span class="badge bg-secondary me-1">' + st.name + '</span>').join(" ");

    reportBox.innerHTML = '<div class="alert alert-success m-0">' +
        '<h5 class="alert-heading">تقرير لجنة الرأفة</h5>' +
        '<hr>' +
        '<p class="mb-1"><strong>عدد الطلاب المتعثرين:</strong> ' + strugglingStudents.length + '</p>' +
        '<p class="mb-1"><strong>أسماء الطلاب:</strong> ' + namesListHtml + '</p>' +
        '<p class="mb-0"><strong>المتوسط العام بعد الرأفة (+5 درجات):</strong> ' + generalAverageAfterMercy.toFixed(2) + '</p>' +
        '</div>';
});