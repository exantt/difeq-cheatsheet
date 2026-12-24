import type { WorkedExample } from '../../../../types/course';

export const laplaceBasicsExamples: WorkedExample[] = [
  {
    id: 'laplace-basics-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, s. 19 (Example 1)',
    problem: 'Ters Laplace dönüşümünü hesaplayın (tam kareye tamamlama):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s + 4}{s^2 + 4s + 8}\\right\\}',
    steps: [
      {
        title: 'Paydada tam kareye tamamlama',
        math: 's^2 + 4s + 8 = (s + 2)^2 + 4 = (s + 2)^2 + 2^2',
        explanation: '$a = -2$ ötelemesi ve $b = 2$ frekansını görüyoruz (paydanın kökleri karmaşıktır).',
      },
      {
        title: 'Payın kosinüs ve sinüs formüllerine uygun ayrılması',
        math: '\\frac{s + 4}{(s + 2)^2 + 2^2} = \\frac{(s + 2) + 2}{(s + 2)^2 + 2^2} = \\frac{s + 2}{(s + 2)^2 + 2^2} + \\frac{2}{(s + 2)^2 + 2^2}',
        explanation: 'Tablodaki kesirleri doğrudan görebilmek için $s + 4 = (s + 2) + 2$ şeklinde yazıyoruz.',
      },
      {
        title: 'Tablo yardımıyla ters dönüşüm',
        math: 'e^{-2t}\\cos 2t + e^{-2t}\\sin 2t = e^{-2t}(\\cos 2t + \\sin 2t)',
        explanation: '$a = -2, b = 2$ için $\\mathcal{L}^{-1}\\{\\frac{s-a}{(s-a)^2+b^2}\\}$ ve $\\mathcal{L}^{-1}\\{\\frac{b}{(s-a)^2+b^2}\\}$ formüllerini uyguluyoruz.',
      },
    ],
    answerMath: 'e^{-2t}(\\cos 2t + \\sin 2t)',
  },
  {
    id: 'laplace-basics-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, s. 2 (tanım gereği)',
    problem: '$f(t) = 1$ ($t > 0$) fonksiyonunun Laplace dönüşümünü tanım gereği hesaplayın:',
    problemMath: '\\mathcal{L}\\{1\\} = \\int_0^\\infty e^{-st}\\cdot 1\\,dt',
    steps: [
      {
        title: 'Genelleştirilmiş integralin hesaplanması ($s > 0$)',
        math: '\\lim_{b\\to\\infty}\\left[-\\frac{e^{-st}}{s}\\right]_0^b = \\lim_{b\\to\\infty}\\left(-\\frac{e^{-sb}}{s} + \\frac{1}{s}\\right) = \\frac{1}{s}',
        explanation: '$s > 0$ olduğunda $e^{-sb} \\to 0$ olur.',
      },
    ],
    answerMath: '\\mathcal{L}\\{1\\} = \\frac{1}{s} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, s. 3 (Example 1 — tanım gereği)',
    problem: '$f(t) = t$ ($t > 0$) fonksiyonunun Laplace dönüşümünü tanım gereği hesaplayın:',
    problemMath: '\\mathcal{L}\\{t\\} = \\int_0^\\infty t e^{-st}\\,dt',
    steps: [
      {
        title: 'Kısmi integrasyon ($s > 0$)',
        math: '\\left[-\\frac{t e^{-st}}{s}\\right]_0^\\infty + \\frac{1}{s}\\int_0^\\infty e^{-st}\\,dt = 0 + \\frac{1}{s}\\cdot\\frac{1}{s} = \\frac{1}{s^2}',
        explanation: '$s > 0$ iken sonsuzda sınır terimi $t e^{-st} \\to 0$ olur.',
      },
    ],
    answerMath: '\\mathcal{L}\\{t\\} = \\frac{1}{s^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, s. 3 (Example 2 — tanım gereği)',
    problem: '$f(t) = e^{at}$ ($t > 0$) fonksiyonunun Laplace dönüşümünü tanım gereği hesaplayın:',
    problemMath: '\\mathcal{L}\\{e^{at}\\} = \\int_0^\\infty e^{-st} e^{at}\\,dt',
    steps: [
      {
        title: 'Üstel ifadelerin birleştirilmesi ve integrasyon ($s > a$)',
        math: '\\int_0^\\infty e^{-(s-a)t}\\,dt = \\lim_{b\\to\\infty}\\left[\\frac{e^{-(s-a)t}}{-(s-a)}\\right]_0^b = \\frac{1}{s - a}',
        explanation: 'İntegral $s - a > 0$, yani $s > a$ için yakınsar.',
      },
    ],
    answerMath: '\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, s. 5 (Example 1)',
    problem: 'Tablo ve lineerlik kullanarak hesaplayın:',
    problemMath: '\\mathcal{L}\\{3t^2 + 5\\cos(4t)\\}',
    steps: [
      {
        title: 'Lineerliğin uygulanması',
        math: '3\\cdot\\frac{2!}{s^3} + 5\\cdot\\frac{s}{s^2 + 4^2} = \\frac{6}{s^3} + \\frac{5s}{s^2 + 16}',
        explanation: 'Sabitleri dışarı çıkarıp tablodaki görüntüleri alıyoruz ($s > 0$).',
      },
    ],
    answerMath: '\\frac{6}{s^3} + \\frac{5s}{s^2 + 16} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, s. 5 (Example 2)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{3e^{5t} + 2\\cos(2t)\\}',
    steps: [
      {
        title: 'Tablo dönüşümü',
        math: '3\\cdot\\frac{1}{s - 5} + 2\\cdot\\frac{s}{s^2 + 4}',
        explanation: 'Yakınsaklık bölgesi: $s > 5$ ($s > 5$ ve $s > 0$ aralıklarının kesişimi).',
      },
    ],
    answerMath: '\\frac{3}{s - 5} + \\frac{2s}{s^2 + 4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, s. 5 (Example 3)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{5 + e^t + 3\\cos t\\}',
    steps: [
      {
        title: 'Lineerlik ve tablo',
        math: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1}',
        explanation: 'Tabloyu terim terim uyguluyoruz ($s > 1$).',
      },
    ],
    answerMath: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1} \\quad (s > 1)',
  },
  {
    id: 'laplace-basics-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, s. 6 (Example 1)',
    problem: 'Birinci öteleme teoremi yardımıyla dönüşümü hesaplayın ($n \\in \\mathbb{N}$):',
    problemMath: '\\mathcal{L}\\{x^{n-1} e^{ax}\\}',
    steps: [
      {
        title: '$s \\to s - a$ ötelemesi',
        math: '\\mathcal{L}\\{x^{n-1}\\} = \\frac{(n - 1)!}{s^n} \\xrightarrow{\\;s \\to s - a\\;} \\frac{(n - 1)!}{(s - a)^n}',
        explanation: '$\\mathcal{L}\\{e^{ax}f(x)\\} = F(s - a)$ özelliğini kullanıyoruz ($s > a$).',
      },
    ],
    answerMath: '\\frac{(n - 1)!}{(s - a)^n} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-9',
    source: 'diff eq 26 27 14 (1).pdf, s. 6 (Example 2)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{x^3 e^{5x}\\}',
    steps: [
      {
        title: '$s \\to s - 5$ ötelemesi',
        math: '\\mathcal{L}\\{x^3\\} = \\frac{3!}{s^4} = \\frac{6}{s^4} \\implies \\mathcal{L}\\{x^3 e^{5x}\\} = \\frac{6}{(s - 5)^4}',
        explanation: '$n = 4, a = 5$ için formülün özel durumu ($s > 5$).',
      },
    ],
    answerMath: '\\frac{6}{(s - 5)^4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-10',
    source: 'diff eq 26 27 14 (1).pdf, s. 6 (Example 3)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{e^{-x}\\cos(2x)\\}',
    steps: [
      {
        title: '$s \\to s + 1$ ötelemesi',
        math: '\\mathcal{L}\\{\\cos 2x\\} = \\frac{s}{s^2 + 4} \\xrightarrow{\\;s \\to s + 1\\;} \\frac{s + 1}{(s + 1)^2 + 4}',
        explanation: '$e^{-x}$ ($a = -1$) ile çarpım, $s$ yerine $s - (-1) = s + 1$ yazar.',
      },
    ],
    answerMath: '\\frac{s + 1}{(s + 1)^2 + 4} \\quad (s > -1)',
  },
  {
    id: 'laplace-basics-ex-11',
    source: 'diff eq 26 27 14 (1).pdf, s. 7 (Example 1)',
    problem: 'Görüntünün $s$ değişkenine göre türevini alarak hesaplayın:',
    problemMath: '\\mathcal{L}\\{x^3 \\cos x\\}',
    steps: [
      {
        title: "$\\mathcal{L}\\{x^3 f(x)\\} = (-1)^3 F'''(s)$ özelliği",
        math: "F(s) = \\frac{s}{s^2 + 1}, \\qquad F'(s) = \\frac{1 - s^2}{(s^2 + 1)^2}",
        explanation: 'Bölüm kuralıyla birinci türev.',
      },
      {
        title: "İkinci türev $F''(s)$",
        math: "F''(s) = \\frac{2s(s^2 - 3)}{(s^2 + 1)^3}",
        explanation: 'Payı sadeleştiriyoruz: $-2s(s^2+1) - 4s(1-s^2) = 2s^3 - 6s$.',
      },
      {
        title: 'Üçüncü türev ve eksi işareti',
        math: "F'''(s) = \\frac{-6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\implies -F'''(s) = \\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4}",
        explanation: 'Kontrol: $\\frac{d}{ds}[2s^3-6s](s^2+1) - 6s(2s^3-6s) = (6s^2-6)(s^2+1) - 12s^4 + 36s^2 = -6s^4 + 36s^2 - 6 = -6(s^4 - 6s^2 + 1)$.',
      },
    ],
    answerMath: '\\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-12',
    source: 'diff eq 26 27 14 (1).pdf, s. 7 (Example 2)',
    problem: 'Görüntünün $s$ değişkenine göre türevini alarak hesaplayın:',
    problemMath: '\\mathcal{L}\\{x^3 e^{ax}\\}',
    steps: [
      {
        title: '$F(s) = (s - a)^{-1}$ fonksiyonunun üç kez türevi',
        math: '(-1)^3 \\frac{d^3}{ds^3}(s - a)^{-1} = -\\bigl[(-1)(-2)(-3)(s - a)^{-4}\\bigr] = \\frac{6}{(s - a)^4}',
        explanation: 'İşaretler $(-1)^3 \\cdot (-1)^3 = +1$ artı sonucunu verir ($s > a$).',
      },
    ],
    answerMath: '\\frac{6}{(s - a)^4} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-13',
    source: 'diff eq 26 27 14 (1).pdf, s. 8 (Example 1)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{4\\cos(4t) - 9\\sin(4t) + 2\\cos(10t)\\}',
    steps: [
      {
        title: 'Tablonun terim terim uygulanması',
        math: '4\\cdot\\frac{s}{s^2 + 16} - 9\\cdot\\frac{4}{s^2 + 16} + 2\\cdot\\frac{s}{s^2 + 100} = \\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100}',
        explanation: 'Paydaları aynı ($s^2 + 16$) olan ilk iki kesri birleştiriyoruz.',
      },
    ],
    answerMath: '\\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-14',
    source: 'diff eq 26 27 14 (1).pdf, s. 8 (Example 2)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{e^{3t} + \\cos(6t) - e^{3t}\\cos(6t)\\}',
    steps: [
      {
        title: 'Tablonun ve $s \\to s - 3$ ötelemesinin uygulanması',
        math: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36}',
        explanation: 'Yakınsaklık bölgesi: $s > 3$.',
      },
    ],
    answerMath: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-15',
    source: 'diff eq 26 27 14 (1).pdf, s. 9 (Example 1)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{6e^{-5t} + e^{3t} + 5t^3 - 9\\}',
    steps: [
      {
        title: 'Tablonun terim terim uygulanması',
        math: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + 5\\cdot\\frac{3!}{s^4} - \\frac{9}{s} = \\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s}',
        explanation: 'En kısıtlayıcı yakınsaklık koşulu: $s > 3$.',
      },
    ],
    answerMath: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-16',
    source: 'diff eq 26 27 14 (1).pdf, s. 9 (Example 2)',
    problem: 'Laplace dönüşümünü hesaplayın ($\\sin^2 x$ derece düşürme):',
    problemMath: '\\mathcal{L}\\{e^{7x}\\sin^2 x\\}',
    steps: [
      {
        title: 'Derece düşürme formülü',
        math: '\\sin^2 x = \\frac{1 - \\cos 2x}{2} \\implies \\mathcal{L}\\{\\sin^2 x\\} = \\frac{1}{2}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 4}\\right) = \\frac{2}{s(s^2 + 4)}',
        explanation: 'Ardından $s \\to s - 7$ ötelemesini uyguluyoruz.',
      },
    ],
    answerMath: '\\frac{2}{(s - 7)\\bigl((s - 7)^2 + 4\\bigr)} \\quad (s > 7)',
  },
  {
    id: 'laplace-basics-ex-17',
    source: 'diff eq 26 27 14 (1).pdf, s. 9 (Example 3)',
    problem: 'Laplace dönüşümünü hesaplayın:',
    problemMath: '\\mathcal{L}\\{e^{2x}(3\\sin 4x - 4\\cos 4x)\\}',
    steps: [
      {
        title: 'Parantezin görüntüsü ve $s \\to s - 2$ ötelemesi',
        math: '3\\cdot\\frac{4}{(s-2)^2 + 16} - 4\\cdot\\frac{s - 2}{(s-2)^2 + 16} = \\frac{12 - 4s + 8}{(s-2)^2 + 16} = \\frac{20 - 4s}{(s - 2)^2 + 16}',
        explanation: 'Yakınsaklık bölgesi: $s > 2$.',
      },
    ],
    answerMath: '\\frac{20 - 4s}{(s - 2)^2 + 16} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-18',
    source: 'diff eq 26 27 14 (1).pdf, s. 10',
    problem: 'Görüntünün $s$ değişkenine göre türevini alarak hesaplayın:',
    problemMath: '\\mathcal{L}\\{x(3\\sin 2x - 2\\cos 2x)\\}',
    steps: [
      {
        title: 'Parantezin görüntüsü $F(s)$',
        math: 'F(s) = \\frac{6}{s^2 + 4} - \\frac{2s}{s^2 + 4} = \\frac{6 - 2s}{s^2 + 4}',
        explanation: "$\\mathcal{L}\\{x f(x)\\} = -F'(s)$ kuralını uyguluyoruz.",
      },
      {
        title: "$-F'(s)$ hesaplanması",
        math: "-F'(s) = -\\frac{-2(s^2 + 4) - (6 - 2s)(2s)}{(s^2 + 4)^2} = \\frac{2s^2 + 8 + 12s - 4s^2}{(s^2 + 4)^2} = \\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2}",
        explanation: 'Paydaki benzer terimleri birleştirdik ($s > 0$).',
      },
    ],
    answerMath: '\\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-19',
    source: 'diff eq 26 27 14 (1).pdf, s. 11',
    problem: 'Dönüşümü hesaplayın (öteleme + $s$ değişkenine göre türev):',
    problemMath: '\\mathcal{L}\\{t \\cdot e^{2t} \\cdot \\cos 7t\\}',
    steps: [
      {
        title: '$\\cos 7t$ fonksiyonunun $t$ ile çarpılması',
        math: "\\mathcal{L}\\{t\\cos 7t\\} = -\\frac{d}{ds}\\!\\left(\\frac{s}{s^2 + 49}\\right) = -\\frac{(s^2 + 49) - 2s^2}{(s^2 + 49)^2} = \\frac{s^2 - 49}{(s^2 + 49)^2}",
        explanation: 'Önce $t$ çarpanını işliyoruz.',
      },
      {
        title: '$s \\to s - 2$ ötelemesi ($e^{2t}$ çarpanından)',
        math: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} = \\frac{s^2 - 4s - 45}{(s^2 - 4s + 53)^2}',
        explanation: 'Yakınsaklık bölgesi: $s > 2$.',
      },
    ],
    answerMath: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-20',
    source: 'diff eq 26 27 14 (1).pdf, s. 13 (4 temel örnek)',
    problem: 'Dört temel ters Laplace dönüşümünü hesaplayın:',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+1}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^2+9}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{2}{s^3}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^4}\\right\\}',
    steps: [
      {
        title: 'Tablodan doğrudan okuma',
        math: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{3}{3!}t^3 = \\frac{1}{2}t^3',
        explanation: 'Son kesirde $\\frac{3!}{s^4}$ biçimiyle eşleşmesi için $3! = 6$ ile çarpıp bölüyoruz.',
      },
    ],
    answerMath: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{1}{2}t^3',
  },
  {
    id: 'laplace-basics-ex-21',
    source: 'diff eq 26 27 14 (1).pdf, s. 14 (Example 1)',
    problem: 'Ötelemeli temel ters dönüşümler ($x$ değişkeni):',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+4}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{(s+4)^2}\\right\\}',
    steps: [
      {
        title: 'Tablo ve $s \\to s + 4$ ötelemesi',
        math: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
        explanation: 'Dört sonucun tamamı doğrudan 14. slaytta verilmiştir.',
      },
    ],
    answerMath: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
  },
  {
    id: 'laplace-basics-ex-22',
    source: 'diff eq 26 27 14 (1).pdf, s. 14 (Example 2)',
    problem: 'Ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{(s - 5)^3}\\right\\}',
    steps: [
      {
        title: '$\\frac{2!}{(s - 5)^3}$ biçimine uyarlama',
        math: '\\frac{3}{2!}\\,\\mathcal{L}^{-1}\\!\\left\\{\\frac{2!}{(s - 5)^3}\\right\\} = \\frac{3}{2} t^2 e^{5t}',
        explanation: '$n = 2, a = 5$ için $\\mathcal{L}\\{t^n e^{at}\\} = \\frac{n!}{(s-a)^{n+1}}$ formülünü kullanıyoruz.',
      },
    ],
    answerMath: '\\frac{3}{2} t^2 e^{5t}',
  },
  {
    id: 'laplace-basics-ex-23',
    source: 'diff eq 26 27 14 (1).pdf, s. 14 (Example 3)',
    problem: 'Ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3s}{(s + 1)^4}\\right\\}',
    steps: [
      {
        title: 'Payda $(s + 1)$ ifadesini ayırma',
        math: '\\frac{3s}{(s + 1)^4} = \\frac{3(s + 1) - 3}{(s + 1)^4} = \\frac{3}{(s + 1)^3} - \\frac{3}{(s + 1)^4}',
        explanation: 'Her iki kesre de ($a = -1$) tablo formülünü uyguluyoruz.',
      },
      {
        title: 'Ters dönüşüm',
        math: '3\\cdot\\frac{t^2}{2!}e^{-t} - 3\\cdot\\frac{t^3}{3!}e^{-t} = \\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
        explanation: 'Katsayıları sadeleştiriyoruz: $3/2$ ve $3/6 = 1/2$.',
      },
    ],
    answerMath: '\\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-24',
    source: 'diff eq 26 27 14 (1).pdf, s. 15 (a, b, c şıkları)',
    problem: 'Üç fonksiyon için ters dönüşümleri bulun:',
    problemMath:
      '\\text{(a) } \\frac{6}{s} - \\frac{1}{s-8} + \\frac{4}{s-3}; \\quad \\text{(b) } \\frac{19}{s+2} - \\frac{1}{3s-5} + \\frac{7}{s^5}; \\quad \\text{(c) } \\frac{6s}{s^2+25} + \\frac{3}{s^2+25}',
    steps: [
      {
        title: '(a) şıkkı',
        math: '6 - e^{8t} + 4e^{3t}',
        explanation: 'Her terim doğrudan tabloda yer alır.',
      },
      {
        title: '(b) şıkkı',
        math: '19e^{-2t} - \\frac{1}{3}\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s - 5/3}\\right\\} + \\frac{7}{4!}t^4 = 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4',
        explanation: '$3s - 5 = 3(s - 5/3)$ paydasından $3$ katsayısını dışarı çıkarmak önemlidir!',
      },
      {
        title: '(c) şıkkı',
        math: '6\\cos 5t + \\frac{3}{5}\\cdot\\frac{5}{s^2 + 25} \\longrightarrow 6\\cos 5t + \\frac{3}{5}\\sin 5t',
        explanation: 'İkinci terimde payı $b = 5$ olacak şekilde düzenliyoruz.',
      },
    ],
    answerMath:
      '\\text{(a) } 6 - e^{8t} + 4e^{3t}; \\quad \\text{(b) } 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4; \\quad \\text{(c) } 6\\cos 5t + \\frac{3}{5}\\sin 5t',
  },
  {
    id: 'laplace-basics-ex-25',
    source: 'diff eq 26 27 14 (1).pdf, s. 16 (Example 1)',
    problem: 'Ters dönüşümü hesaplayın (tam kareye tamamlama):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 + 6s + 13}\\right\\}',
    steps: [
      {
        title: 'Tam kare ve payı $b = 2$ değerine uyarlama',
        math: '\\frac{1}{(s + 3)^2 + 4} = \\frac{1}{2}\\cdot\\frac{2}{(s + 3)^2 + 2^2} \\longrightarrow \\frac{1}{2}e^{-3t}\\sin 2t',
        explanation: 'Öteleme $a = -3$, frekans $b = 2$.',
      },
    ],
    answerMath: '\\frac{1}{2}e^{-3t}\\sin 2t',
  },
  {
    id: 'laplace-basics-ex-26',
    source: 'diff eq 26 27 14 (1).pdf, s. 16 (Example 2 — Partial Fractions)',
    problem: 'Basit kesirlere ayırma yöntemiyle ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Basit kesirlere ayırma',
        math: '\\frac{1}{s(s^2 + 1)} = \\frac{1}{s} - \\frac{s}{s^2 + 1}',
        explanation: 'Kontrol: $\\frac{(s^2 + 1) - s^2}{s(s^2 + 1)} = \\frac{1}{s(s^2 + 1)}$.',
      },
      {
        title: 'Ters dönüşüm',
        math: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\} - \\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{s^2 + 1}\\right\\} = 1 - \\cos t',
        explanation: 'Her iki kesir de tabloda mevcuttur.',
      },
    ],
    answerMath: '1 - \\cos t',
  },
  {
    id: 'laplace-basics-ex-27',
    source: 'diff eq 26 27 14 (1).pdf, s. 17 (Example 1 — Partial Fractions)',
    problem: 'Basit kesirlere ayırma yöntemiyle ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: 'Basit kesirlere ayırma',
        math: '\\frac{1}{s(s - 2)} = -\\frac{1/2}{s} + \\frac{1/2}{s - 2}',
        explanation: '$s=0 \\Rightarrow A = -1/2$; $s=2 \\Rightarrow B = 1/2$.',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-28',
    source: 'diff eq 26 27 14 (1).pdf, s. 17 (Example 2 — Partial Fractions)',
    problem: 'Ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 + 3s + 2}\\right]',
    steps: [
      {
        title: 'Paydanın ve kesrin çarpanlara ayrılması',
        math: '\\frac{1}{(s + 1)(s + 2)} = \\frac{1}{s + 1} - \\frac{1}{s + 2}',
        explanation: 'Her bir terimin ters dönüşümü üstel fonksiyonları verir.',
      },
    ],
    answerMath: 'e^{-t} - e^{-2t}',
  },
  {
    id: 'laplace-basics-ex-29',
    source: 'diff eq 26 27 14 (1).pdf, s. 18 (Example 1 — Partial Fractions)',
    problem: 'Ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{s^2 - 2s + 3}{s^3 + 3s^2}\\right]',
    steps: [
      {
        title: 'Basit kesirlere ayırma',
        math: '\\frac{s^2 - 2s + 3}{s^2(s + 3)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s + 3} = -\\frac{1}{s} + \\frac{1}{s^2} + \\frac{2}{s + 3}',
        explanation: '$s^2-2s+3 = As(s+3)+B(s+3)+Cs^2$ eşitliğinden: $s=0 \\Rightarrow B=1$; $s=-3 \\Rightarrow C=2$; $s^2$ katsayısından: $A+C=1 \\Rightarrow A=-1$.',
      },
    ],
    answerMath: '-1 + t + 2e^{-3t}',
  },
  {
    id: 'laplace-basics-ex-30',
    source: 'diff eq 26 27 14 (1).pdf, s. 18 (Example 2)',
    problem: 'Ters dönüşümü hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{(s + 1)^5}\\right\\}',
    steps: [
      {
        title: 'Payda $(s + 1)$ ifadesini ayırma',
        math: '\\frac{s}{(s + 1)^5} = \\frac{(s + 1) - 1}{(s + 1)^5} = \\frac{1}{(s + 1)^4} - \\frac{1}{(s + 1)^5}',
        explanation: '$n=3$ ve $n=4$ için $\\mathcal{L}^{-1}\\{\\frac{1}{(s+1)^{n+1}}\\} = \\frac{t^n}{n!}e^{-t}$ uyguluyoruz.',
      },
    ],
    answerMath: '\\left(\\frac{t^3}{6} - \\frac{t^4}{24}\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-31',
    source: 'diff eq 26 27 14 (1).pdf, s. 19 (Example 2)',
    problem: 'Ters dönüşümü hesaplayın (tam kareye tamamlama):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 - 2s + 9}\\right\\}',
    steps: [
      {
        title: 'Tam kare',
        math: 's^2 - 2s + 9 = (s - 1)^2 + 8 = (s - 1)^2 + (2\\sqrt{2})^2',
        explanation: 'Öteleme $a = 1$, frekans $b = 2\\sqrt{2}$. $2\\sqrt{2}$ ile çarpıp bölüyoruz.',
      },
    ],
    answerMath: '\\frac{1}{2\\sqrt{2}} e^t \\sin\\!\\left(2\\sqrt{2}\\,t\\right)',
  },
  {
    id: 'laplace-basics-ex-32',
    source: 'diff eq 26 27 14 (1).pdf, s. 21 (Convolution Theorem)',
    problem: '**Konvolüsyon teoremi** yardımıyla hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: '$F(s)G(s)$ çarpımı şeklinde ayırma',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{s - 2} \\Rightarrow g(t) = e^{2t}',
        explanation: 'Konvolüsyon formülünü uyguluyoruz: $(f * g)(t) = \\int_0^t f(t - \\tau)g(\\tau)\\,d\\tau$.',
      },
      {
        title: 'Konvolüsyon integralinin hesaplanması',
        math: '\\int_0^t 1 \\cdot e^{2\\tau}\\,d\\tau = \\left[\\frac{e^{2\\tau}}{2}\\right]_0^t = \\frac{1}{2}(e^{2t} - 1)',
        explanation: 'Sonuç, basit kesirlere ayırma ile (s. 17) birebir aynıdır!',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-33',
    source: 'diff eq 26 27 14 (1).pdf, s. 22 (Convolution Theorem)',
    problem: 'Konvolüsyon teoremi yardımıyla hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 2s + 2)}\\right\\}',
    steps: [
      {
        title: 'Çarpanların ters dönüşümleri',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{(s+1)^2 + 1} \\Rightarrow g(t) = e^{-t}\\sin t',
        explanation: '1 ile konvolüsyon, sadece $0$ ile $t$ arasındaki integraldir!',
      },
      {
        title: 'İntegralin hesaplanması',
        math: '\\int_0^t e^{-\\tau}\\sin\\tau\\,d\\tau = \\left[-\\frac{e^{-\\tau}(\\sin\\tau + \\cos\\tau)}{2}\\right]_0^t = \\frac{1}{2} - \\frac{1}{2}e^{-t}(\\sin t + \\cos t)',
        explanation: 'Emin olmak için ters türevin türevini alın: $-\\frac{1}{2}[ -e^{-\\tau}(\\sin\\tau+\\cos\\tau) + e^{-\\tau}(\\cos\\tau-\\sin\\tau) ] = e^{-\\tau}\\sin\\tau$.',
      },
    ],
    answerMath: '\\frac{1}{2} - \\frac{1}{2}e^{-t}(\\cos t + \\sin t)',
  },
  {
    id: 'laplace-basics-ex-34',
    source: 'diff eq 26 27 14 (1).pdf, s. 23 (Convolution Theorem)',
    problem: 'Konvolüsyon teoremi yardımıyla hesaplayın:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Çarpanların ters dönüşümleri',
        math: 'F(s) = \\frac{1}{s^2} \\Rightarrow f(t) = t, \\qquad G(s) = \\frac{1}{s^2 + 1} \\Rightarrow g(t) = \\sin t',
        explanation: 'Konvolüsyonu yazıyoruz: $(f * g)(t) = \\int_0^t (t - \\tau)\\sin\\tau\\,d\\tau$.',
      },
      {
        title: 'Kısmi integrasyon',
        math: '\\bigl[-(t - \\tau)\\cos\\tau\\bigr]_0^t - \\int_0^t \\cos\\tau\\,d\\tau = t - \\bigl[\\sin\\tau\\bigr]_0^t = t - \\sin t',
        explanation: '$u = t - \\tau$, $dv = \\sin\\tau\\,d\\tau \\Rightarrow v = -\\cos\\tau$ seçiyoruz.',
      },
    ],
    answerMath: 't - \\sin t',
  },
];

