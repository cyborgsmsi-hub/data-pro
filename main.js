const analyzeBtn = document.getElementById('analyzeBtn');

analyzeBtn.addEventListener('click', function() {
    // تغيير نص الزر
    analyzeBtn.innerText = "جاري معالجة البيانات...";
    analyzeBtn.style.backgroundColor = "#94a3b8";

    // محاكاة وقت التحليل (بعد 2 ثانية)
    setTimeout(() => {
        alert("تم تحليل البيانات بنجاح! التقارير جاهزة الآن.");
        analyzeBtn.innerText = "عرض النتائج";
        analyzeBtn.style.backgroundColor = "#27ae60";
    }, 2000);
});