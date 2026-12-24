import type { WorkedExample } from '../../../../types/course';

export const separableExamples: WorkedExample[] = [
  {
    id: 'separable-ex-1',
    source: 'diff eq 26 27 2.pdf, s. 1',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: "y' = x(1 + y^2)",
    steps: [
      {
        title: "$y'$ yerine yazma ve değişkenleri ayırma",
        math: '\\frac{dy}{dx} = x(1 + y^2) \\implies \\frac{dy}{1 + y^2} = x\\,dx',
        explanation:
          '$1 + y^2$ çarpanı her reel $y$ için kesinlikle pozitiftir; dolayısıyla ona bölmek güvenlidir ve kayıp kök yoktur.',
      },
      {
        title: 'Her iki tarafın integralinin alınması',
        math: '\\int \\frac{dy}{1 + y^2} = \\int x\\,dx \\implies \\arctan y = \\frac{x^2}{2} + C',
        explanation:
          'Sol tarafta temel arktanjant integrali, sağ tarafta kuvvet fonksiyonu bulunur.',
      },
      {
        title: '$y$\'nin ifade edilmesi',
        math: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
        explanation:
          'Eşitliğin her iki tarafına tanjant uygularız ($-\\frac{\\pi}{2} < \\frac{x^2}{2}+C < \\frac{\\pi}{2}$ aralığında).',
      },
    ],
    answerMath: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
  },
  {
    id: 'separable-ex-2',
    source: 'diff eq 26 27 2.pdf, s. 2 (Problem)',
    problem: 'Denklemin tüm çözümlerini bulun:',
    problemMath: "y' = 2xy^2",
    steps: [
      {
        title: 'Tekil çözümün kontrolü',
        math: 'y^2 = 0 \\implies y = 0',
        explanation:
          '$y^2$\'ye bölmeden önce $y \\equiv 0$ durumunu kontrol ederiz: yerine koyduğumuzda $0 = 2x\\cdot 0 = 0$ elde edilir, yani $y = 0$ bir çözümdür.',
      },
      {
        title: 'Değişkenleri ayırma ($y \\neq 0$) ve integral alma',
        math: '\\frac{dy}{y^2} = 2x\\,dx \\implies -\\frac{1}{y} = x^2 + C \\implies y = -\\frac{1}{x^2 + C}',
        explanation: 'Her iki tarafın integralini alır ve $y$\'yi çekeriz.',
      },
    ],
    answerMath: 'y = -\\frac{1}{x^2 + C}, \\qquad y = 0',
    note: '$y = 0$ çözümü hiçbir sonlu $C$ değeri için ana formülden elde edilemez — bu bir kayıp (tekil) çözümdür.',
  },
  {
    id: 'separable-ex-3',
    source: 'diff eq 26 27 2.pdf, s. 2 (Example)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(x - 4)y^4\\,dx - x^3(y^2 - 3)\\,dy = 0',
    steps: [
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{x - 4}{x^3}\\,dx = \\frac{y^2 - 3}{y^4}\\,dy \\qquad (x \\neq 0,\\; y \\neq 0)',
        explanation: '$x^3 y^4$ ile böleriz. Sabit $y = 0$ (ve $x = 0$) çözümlerini ayrıca not ederiz.',
      },
      {
        title: 'Terim terim bölme ve integral alma',
        math: '\\int \\left(x^{-2} - 4x^{-3}\\right)dx = \\int \\left(y^{-2} - 3y^{-4}\\right)dy',
        explanation: 'Kesirleri basit kuvvetler hâlinde ayırırız.',
      },
      {
        title: 'İntegrallerin hesaplanması',
        math: '-\\frac{1}{x} + \\frac{2}{x^2} = -\\frac{1}{y} + \\frac{1}{y^3} + C',
        explanation: '$x$ ve $y$ içeren tüm terimleri aynı tarafta toplarız.',
      },
    ],
    answerMath: '-\\frac{1}{x} + \\frac{2}{x^2} + \\frac{1}{y} - \\frac{1}{y^3} = C \\quad (\\text{ve } y = 0)',
  },
  {
    id: 'separable-ex-4',
    source: 'diff eq 26 27 2.pdf, s. 3 (Example 1)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(1 + y^2)\\,dx + (1 + x^2)\\,dy = 0',
    steps: [
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{dx}{1 + x^2} + \\frac{dy}{1 + y^2} = 0',
        explanation: 'Her iki tarafı $(1 + x^2)(1 + y^2) > 0$ ile böleriz — kayıp çözüm yoktur.',
      },
      {
        title: 'İntegral alma',
        math: '\\arctan x + \\arctan y = C',
        explanation: 'İstenirse her iki tarafın $\\tan$ değeri alınabilir: $\\frac{x + y}{1 - xy} = \\tilde{C}$.',
      },
    ],
    answerMath: '\\arctan x + \\arctan y = C \\quad \\left(\\text{veya } \\frac{x + y}{1 - xy} = c\\right)',
  },
  {
    id: 'separable-ex-5',
    source: 'diff eq 26 27 2.pdf, s. 3 (Example 2)',
    problem: 'Diferansiyel denklemi çözün ($x \\neq 3$):',
    problemMath: "y' = -\\frac{y}{x - 3} \\quad (x \\neq 3)",
    steps: [
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{dy}{y} = -\\frac{dx}{x - 3} \\quad (y \\neq 0)',
        explanation: '$y = 0$ kontrol edilir: çözümdür ($C = 0$ için yanıta dâhil olacaktır).',
      },
      {
        title: 'İntegral alma ve üs alma',
        math: '\\ln|y| = -\\ln|x - 3| + C_1 \\implies \\ln|y(x - 3)| = C_1 \\implies y = \\frac{C}{x - 3}',
        explanation: 'Logaritmaları birleştirir ve $C = 0$\'a da izin vererek $C = \\pm e^{C_1}$ olarak yeniden adlandırırız.',
      },
    ],
    answerMath: 'y = \\frac{C}{x - 3}',
  },
  {
    id: 'separable-ex-6',
    source: 'diff eq 26 27 2.pdf, s. 4 (Example 1)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '\\frac{dy}{dx} = (x - 2)^2(y - 3)',
    steps: [
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{dy}{y - 3} = (x - 2)^2\\,dx \\quad (y \\neq 3)',
        explanation: '$y = 3$ özel durumu denklemi sağlar ve daha sonra $C = 0$ ile çözüme dâhil edilir.',
      },
      {
        title: 'İntegral alma ve $y$\'nin ifade edilmesi',
        math: '\\ln|y - 3| = \\frac{(x - 2)^3}{3} + C_1 \\implies y = 3 + C e^{(x - 2)^3 / 3}',
        explanation: 'Üs alır ve $C = \\pm e^{C_1}$ olarak gösteririz ($y = 3$ için $C = 0$ dâhil).',
      },
    ],
    answerMath: 'y = 3 + C e^{(x - 2)^3 / 3}',
  },
  {
    id: 'separable-ex-7',
    source: 'diff eq 26 27 2.pdf, s. 4 (Example 2 — IVP)',
    problem: 'Başlangıç Değer Problemini çözün:',
    problemMath: '\\cos x\\, e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0, \\qquad y(0) = 0',
    steps: [
      {
        title: 'Üstel fonksiyon özelliğiyle değişkenlerin ayrılması',
        math: '\\cos x\\, e^{\\sin x}\\,dx = \\sin y\\, e^{\\cos y}\\,dy',
        explanation: '$e^{\\sin x - \\cos y} = e^{\\sin x} e^{-\\cos y}$ eşitliğini kullanır ve $e^{\\cos y}$ ile çarparız.',
      },
      {
        title: '$u = \\sin x$ ve $v = \\cos y$ dönüşümleriyle integral alma',
        math: '\\int e^{\\sin x}\\cos x\\,dx = \\int e^{\\cos y}\\sin y\\,dy \\implies e^{\\sin x} = -e^{\\cos y} + C',
        explanation: '$d(\\sin x) = \\cos x\\,dx$ ve $d(\\cos y) = -\\sin y\\,dy$ olduğundan $e^{\\sin x} + e^{\\cos y} = C$ bulunur.',
      },
      {
        title: '$y(0) = 0$ koşulundan $C$ sabitinin bulunması',
        math: 'e^{\\sin 0} + e^{\\cos 0} = C \\implies e^0 + e^1 = C \\implies C = 1 + e',
        explanation: '$x = 0, y = 0$ değerlerini yerine koyar ve özel çözümü yazarız.',
      },
    ],
    answerMath: 'e^{\\sin x} + e^{\\cos y} = 1 + e',
    note: 'Türev alarak sağlama: $e^{\\sin x}\\cos x\\,dx - e^{\\cos y}\\sin y\\,dy = 0 \\iff \\cos x\\,e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0$.',
  },
  {
    id: 'separable-ex-8',
    source: 'diff eq 26 27 2.pdf, s. 5 (Example 1 ve Exercise 2)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(1 + x)\\,dy - y\\,dx = 0',
    steps: [
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{dy}{y} = \\frac{dx}{1 + x} \\quad (x \\neq -1,\\; y \\neq 0)',
        explanation: '$y\\,dx$ terimini sağa geçirip $y(1+x)$ ile böleriz. $y = 0$ çözümü $C = 0$ durumunda dâhil olur.',
      },
      {
        title: 'İntegral alma ve üs alma',
        math: '\\ln|y| = \\ln|1 + x| + C_1 \\implies y = C(1 + x)',
        explanation: '$C = \\pm e^{C_1}$ olarak adlandırırız ($C = 0$ dâhil).',
      },
    ],
    answerMath: 'y = C(1 + x)',
  },
  {
    id: 'separable-ex-9',
    source: 'diff eq 26 27 2.pdf, s. 5 (Example 2 — IVP)',
    problem: 'Başlangıç Değer Problemini çözün:',
    problemMath: '\\frac{dy}{dx} = -\\frac{x}{y}, \\qquad y(4) = -3',
    steps: [
      {
        title: 'Değişkenleri ayırma ve integral alma',
        math: 'y\\,dy = -x\\,dx \\implies \\frac{y^2}{2} = -\\frac{x^2}{2} + C_1 \\implies x^2 + y^2 = C',
        explanation: 'Merkezi başlangıç noktasında olan çemberler ailesini elde ettik.',
      },
      {
        title: '$y(4) = -3$ koşulunun yerleştirilmesi ve dal işaretinin seçimi',
        math: '4^2 + (-3)^2 = C \\implies C = 25 \\implies y = -\\sqrt{25 - x^2}',
        explanation: '$y(4) = -3 < 0$ olduğundan $(-5, 5)$ aralığında alt yarım çemberi (kök önünde eksi işareti) seçeriz.',
      },
    ],
    answerMath: 'y = -\\sqrt{25 - x^2} \\quad (-5 < x < 5)',
  },
  {
    id: 'separable-ex-10',
    source: 'diff eq 26 27 2.pdf, s. 5 (Exercise 1)',
    problem: 'Alıştırmayı çözün:',
    problemMath: "y' = \\frac{1}{2}x(1 - y^2)",
    steps: [
      {
        title: 'Sabit çözümlerin kontrolü ve değişkenlerin ayrılması',
        math: '\\frac{dy}{1 - y^2} = \\frac{x}{2}\\,dx \\qquad (y \\neq \\pm 1)',
        explanation: '$y = 1$ ve $y = -1$ değerlerinde her iki taraf $0$ olur — bunlar sabit çözümlerdir.',
      },
      {
        title: 'Kesrin ayrılması ve integral alma',
        math: '\\frac{1}{2}\\int \\left(\\frac{1}{1+y} + \\frac{1}{1-y}\\right)dy = \\frac{x^2}{4} + C_1 \\implies \\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C',
        explanation: 'Her iki tarafı $2$ ile çarpar ve logaritmaları birleştiririz ($C = 2C_1$).',
      },
      {
        title: 'Açık biçim (üstel fonksiyon ile)',
        math: '\\frac{1+y}{1-y} = K e^{x^2/2} \\implies y = \\frac{K e^{x^2/2} - 1}{K e^{x^2/2} + 1}',
        explanation: '$K = 0$ durumunda $y = -1$ elde edilir; ek olarak $y = 1$ çözümünü belirtiriz.',
      },
    ],
    answerMath: '\\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C, \\quad y = \\pm 1',
  },
];

