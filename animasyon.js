document.addEventListener("DOMContentLoaded", function () {

    // 1) Anasayfadaki renkli kutuya çizilen bir rota ekle
    var gorsel = document.querySelector(".karsilama-gorsel");
    if (gorsel) {
        gorsel.innerHTML =
            '<svg class="rota-svg" viewBox="0 0 300 220">' +
            '  <path class="yol-golge" d="M40 170 C 90 60, 150 200, 170 110 S 250 40, 260 60"/>' +
            '  <path class="yol" d="M40 170 C 90 60, 150 200, 170 110 S 250 40, 260 60"/>' +
            '  <path class="pin pin1" d="M40 170 m-9 -22 a9 9 0 1 1 18 0 c0 8 -9 20 -9 20 s-9 -12 -9 -20z"/>' +
            '  <path class="pin pin2" d="M170 110 m-9 -22 a9 9 0 1 1 18 0 c0 8 -9 20 -9 20 s-9 -12 -9 -20z"/>' +
            '  <path class="pin pin3" d="M260 60 m-11 -27 a11 11 0 1 1 22 0 c0 10 -11 25 -11 25 s-11 -15 -11 -25z"/>' +
            '  <circle class="halka" cx="260" cy="60" r="6"/>' +
            '</svg>';
    }

    // 2) Sayfa aşağı kaydırıldıkça öğeleri göster
    var ogeler = document.querySelectorAll(
        ".bolum-baslik, .kutu, .sehir, .ipucu-liste li, .bavul, .iki-sutun > div"
    );

    var gozlemci = new IntersectionObserver(function (girisler) {
        girisler.forEach(function (giris) {
            if (giris.isIntersecting) {
                var oge = giris.target;
                oge.classList.add("gorundu");
                gozlemci.unobserve(oge);
                // Animasyon bitince sınıfları kaldır, hover efektleri normal çalışsın
                var bekle = 900 + (parseFloat(oge.style.transitionDelay) || 0) * 1000;
                setTimeout(function () {
                    oge.classList.remove("gizli", "gorundu", "soldan", "sagdan");
                    oge.style.transitionDelay = "";
                }, bekle);
            }
        });
    }, { threshold: 0.15 });

    ogeler.forEach(function (oge, sira) {
        oge.classList.add("gizli");

        // Şehirler bir soldan bir sağdan gelsin
        if (oge.classList.contains("sehir")) {
            var sehirSirasi = Array.prototype.indexOf.call(oge.parentNode.querySelectorAll(".sehir"), oge);
            oge.classList.add(sehirSirasi % 2 === 0 ? "soldan" : "sagdan");
        }

        oge.style.transitionDelay = (sira % 3) * 0.12 + "s";
        gozlemci.observe(oge);
    });
});
