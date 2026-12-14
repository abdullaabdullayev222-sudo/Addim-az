// Addım — sənin dəyişə biləcəyin parametrlər
window.ADDIM_CONFIG = {
  price: '5,9 AZN',          // Premium qiyməti
  period: 'ay',              // ödəniş dövrü
  priceYear: '49,9 AZN',     // illik plan qiyməti (qənaət faizi avtomatik hesablanır)
  // Şimşəkciklər (enerji) — pulsuz istifadəçi üçün. Premium-da limitsizdir.
  energyMax: 20,             // tam dolu olanda neçə şimşəkcik
  energyRefillHours: 12,     // ilk xərcləmədən neçə saat sonra yenidən dolur
  energyPerLesson: 6,        // hər YENİ dərs TAMAMLANANDA neçə şimşəkcik aparır (20 → 3–4 dərs)
  energyPerMistake: 0,       // səhv cavab şimşəkcik aparmır
  energyGiftStreak: 6,       // dərsdə ardıcıl bu qədər düz cavab → +2 şimşəkcik hədiyyə
  energyGiftPerfect: 3,      // dərsdə heç səhv yoxdursa → +3 şimşəkcik hədiyyə
  adEvery: 3,                // pulsuz istifadəçiyə hər neçə dərsdən bir Premium reklamı göstərilsin
  premiumXpBonus: 0.5,       // Premium-da dərs XP bonusu (0.5 = +50%)
  premiumXpLessons: 4,       // XP bonusu gündə neçə dərsə tətbiq olunsun (liqada ədalət üçün)

  // Ödəniş Instagram Direct vasitəsilə — kart nömrəsi tətbiqdə göstərilmir
  card: '',
  cardHolder: '',
  whatsapp: '',              // məs: '994501234567' (yalnız rəqəmlər)
  instagram: 'career.m_'
};