export const laplaceOdeSystemsExamples: WorkedExample[] = [
  {
    id: 'laplace-ode-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, s. 28',
    problem: 'Laplace dönüşümü yardımıyla başlangıç değer problemini çözün:',
    problemMath: "y'' - 6y' + 5y = 3e^{2t}, \\qquad y(0) = 2, \\quad y'(0) = 3",
    steps: [
      {
        title: 'Her iki tarafa $\\mathcal{L}$ uygulanması',
        math: '\\bigl(s^2 Y - 2s - 3\\bigr) - 6\\bigl(sY - 2\\bigr) + 5Y = \\frac{3}{s - 2}',
        explanation: "$y(0) = 2$ ve $y'(0) = 3$ değerlerini hemen yerine yazıyoruz.",
      },
      {
        title: '$Y(s)$ çekilmesi',
        math: '(s^2 - 6s + 5)Y = 2s - 9 + \\frac{3}{s - 2} = \\frac{2s^2 - 13s + 21}{s - 2}',
        explanation: 'Sağ tarafı ortak paydaya getiriyoruz. Soldaki ikinci derece üç terimli çarpanlarına ayrılır: $(s-1)(s-5)$.',
      },
      {
        title: 'Basit kesirlere ayırma',
        math: 'Y(s) = \\frac{2s^2 - 13s + 21}{(s-1)(s-2)(s-5)} = \\frac{A}{s-1} + \\frac{B}{s-2} + \\frac{C}{s-5}',
        explanation:
          'Kapatma (*cover-up*) yöntemiyle: $s=1 \\Rightarrow A = \\frac{10}{(-1)(-4)} = \\frac{5}{2}$; $s=2 \\Rightarrow B = \\frac{3}{(1)(-3)} = -1$; $s=5 \\Rightarrow C = \\frac{6}{(4)(3)} = \\frac{1}{2}$.',
      },
      {
        title: 'Ters Laplace dönüşümü',
        math: 'y(t) = \\mathcal{L}^{-1}\\!\\left\\{\\frac{5/2}{s-1} - \\frac{1}{s-2} + \\frac{1/2}{s-5}\\right\\} = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
        explanation: "Kontrol: $y(0) = \\frac{5}{2} - 1 + \\frac{1}{2} = 2$ ve $y'(0) = \\frac{5}{2} - 2 + \\frac{5}{2} = 3$ — her şey tutuyor!",
      },
    ],
    answerMath: 'y(t) = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, s. 24',
    problem: 'Laplace dönüşümü ile başlangıç değer problemini çözün:',
    problemMath: "y'' + 4y = 0, \\qquad y(0) = a, \\quad y'(0) = b",
    steps: [
      {
        title: '$\\mathcal{L}$ uygulanması',
        math: '(s^2 Y - as - b) + 4Y = 0 \\implies Y(s) = \\frac{as + b}{s^2 + 4} = a\\frac{s}{s^2 + 2^2} + \\frac{b}{2}\\frac{2}{s^2 + 2^2}',
        explanation: '$2$ frekanslı kosinüs ve sinüs terimlerine hemen ayırıyoruz.',
      },
      {
        title: 'Ters dönüşüm',
        math: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
        explanation: "Kontrol: $y(0) = a$, $y'(0) = b$.",
      },
    ],
    answerMath: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
  },
  {
    id: 'laplace-ode-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, s. 25',
    problem: 'Laplace dönüşümü ile başlangıç değer problemini çözün ($x$ değişkeni):',
    problemMath: "y' + y = x, \\qquad y(0) = 1",
    steps: [
      {
        title: '$\\mathcal{L}$ uygulanması ve $Y(s)$ çekilmesi',
        math: '(sY - 1) + Y = \\frac{1}{s^2} \\implies (s + 1)Y = 1 + \\frac{1}{s^2} = \\frac{s^2 + 1}{s^2}',
        explanation: '$s + 1$ ile bölüp basit kesirlere ayırıyoruz:',
      },
      {
        title: 'Basit kesirler ve ters dönüşüm',
        math: 'Y(s) = \\frac{1}{s + 1} + \\frac{1}{s^2(s + 1)} = \\frac{1}{s^2} - \\frac{1}{s} + \\frac{2}{s + 1}',
        explanation: 'Kontrol: $\\frac{(s+1) - s(s+1) + 2s^2}{s^2(s+1)} = \\frac{s^2 + 1}{s^2(s+1)}$. $\\mathcal{L}^{-1}$ uyguluyoruz.',
      },
    ],
    answerMath: 'y(x) = x - 1 + 2e^{-x}',
  },
  {
    id: 'laplace-ode-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, s. 26',
    problem: 'Laplace dönüşümü ile başlangıç değer problemini çözün:',
    problemMath: "y'' + 4y' - 5y = 0, \\qquad y(0) = 1, \\quad y'(0) = 0",
    steps: [
      {
        title: '$\\mathcal{L}$ uygulanması',
        math: '(s^2 Y - s) + 4(sY - 1) - 5Y = 0 \\implies Y(s) = \\frac{s + 4}{(s - 1)(s + 5)}',
        explanation: 'Kapatma yöntemiyle basit kesirlere ayırıyoruz.',
      },
      {
        title: 'Basit kesirler ve $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{5/6}{s - 1} + \\frac{1/6}{s + 5} \\implies y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
        explanation: "Kontrol: $y(0) = \\frac{5}{6} + \\frac{1}{6} = 1$, $y'(0) = \\frac{5}{6} - \\frac{5}{6} = 0$.",
      },
    ],
    answerMath: 'y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
  },
  {
    id: 'laplace-ode-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, s. 27',
    problem: 'Laplace dönüşümü ile başlangıç değer problemini çözün:',
    problemMath: '\\frac{dy}{dt} - 2y = e^{5t}, \\qquad y(0) = 3',
    steps: [
      {
        title: '$\\mathcal{L}$ uygulanması',
        math: '(sY - 3) - 2Y = \\frac{1}{s - 5} \\implies Y(s) = \\frac{3}{s - 2} + \\frac{1}{(s - 2)(s - 5)}',
        explanation: '$\\frac{1}{(s-2)(s-5)} = -\\frac{1/3}{s-2} + \\frac{1/3}{s-5}$ şeklinde ayırıyoruz.',
      },
      {
        title: 'Sadeleştirme ve $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{8/3}{s - 2} + \\frac{1/3}{s - 5} \\implies y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
        explanation: 'Kontrol: $y(0) = \\frac{8}{3} + \\frac{1}{3} = 3$.',
      },
    ],
    answerMath: 'y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, s. 29 (diferansiyel denklem sistemi)',
    problem: 'Laplace dönüşümü yardımıyla sistemi çözün:',
    problemMath:
      "\\begin{cases} x' - 6x + 3y = 8e^t \\\\ y' - 2x - y = 4e^t \\end{cases}, \\qquad x(0) = -1, \\quad y(0) = 0",
    steps: [
      {
        title: '$X(s), Y(s)$ görüntülerine geçiş',
        math: '\\begin{cases} (s - 6)X + 3Y = -1 + \\frac{8}{s - 1} = \\frac{9 - s}{s - 1} \\\\ -2X + (s - 1)Y = \\frac{4}{s - 1} \\end{cases}',
        explanation: 'Sistemin determinantı: $\\Delta = (s - 6)(s - 1) + 6 = s^2 - 7s + 12 = (s - 3)(s - 4)$.',
      },
      {
        title: '$X(s)$ bulunması',
        math: 'X(s) = \\frac{-s^2 + 10s - 21}{(s-1)(s-3)(s-4)} = \\frac{-(s-3)(s-7)}{(s-1)(s-3)(s-4)} = \\frac{7 - s}{(s-1)(s-4)} = -\\frac{2}{s - 1} + \\frac{1}{s - 4}',
        explanation: '$(s - 3)$ çarpanı güzelce sadeleşti!',
      },
      {
        title: '$Y(s)$ bulunması ve ters dönüşüm',
        math: '(s - 1)Y = \\frac{4}{s - 1} + \\frac{2(7 - s)}{(s - 1)(s - 4)} = \\frac{2}{s - 4} \\implies Y(s) = \\frac{2}{(s-1)(s-4)} = -\\frac{2/3}{s - 1} + \\frac{2/3}{s - 4}',
        explanation: '$X(s)$ ve $Y(s)$ üzerine $\\mathcal{L}^{-1}$ uyguluyoruz.',
      },
    ],
    answerMath: 'x(t) = -2e^t + e^{4t}, \\qquad y(t) = -\\frac{2}{3}e^t + \\frac{2}{3}e^{4t}',
  },
  {
    id: 'laplace-ode-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, s. 31 (diferansiyel denklem sistemi)',
    problem: 'Laplace dönüşümü yardımıyla sistemi çözün:',
    problemMath:
      "\\begin{cases} x' + y = 3e^{2t} \\\\ y' + x = 0 \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = 0",
    steps: [
      {
        title: 'Görüntülere geçiş',
        math: '\\begin{cases} (sX - 2) + Y = \\frac{3}{s - 2} \\\\ X + sY = 0 \\end{cases} \\implies Y = -\\frac{X}{s}',
        explanation: '$Y = -X/s$ ifadesini birinci denklemde yerine yazıyoruz.',
      },
      {
        title: '$X(s)$ ve $Y(s)$ çekilmesi',
        math: '\\frac{s^2 - 1}{s}X = \\frac{2s - 1}{s - 2} \\implies X(s) = \\frac{s(2s - 1)}{(s - 2)(s - 1)(s + 1)}, \\quad Y(s) = -\\frac{2s - 1}{(s - 2)(s - 1)(s + 1)}',
        explanation: 'Kapatma yöntemiyle basit kesirlere ayırıyoruz:',
      },
      {
        title: 'Basit kesirler ve $\\mathcal{L}^{-1}$',
        math: 'X(s) = \\frac{2}{s - 2} - \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}, \\qquad Y(s) = -\\frac{1}{s - 2} + \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}',
        explanation: '$t = 0$ kontrolü: $x(0) = 2 - \\frac{1}{2} + \\frac{1}{2} = 2$, $y(0) = -1 + \\frac{1}{2} + \\frac{1}{2} = 0$.',
      },
    ],
    answerMath:
      'x(t) = 2e^{2t} - \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}, \\qquad y(t) = -e^{2t} + \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}',
  },
  {
    id: 'laplace-ode-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, s. 32 (diferansiyel denklem sistemi)',
    problem: 'Laplace dönüşümü yardımıyla sistemi çözün:',
    problemMath:
      "\\begin{cases} x' - 2y = 0 \\\\ y' + x - 3y = 2 \\end{cases}, \\qquad x(0) = 3, \\quad y(0) = 0",
    steps: [
      {
        title: 'Görüntülere geçiş',
        math: '\\begin{cases} sX - 3 - 2Y = 0 \\implies X = \\frac{3 + 2Y}{s} \\\\ sY + X - 3Y = \\frac{2}{s} \\end{cases}',
        explanation: '$X(s)$ ifadesini ikinci denklemde yerine yazıyoruz.',
      },
      {
        title: '$Y(s)$ bulunması',
        math: '\\left(s - 3 + \\frac{2}{s}\\right)Y = -\\frac{1}{s} \\implies Y(s) = \\frac{-1}{(s - 1)(s - 2)} = \\frac{1}{s - 1} - \\frac{1}{s - 2}',
        explanation: 'Ters dönüşüm $y(t) = e^t - e^{2t}$ sonucunu verir.',
      },
      {
        title: '$X(s)$ bulunması ve $\\mathcal{L}^{-1}$',
        math: 'X(s) = \\frac{3}{s} + \\frac{2}{s(s-1)} - \\frac{2}{s(s-2)} = \\frac{2}{s} + \\frac{2}{s - 1} - \\frac{1}{s - 2}',
        explanation: "Ters dönüşüm $x(t) = 2 + 2e^t - e^{2t}$ sonucunu verir. Kontrol: $x(0)=3$, $y(0)=0$, $x'-2y=0$, $y'+x-3y=2$!",
      },
    ],
    answerMath: 'x(t) = 2 + 2e^t - e^{2t}, \\qquad y(t) = e^t - e^{2t}',
  },
];
