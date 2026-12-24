import type { UIStrings } from '../types/course';

export const tr: UIStrings = {
  pageTitle: 'Diferansiyel Denklemler — İnteraktif Özet',
  appTitle: 'Dif. Denklemler',
  appSubtitle: 'Ders 1–14 · 28 konu',
  navHint: 'Tekerlek / iki parmak — yakınlaştır · sürükle — gezin',
  rootNodeTitle: 'Diferansiyel Denklemler',
  rootNodeSubtitle: 'ADD Dersi · 5 bölüm · 28 konu · Ders 1–14',
  searchPlaceholder: 'Denklem türü ara...',
  searchEmpty: 'Sonuç bulunamadı',
  searchClearAria: 'Aramayı temizle',
  cardGeneralForm: 'Genel Biçim',
  cardExample: 'Örnek',
  cardOpenHint: 'Teoriyi aç',
  zoomIn: 'Yakınlaştır (+)',
  zoomOut: 'Uzaklaştır (−)',
  zoomReset: 'Ölçeği %100 yap',
  fitToView: 'Tüm şema',
  zoomControlsAria: 'Yakınlaştırma kontrolleri',
  languageLabel: 'Dil',
  modalClose: 'Kapat',
  modalBackToMap: 'Şemaya dön',
  modalTocAria: 'Konu bölümleri',
  modalAlgorithmTitle: 'Kısa Çözüm Algoritması',
  modalTheoryTitle: 'Detaylı Teori',
  modalExamplesTitle: 'Ders Örneklerinin Çözümleri',
  modalExamplesQuickJump: (count) => `Örnekler (${count})`,
  modalExampleLabel: 'Örnek',
  modalExampleOf: (shown, total) =>
    shown >= total
      ? `Dersteki tüm ${shown} örnek`
      : `${total} örnekten ${shown} tanesi gösteriliyor`,
  modalMoreExamplesNote: (remaining) =>
    remaining > 0
      ? `Ders notlarında bu konuya ait yaklaşık ${remaining} örnek daha bulunmaktadır.`
      : 'Bu konudaki tüm ders örnekleri ve alıştırmalar yukarıda çözülmüştür.',
  modalAnswerLabel: 'Cevap',
  modalSourceLabel: 'Kaynak',
  modalCollapseAll: 'Çözümleri gizle',
  modalExpandAll: 'Tümünü aç',
  modalShowSolution: 'Çözümü göster',
  modalHideSolution: 'Çözümü gizle',
  modalPrevTopic: 'Önceki konu',
  modalNextTopic: 'Sonraki konu',
  modalTipLabel: 'İpucu',
  modalWarningLabel: 'Dikkat',
  branchTopicsCount: (count) => `${count} konu`,
};