export const exactExamples: WorkedExample[] = [
  {
    id: 'exact-ex-1',
    source: 'diff eq 26 27 2.pdf, s. 9',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(3x^2 + 4xy)\\,dx + (2x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Tamlık koşulunun kontrolü',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 + 4xy) = 4x, \\quad N_x = \\frac{\\partial}{\\partial x}(2x^2 + 2y) = 4x',
        explanation: '$M_y = N_x = 4x$ olduğundan denklem tam diferansiyel denklemdir.',
      },
      {
        title: '$M$\'nin $x$\'e göre integralinin alınması',
        math: 'F(x,y) = \\int (3x^2 + 4xy)\\,dx + g(y) = x^3 + 2x^2y + g(y)',
        explanation:
          '$y$\'yi sabit kabul eder ve sabit yerine keyfi bir $g(y)$ fonksiyonu ekleriz.',
      },
      {
        title: '$F_y = N$ eşitliğinden $g(y)$\'nin bulunması',
        math: "F_y = 2x^2 + g'(y) = 2x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation:
          '$2x^2$ terimleri sadeleşir, geriye $g\'(y) = 2y$ kalır; buradan $g(y) = y^2$ bulunur (integral sabiti sağ taraftaki $C$ içine alınır).',
      },
    ],
    answerMath: 'x^3 + 2x^2y + y^2 = C',
  },
  {
    id: 'exact-ex-2',
    source: 'diff eq 26 27 2.pdf, s. 7',
    problem: 'Denklemin hiçbir açık dikdörtgende **tam olmadığını** gösterin:',
    problemMath: '3x^2 y\\,dx + 4x^3\\,dy = 0',
    steps: [
      {
        title: '$M_y$ ve $N_x$ kısmi türevlerinin hesaplanması',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 y) = 3x^2, \\qquad N_x = \\frac{\\partial}{\\partial x}(4x^3) = 12x^2',
        explanation: '$M = 3x^2 y$ ve $N = 4x^3$ ifadelerini yazıp çapraz olarak türev alırız.',
      },
      {
        title: 'Karşılaştırma',
        math: 'M_y = 3x^2 \\neq 12x^2 = N_x \\quad (x \\neq 0 \\text{ için})',
        explanation:
          'Herhangi bir açık dikdörtgende $x \\neq 0$ olan noktalar vardır ve bu noktalarda $M_y = N_x$ tamlık koşulu bozulur.',
      },
    ],
    answerMath: 'M_y = 3x^2 \\neq 12x^2 = N_x \\implies \\text{denklem tam değildir}',
    note: 'Bu denklemin değişkenlerine ayırma yöntemiyle kolayca çözüldüğüne dikkat edin: $\\frac{3}{x}dx + \\frac{4}{y}dy = 0 \\implies x^3 y^4 = C$.',
  },
  {
    id: 'exact-ex-3',
    source: 'diff eq 26 27 2.pdf, s. 10',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(3x^2 y + 2xy)\\,dx + (x^3 + x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Tamlık kontrolü',
        math: 'M_y = 3x^2 + 2x, \\qquad N_x = 3x^2 + 2x',
        explanation: '$M_y = N_x$ koşulu tüm $\\mathbb{R}^2$ üzerinde sağlanır.',
      },
      {
        title: '$M$\'nin $x$\'e göre integralinin alınması',
        math: 'F(x,y) = \\int (3x^2 y + 2xy)\\,dx + g(y) = x^3 y + x^2 y + g(y)',
        explanation: 'Sabit $y$ için $x$\'e göre integral alırız.',
      },
      {
        title: '$g(y)$\'nin bulunması',
        math: "F_y = x^3 + x^2 + g'(y) = x^3 + x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation: '$x$ içeren tüm terimler birbirini götürür.',
      },
    ],
    answerMath: 'x^3 y + x^2 y + y^2 = C',
  },
  {
    id: 'exact-ex-4',
    source: 'diff eq 26 27 2.pdf, s. 11 (Example 1)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(2xy + 3y^3)\\,dx + (x^2 + 9xy^2)\\,dy = 0',
    steps: [
      {
        title: 'Tamlık kontrolü',
        math: 'M_y = 2x + 9y^2, \\qquad N_x = 2x + 9y^2',
        explanation: 'Kısmi türevler eşittir — denklem tamdır.',
      },
      {
        title: '$F(x,y)$ potansiyelinin bulunması',
        math: 'F(x,y) = \\int (2xy + 3y^3)\\,dx + g(y) = x^2 y + 3xy^3 + g(y)',
        explanation: '$y$\'ye göre türev alırız: $F_y = x^2 + 9xy^2 + g\'(y) = N(x,y) \\implies g\'(y) = 0$.',
      },
    ],
    answerMath: 'x^2 y + 3xy^3 = C',
  },
  {
    id: 'exact-ex-5',
    source: 'diff eq 26 27 2.pdf, s. 11 (Example 2) ve s. 13',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Tamlık kontrolü ($dx$ ve $dy$ sırasına dikkat!)',
        math: 'M = 2xy - \\tan x,\\; N = 1 + x^2 \\implies M_y = 2x = N_x',
        explanation: '$M$ ($dx$ katsayısı) ile $N$ ($dy$ katsayısı) karıştırılmamalıdır. Denklem tam diferansiyeldir.',
      },
      {
        title: '$N$\'nin $y$\'ye göre integralinin alınması',
        math: 'F(x,y) = \\int (1 + x^2)\\,dy + h(x) = y(1 + x^2) + h(x)',
        explanation: 'Burada önce $N$\'nin $y$\'ye göre integralini almak daha kolaydır.',
      },
      {
        title: '$F_x = M$ eşitliğinden $h(x)$\'in bulunması',
        math: "F_x = 2xy + h'(x) = 2xy - \\tan x \\implies h'(x) = -\\tan x \\implies h(x) = \\ln|\\cos x|",
        explanation: 'Hatırlatma: $\\int (-\\tan x)\\,dx = \\int \\frac{-\\sin x}{\\cos x}\\,dx = \\ln|\\cos x|$.',
      },
    ],
    answerMath: 'y(1 + x^2) + \\ln|\\cos x| = C',
  },
  {
    id: 'exact-ex-6',
    source: 'diff eq 26 27 2.pdf, s. 12',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(e^x \\sin y - 2y\\sin x)\\,dx + (e^x \\cos y + 2\\cos x)\\,dy = 0',
    steps: [
      {
        title: 'Tamlık kontrolü',
        math: 'M_y = e^x \\cos y - 2\\sin x, \\qquad N_x = e^x \\cos y - 2\\sin x',
        explanation: '$M_y = N_x$ olduğundan denklem tamdır.',
      },
      {
        title: '$M$\'nin $x$\'e göre integralinin alınması',
        math: 'F(x,y) = \\int (e^x \\sin y - 2y\\sin x)\\,dx + g(y) = e^x \\sin y + 2y\\cos x + g(y)',
        explanation: '$-\\sin x$ fonksiyonunun integrali $+\\cos x$ verir.',
      },
      {
        title: '$g(y)$\'nin bulunması',
        math: "F_y = e^x \\cos y + 2\\cos x + g'(y) = N(x,y) \\implies g'(y) = 0",
        explanation: '$y$\'ye bağlı ek bir terim yoktur.',
      },
    ],
    answerMath: 'e^x \\sin y + 2y\\cos x = C',
  },
];

export const integratingFactorExamples: WorkedExample[] = [
  {
    id: 'integrating-factor-ex-1',
    source: 'diff eq 26 27 2.pdf, s. 15–16',
    problem: 'İntegrasyon çarpanını bulun ve denklemi çözün:',
    problemMath: '(x^2 + y^2 + x)\\,dx + xy\\,dy = 0',
    steps: [
      {
        title: 'Tamlık kontrolü',
        math: 'M_y = 2y, \\quad N_x = y \\implies M_y \\neq N_x',
        explanation: 'Denklem tam değildir; integrasyon çarpanı ararız.',
      },
      {
        title: '$\\lambda(x)$ bulunması',
        math: '\\frac{M_y - N_x}{N} = \\frac{2y - y}{xy} = \\frac{1}{x} \\implies \\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = e^{\\ln|x|} = x',
        explanation: 'Oran yalnızca $x$\'e bağlıdır, bu nedenle $\\lambda(x) = x$ çarpanını alırız.',
      },
      {
        title: 'Çarpma ve kontrol',
        math: '(x^3 + xy^2 + x^2)\\,dx + x^2y\\,dy = 0',
        explanation:
          'Kontrol edelim: $(\\lambda M)_y = 2xy$ ve $(\\lambda N)_x = 2xy$ — denklem artık tamdır!',
      },
      {
        title: '$F(x,y)$ potansiyelinin bulunması',
        math: 'F(x,y) = \\int (x^3 + xy^2 + x^2)\\,dx + g(y) = \\frac{x^4}{4} + \\frac{x^2y^2}{2} + \\frac{x^3}{3} + g(y)',
        explanation:
          '$y$\'ye göre türev alırız: $F_y = x^2y + g\'(y) = x^2y \\implies g\'(y) = 0 \\implies g(y) = \\text{sabit}$.',
      },
    ],
    answerMath: '\\frac{x^4}{4} + \\frac{x^3}{3} + \\frac{x^2y^2}{2} = C',
  },
  {
    id: 'integrating-factor-ex-2',
    source: 'diff eq 26 27 2.pdf, s. 14',
    problem: '$\\lambda = xy^2$ ifadesinin denklem ($y \\neq 0$) için bir integrasyon çarpanı olduğunu gösterin ve denklemi çözün:',
    problemMath: '(2y - 6x)\\,dx + (3x - 4x^2 y^{-1})\\,dy = 0',
    steps: [
      {
        title: '$\\lambda = xy^2$ ile çarpma',
        math: '(2xy^3 - 6x^2 y^2)\\,dx + (3x^2 y^2 - 4x^3 y)\\,dy = 0',
        explanation: 'İlk denklemin tam olmadığına dikkat edin: $M_y = 2 \\neq 3 - 8xy^{-1} = N_x$.',
      },
      {
        title: 'Yeni denklemin tamlık kontrolü',
        math: '(\\lambda M)_y = 6xy^2 - 12x^2 y, \\qquad (\\lambda N)_x = 6xy^2 - 12x^2 y',
        explanation: 'Türevler eşittir — $\\lambda = xy^2$ gerçekten bir integrasyon çarpanıdır.',
      },
      {
        title: '$F(x,y)$ potansiyelinin bulunması',
        math: 'F(x,y) = \\int (2xy^3 - 6x^2 y^2)\\,dx + g(y) = x^2 y^3 - 2x^3 y^2 + g(y)',
        explanation: '$y$\'ye göre kontrol: $F_y = 3x^2 y^2 - 4x^3 y + g\'(y) = \\lambda N \\implies g\'(y) = 0$.',
      },
    ],
    answerMath: 'x^2 y^3 - 2x^3 y^2 = C',
  },
  {
    id: 'integrating-factor-ex-3',
    source: 'diff eq 26 27 2.pdf, s. 15 (Örnek 2)',
    problem: 'İntegrasyon çarpanını bulun ve denklemi çözün:',
    problemMath: '(2x - 3)y\\,dx + (y^2 - x^2 + 3x)\\,dy = 0',
    steps: [
      {
        title: '$\\lambda(y)$ bulunması',
        math: 'M_y = 2x - 3, \\quad N_x = -2x + 3 \\implies \\frac{M_y - N_x}{-M} = \\frac{2(2x - 3)}{-(2x - 3)y} = -\\frac{2}{y}',
        explanation: 'Oran yalnızca $y$\'ye bağlıdır, dolayısıyla $\\lambda(y) = e^{\\int -\\frac{2}{y}\\,dy} = y^{-2}$.',
      },
      {
        title: '$y^{-2}$ ile çarpma ve kontrol',
        math: '\\frac{2x - 3}{y}\\,dx + \\left(1 + \\frac{-x^2 + 3x}{y^2}\\right)dy = 0',
        explanation: 'Tamlığı kontrol edelim: $(\\lambda M)_y = -\\frac{2x-3}{y^2} = (\\lambda N)_x$.',
      },
      {
        title: 'Potansiyelin bulunması',
        math: 'F(x,y) = \\int \\frac{2x - 3}{y}\\,dx + g(y) = \\frac{x^2 - 3x}{y} + g(y)',
        explanation: '$F_y = -\\frac{x^2-3x}{y^2} + g\'(y) = 1 + \\frac{-x^2+3x}{y^2}$ eşitliğinden $g\'(y) = 1 \\implies g(y) = y$ elde ederiz.',
      },
    ],
    answerMath: '\\frac{x^2 - 3x}{y} + y = C',
  },
  {
    id: 'integrating-factor-ex-4',
    source: 'diff eq 26 27 2.pdf, s. 17 ve s. 20 (Exercise 2)',
    problem: 'İntegrasyon çarpanını bulun ve denklemi çözün:',
    problemMath: '(2xy^3 - 2x^3 y^3 - 4xy^2 + 2x)\\,dx + (3x^2 y^2 + 4y)\\,dy = 0',
    steps: [
      {
        title: 'Tamlık kontrolü ve $\\lambda(x)$ hesabı',
        math: 'M_y = 6xy^2 - 6x^3 y^2 - 8xy, \\qquad N_x = 6xy^2',
        explanation: 'Farkı bulalım: $M_y - N_x = -6x^3 y^2 - 8xy = -2x(3x^2 y^2 + 4y) = -2xN$.',
      },
      {
        title: 'İntegrasyon çarpanı',
        math: '\\frac{M_y - N_x}{N} = -2x \\implies \\lambda(x) = e^{\\int -2x\\,dx} = e^{-x^2}',
        explanation: 'Çarpan yalnızca $x$\'e bağlıdır.',
      },
      {
        title: '$(\\lambda N)$ ifadesinin $y$\'ye göre integralinin alınması',
        math: 'F(x,y) = \\int e^{-x^2}(3x^2 y^2 + 4y)\\,dy + h(x) = e^{-x^2}(x^2 y^3 + 2y^2) + h(x)',
        explanation: 'Burada $y$\'ye göre integral almak çok daha kolaydır!',
      },
      {
        title: '$F_x = \\lambda M$ eşitliğinden $h(x)$\'in bulunması',
        math: "F_x = e^{-x^2}(2xy^3 - 2x^3 y^3 - 4xy^2) + h'(x) = \\lambda M \\implies h'(x) = 2x e^{-x^2} \\implies h(x) = -e^{-x^2}",
        explanation: '$h(x) = -e^{-x^2}$ ifadesini $F(x,y) = C$ içine yerleştiririz.',
      },
    ],
    answerMath: 'e^{-x^2}(x^2 y^3 + 2y^2 - 1) = C',
  },
  {
    id: 'integrating-factor-ex-5',
    source: 'diff eq 26 27 2.pdf, s. 18',
    problem: 'İntegrasyon çarpanını bulun ve denklemi çözün:',
    problemMath: '2xy^3\\,dx + (3x^2 y^2 + x^2 y^3 + 1)\\,dy = 0',
    steps: [
      {
        title: '$\\lambda(y)$ hesabı',
        math: 'M_y = 6xy^2, \\quad N_x = 6xy^2 + 2xy^3 \\implies \\frac{M_y - N_x}{-M} = \\frac{-2xy^3}{-2xy^3} = 1',
        explanation: 'Oran $1$ sabitine eşittir (yalnızca $y$\'ye bağlı sayılır), dolayısıyla $\\lambda(y) = e^{\\int 1\\,dy} = e^y$.',
      },
      {
        title: '$(\\lambda M)$ ifadesinin $x$\'e göre integralinin alınması',
        math: 'F(x,y) = \\int 2xy^3 e^y\\,dx + g(y) = x^2 y^3 e^y + g(y)',
        explanation: '$e^y(2xy^3)dx + e^y(3x^2y^2 + x^2y^3 + 1)dy = 0$ denklemi tamdır.',
      },
      {
        title: '$F_y = \\lambda N$ eşitliğinden $g(y)$\'nin bulunması',
        math: "F_y = e^y(3x^2 y^2 + x^2 y^3) + g'(y) = e^y(3x^2 y^2 + x^2 y^3 + 1) \\implies g'(y) = e^y \\implies g(y) = e^y",
        explanation: '$g(y) = e^y$ elde edilir ve $F(x,y) = C$ oluşturulur.',
      },
    ],
    answerMath: 'e^y(x^2 y^3 + 1) = C',
  },
  {
    id: 'integrating-factor-ex-6',
    source: 'diff eq 26 27 2.pdf, s. 19 (Örnek) ve s. 20 (Exercise 1)',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '(2xy^2 - 3y^3)\\,dx + (7 - 3xy^2)\\,dy = 0',
    steps: [
      {
        title: '$\\lambda(y)$ hesabı',
        math: 'M_y = 4xy - 9y^2, \\quad N_x = -3y^2 \\implies M_y - N_x = 4xy - 6y^2 = 2y(2x - 3y)',
        explanation: '$-M = -y^2(2x - 3y)$ ile böleriz: $\\frac{M_y - N_x}{-M} = -\\frac{2}{y} \\implies \\lambda(y) = y^{-2}$.',
      },
      {
        title: '$y^{-2}$ ile çarpma',
        math: '(2x - 3y)\\,dx + \\left(\\frac{7}{y^2} - 3x\\right)dy = 0',
        explanation: 'Kontrol: $(\\lambda M)_y = -3 = (\\lambda N)_x$ — artık tamdır!',
      },
      {
        title: 'Potansiyelin bulunması',
        math: 'F(x,y) = \\int (2x - 3y)\\,dx + g(y) = x^2 - 3xy + g(y)',
        explanation: '$F_y = -3x + g\'(y) = \\frac{7}{y^2} - 3x$ eşitliğinden $g\'(y) = \\frac{7}{y^2} \\implies g(y) = -\\frac{7}{y}$ bulunur.',
      },
    ],
    answerMath: 'x^2 - 3xy - \\frac{7}{y} = C',
  },
];
