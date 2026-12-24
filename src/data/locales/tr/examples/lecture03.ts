import type { WorkedExample } from '../../../../types/course';

export const linearFirstOrderExamples: WorkedExample[] = [
  {
    id: 'linear-first-order-ex-1',
    source: 'diff eq 26 27 3.pdf, s. 2 (Example 2)',
    problem: 'Denklemin genel çözümünü bulun ($x \\neq 0$):',
    problemMath: "x\\frac{dy}{dx} + 2y = x^2",
    steps: [
      {
        title: 'Standart biçime getirme',
        math: "y' + \\frac{2}{x}y = x \\implies p(x) = \\frac{2}{x}, \\quad q(x) = x",
        explanation: 'Denklemin her iki tarafını $x$ ile böleriz.',
      },
      {
        title: 'İntegrasyon çarpanı',
        math: '\\lambda(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln|x|} = x^2',
        explanation: 'Logaritma özelliğini kullanarak $\\lambda(x)$ çarpanını hesaplarız.',
      },
      {
        title: 'Toplama ve integral alma',
        math: "(x^2 y)' = x^2 \\cdot x = x^3 \\implies x^2 y = \\int x^3\\,dx + C = \\frac{x^4}{4} + C",
        explanation: 'Standart denklemi $x^2$ ile çarpar ve her iki tarafın integralini alırız.',
      },
      {
        title: '$y$\'nin ifade edilmesi',
        math: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
        explanation: 'Her iki tarafı $x^2$ ile böleriz ($C$ sabitini de bölmeyi unutmayalım!).',
      },
    ],
    answerMath: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
  },
  {
    id: 'linear-first-order-ex-2',
    source: 'diff eq 26 27 3.pdf, s. 2 (Example 1)',
    problem: 'Lineer diferansiyel denklemi çözün:',
    problemMath: "y' + xy = x",
    steps: [
      {
        title: 'İntegrasyon çarpanı',
        math: '\\lambda(x) = e^{\\int x\\,dx} = e^{x^2 / 2}',
        explanation: 'Denklem $p(x) = x$, $q(x) = x$ ile zaten standart biçimdedir.',
      },
      {
        title: 'İntegral alma',
        math: "\\left(e^{x^2/2} y\\right)' = x e^{x^2/2} \\implies e^{x^2/2} y = \\int x e^{x^2/2}\\,dx + C = e^{x^2/2} + C",
        explanation: '$u = x^2/2 \\Rightarrow du = x\\,dx$ dönüşümünü yaparız.',
      },
      {
        title: '$y$\'nin ifade edilmesi',
        math: 'y = 1 + C e^{-x^2/2}',
        explanation: 'Her iki tarafı $e^{x^2/2}$ ile böleriz.',
      },
    ],
    answerMath: 'y = 1 + C e^{-x^2/2}',
  },
  {
    id: 'linear-first-order-ex-3',
    source: 'diff eq 26 27 3.pdf, s. 3 (Example 1 — IVP)',
    problem: 'Başlangıç Değer Problemini çözün:',
    problemMath: "xy' + 3y = 2x^5, \\qquad y(2) = 1",
    steps: [
      {
        title: 'Standart biçim ve $\\lambda(x)$ çarpanı',
        math: "y' + \\frac{3}{x}y = 2x^4 \\implies \\lambda(x) = e^{\\int \\frac{3}{x}\\,dx} = x^3",
        explanation: 'Denklemi $x$ ile böleriz ($x = 2$ komşuluğunda $x > 0$).',
      },
      {
        title: 'İntegral alma',
        math: "(x^3 y)' = 2x^7 \\implies x^3 y = \\frac{x^8}{4} + C \\implies y = \\frac{x^5}{4} + \\frac{C}{x^3}",
        explanation: '$x^3$ ile çarpar, integral alır ve tekrar $x^3$ ile böleriz.',
      },
      {
        title: '$y(2) = 1$ koşulundan $C$\'nin bulunması',
        math: '1 = \\frac{2^5}{4} + \\frac{C}{2^3} = 8 + \\frac{C}{8} \\implies C = -56',
        explanation: '$x = 2, y = 1$ değerlerini yerine koyarız.',
      },
    ],
    answerMath: 'y = \\frac{x^5}{4} - \\frac{56}{x^3}',
    note: 'Sağlama: $y(2) = 8 - 7 = 1$.',
  },
  {
    id: 'linear-first-order-ex-4',
    source: 'diff eq 26 27 3.pdf, s. 3 (Example 2)',
    problem: 'Diferansiyel denklemi çözün ($x \\neq 0$):',
    problemMath: "\\frac{dy}{dx} + \\left(\\frac{2x + 1}{x}\\right)y = e^{-2x}",
    steps: [
      {
        title: 'İntegrasyon çarpanı',
        math: '\\lambda(x) = e^{\\int \\left(2 + \\frac{1}{x}\\right)dx} = e^{2x + \\ln|x|} = x e^{2x}',
        explanation: '$\\frac{2x+1}{x} = 2 + \\frac{1}{x}$ biçiminde ayırıp üstel ifadeyi sadeleştiririz.',
      },
      {
        title: 'İntegral alma',
        math: "(x e^{2x} y)' = x e^{2x} \\cdot e^{-2x} = x \\implies x e^{2x} y = \\frac{x^2}{2} + C",
        explanation: '$e^{2x}$ ve $e^{-2x}$ üstel ifadeleri güzelce sadeleşir!',
      },
      {
        title: '$y$\'nin ifade edilmesi',
        math: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
        explanation: 'Her iki tarafı $x e^{2x}$ ile böleriz.',
      },
    ],
    answerMath: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
  },
  {
    id: 'linear-first-order-ex-5',
    source: 'diff eq 26 27 3.pdf, s. 4',
    problem: 'Denklemi birinci mertebeden lineer diferansiyel denklem olarak çözün:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Standart biçime getirme',
        math: "y' + \\frac{2x}{1 + x^2}y = \\frac{\\tan x}{1 + x^2}",
        explanation: '$(1+x^2)dx$ ile bölüp $\\frac{\\tan x}{1+x^2}$ terimini sağa taşırız.',
      },
      {
        title: 'İntegrasyon çarpanı ve integral alma',
        math: "\\lambda = e^{\\int \\frac{2x}{1+x^2}\\,dx} = 1 + x^2 \\implies \\bigl((1+x^2)y\\bigr)' = \\tan x",
        explanation: 'İntegral alırız: $(1+x^2)y = -\\ln|\\cos x| + C$.',
      },
    ],
    answerMath: 'y = \\frac{C - \\ln|\\cos x|}{1 + x^2}',
    note: 'Aynı denklem 2. derste tam diferansiyel denklem (exact DE) olarak da çözülmüştü — sonuç aynıdır!',
  },
  {
    id: 'linear-first-order-ex-6',
    source: 'diff eq 26 27 3.pdf, s. 5 (Example — IVP)',
    problem: 'Başlangıç Değer Problemini çözün:',
    problemMath: "(1 + x^2)y' + 4xy = (1 + x^2)^{-2}, \\qquad y(0) = 1",
    steps: [
      {
        title: 'Standart biçim ve $\\lambda(x)$ çarpanı',
        math: "y' + \\frac{4x}{1+x^2}y = (1+x^2)^{-3} \\implies \\lambda = e^{2\\ln(1+x^2)} = (1 + x^2)^2",
        explanation: '$1 + x^2$ ile bölüp $\\lambda(x)$ çarpanını hesaplarız.',
      },
      {
        title: 'İntegral alma',
        math: "\\bigl((1+x^2)^2 y\\bigr)' = (1+x^2)^{-1} \\implies (1+x^2)^2 y = \\arctan x + C",
        explanation: '$(1+x^2)^2$ ile çarpıldıktan sonra sağ taraf temel arktanjant integralini verir.',
      },
      {
        title: '$y(0) = 1$ koşulundan $C$\'nin bulunması',
        math: '1^2 \\cdot 1 = \\arctan 0 + C \\implies C = 1 \\implies y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
        explanation: '$x = 0, y = 1$ yerine koyup $y$\'yi çekeriz.',
      },
    ],
    answerMath: 'y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
  },
  {
    id: 'linear-first-order-ex-7',
    source: 'diff eq 26 27 3.pdf, s. 5 (Exercise 1)',
    problem: 'Alıştırmayı çözün:',
    problemMath: "y' = \\csc x - y\\cot x",
    steps: [
      {
        title: 'Standart biçim ve $\\lambda(x)$ çarpanı',
        math: "y' + (\\cot x)y = \\frac{1}{\\sin x} \\implies \\lambda = e^{\\int \\cot x\\,dx} = e^{\\ln|\\sin x|} = \\sin x",
        explanation: '$y\\cot x$ terimini sola geçirip $\\lambda(x) = \\sin x$ buluruz.',
      },
      {
        title: 'İntegral alma',
        math: "(y\\sin x)' = \\sin x \\cdot \\frac{1}{\\sin x} = 1 \\implies y\\sin x = x + C",
        explanation: 'Sinüsler sadeleşir ve geriye $1$ kalır.',
      },
    ],
    answerMath: 'y = \\frac{x + C}{\\sin x}',
  },
  {
    id: 'linear-first-order-ex-8',
    source: 'diff eq 26 27 3.pdf, s. 5 (Exercise 2 — IVP)',
    problem: 'Başlangıç Değer Problemini çözün:',
    problemMath: "y' - 3y = -9x, \\qquad y(2) = 13",
    steps: [
      {
        title: 'İntegrasyon çarpanı',
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = -9x e^{-3x}",
        explanation: 'Sağ tarafın kısmi integrasyonu: $\\int (-9x)e^{-3x}\\,dx = 3x e^{-3x} + e^{-3x} + C$.',
      },
      {
        title: 'Genel çözüm',
        math: 'y = 3x + 1 + C e^{3x}',
        explanation: 'Her iki tarafı $e^{3x}$ ile çarparız.',
      },
      {
        title: '$y(2) = 13$ koşulunun yerleştirilmesi',
        math: '13 = 3(2) + 1 + C e^6 \\implies C e^6 = 6 \\implies C = 6 e^{-6}',
        explanation: '$C$ değerini genel çözümde yerine koyarız.',
      },
    ],
    answerMath: 'y = 3x + 1 + 6 e^{3(x - 2)}',
  },
  {
    id: 'linear-first-order-ex-9',
    source: 'diff eq 26 27 3.pdf, s. 5 (Exercise 3)',
    problem: 'Alıştırmayı çözün:',
    problemMath: "y' + \\frac{1}{x}y = \\sin x",
    steps: [
      {
        title: 'İntegrasyon çarpanı',
        math: "\\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = x \\implies (xy)' = x\\sin x",
        explanation: 'Denklem zaten standart biçimdedir.',
      },
      {
        title: 'Kısmi integrasyon',
        math: 'xy = \\int x\\sin x\\,dx + C = -x\\cos x + \\sin x + C',
        explanation: '$u = x$, $dv = \\sin x\\,dx \\Rightarrow v = -\\cos x$ seçeriz.',
      },
    ],
    answerMath: 'y = -\\cos x + \\frac{\\sin x}{x} + \\frac{C}{x}',
  },
];

export const homogeneousExamples: WorkedExample[] = [
  {
    id: 'homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, s. 9',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: "y' = e^{y/x} + \\frac{y}{x}",
    steps: [
      {
        title: '$y = vx$ dönüşümü',
        math: "v + x\\frac{dv}{dx} = e^v + v",
        explanation:
          "Sağ taraf yalnızca $y/x$ oranına bağlıdır, yani denklem homojendir. $y = vx$ ve $y' = v + xv'$ yerine koyarız.",
      },
      {
        title: 'Değişkenlerin ayrılması',
        math: "x\\frac{dv}{dx} = e^v \\implies e^{-v}\\,dv = \\frac{dx}{x}",
        explanation: 'Soldaki ve sağdaki $v$ terimleri birbirini götürür, değişkenler ayrılır.',
      },
      {
        title: 'İntegral alma',
        math: '\\int e^{-v}\\,dv = \\int \\frac{dx}{x} \\implies -e^{-v} = \\ln|x| + C_1 \\implies e^{-v} + \\ln|x| = C',
        explanation: 'Her iki tarafın integralini alır ve terimleri bir tarafa toplarız ($C = -C_1$).',
      },
      {
        title: '$v = y/x$ geri dönüşümü',
        math: 'e^{-y/x} + \\ln|x| = C',
        explanation: 'Başlangıçtaki $x$ ve $y$ değişkenlerine geri döneriz.',
      },
    ],
    answerMath: 'e^{-y/x} + \\ln|x| = C',
  },
  {
    id: 'homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, s. 6',
    problem: 'Fonksiyonların homojenliğini kontrol edin ve derecelerini belirleyin:',
    problemMath: "f_1(x,y) = x^2 - 2xy, \\qquad f_2(x,y) = \\frac{2x + y}{x - 2y}",
    steps: [
      {
        title: 'Birinci fonksiyon',
        math: "f_1(\\lambda x, \\lambda y) = (\\lambda x)^2 - 2(\\lambda x)(\\lambda y) = \\lambda^2(x^2 - 2xy) = \\lambda^2 f_1(x,y)",
        explanation: '$\\lambda^2$ parantez dışına çıkar — fonksiyon **2. dereceden** homojendir.',
      },
      {
        title: 'İkinci fonksiyon',
        math: "f_2(\\lambda x, \\lambda y) = \\frac{\\lambda(2x + y)}{\\lambda(x - 2y)} = \\lambda^0 f_2(x,y) = f_2(x,y)",
        explanation: '$\\lambda$ çarpanı tamamen sadeleşir — fonksiyon **0. dereceden** homojendir.',
      },
    ],
    answerMath: 'f_1 \\text{ — derece } 2; \\qquad f_2 \\text{ — derece } 0',
  },
  {
    id: 'homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, s. 7',
    problem: 'Homojen denklemi çözün:',
    problemMath: 'x\\,dy = \\left(y + x e^{-y/x}\\right)dx',
    steps: [
      {
        title: '$y = vx$ dönüşümü',
        math: "y' = \\frac{y}{x} + e^{-y/x} \\implies v + x\\frac{dv}{dx} = v + e^{-v}",
        explanation: '$x\\,dx$ ($x \\neq 0$) ile bölüp $y = vx$ yerine koyarız.',
      },
      {
        title: 'Değişkenleri ayırma ve integral alma',
        math: "x\\frac{dv}{dx} = e^{-v} \\implies e^v\\,dv = \\frac{dx}{x} \\implies e^v = \\ln|x| + C",
        explanation: '$v$ terimlerini sadeleştirir ve integral alırız.',
      },
    ],
    answerMath: 'e^{y/x} = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, s. 8',
    problem: 'Denklemin homojen olduğunu gösterin ve çözün:',
    problemMath: 'x\\cos\\!\\left(\\frac{y}{x}\\right)\\frac{dy}{dx} = y\\cos\\!\\left(\\frac{y}{x}\\right) + x',
    steps: [
      {
        title: 'Homojenlik kontrolü',
        math: "\\frac{dy}{dx} = \\frac{y}{x} + \\frac{1}{\\cos(y/x)} = g\\!\\left(\\frac{y}{x}\\right)",
        explanation: 'Sağ taraf yalnızca $y/x$ oranına bağlıdır — denklem homojendir.',
      },
      {
        title: '$y = vx$ dönüşümü ve değişkenlerin ayrılması',
        math: "v + x\\frac{dv}{dx} = v + \\frac{1}{\\cos v} \\implies \\cos v\\,dv = \\frac{dx}{x}",
        explanation: '$v$ terimleri sadeleşir, değişkenler kolayca ayrılır.',
      },
      {
        title: 'İntegral alma ve geri dönüşüm',
        math: '\\sin v = \\ln|x| + C \\implies \\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
        explanation: '$v = y/x$ ifadesine geri döneriz.',
      },
    ],
    answerMath: '\\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, s. 10',
    problem: 'Homojen denklemi çözün:',
    problemMath: '\\left(-x\\cot\\!\\left(\\frac{y}{x}\\right) + 2y\\right)dx - 2x\\,dy = 0',
    steps: [
      {
        title: '$y = vx$ dönüşümü',
        math: '(-\\cot v + 2v)\\,dx - 2(v\\,dx + x\\,dv) = 0 \\implies -\\cot v\\,dx - 2x\\,dv = 0',
        explanation: '$x$ ($x \\neq 0$) ile bölüp $y = vx$ ve $dy = v\\,dx + x\\,dv$ yerine koyarız. $2v\\,dx$ terimleri sadeleşir.',
      },
      {
        title: 'Değişkenleri ayırma ve integral alma',
        math: '2\\tan v\\,dv = -\\frac{dx}{x} \\implies -2\\ln|\\cos v| = -\\ln|x| + C_1 \\implies \\ln\\!\\left(\\cos^2 v\\right) = \\ln|x| - C_1',
        explanation: 'Hatırlatma: $\\int \\tan v\\,dv = -\\ln|\\cos v|$.',
      },
      {
        title: 'Üs alma ve geri dönüşüm',
        math: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x \\qquad (\\cos(y/x)=0 \\text{ durumu da çözümdür})',
        explanation: '$C = \\pm e^{-C_1}$ olarak gösterdik ($C = 0$ dâhil).',
      },
    ],
    answerMath: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x',
  },
  {
    id: 'homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, s. 11',
    problem: 'Homojen denklemi çözün:',
    problemMath: "x^2 y' = y^2 + xy - x^2",
    steps: [
      {
        title: '$y = vx$ dönüşümü',
        math: "v + x\\frac{dv}{dx} = v^2 + v - 1 \\implies x\\frac{dv}{dx} = v^2 - 1",
        explanation: 'Denklemi $x^2$ ($x \\neq 0$) ile bölüp $y/x = v$ yazarız. Tekil doğrular: $v = \\pm 1 \\Rightarrow y = \\pm x$.',
      },
      {
        title: 'Basit kesirlere ayırma ve integral alma',
        math: '\\frac{dv}{v^2 - 1} = \\frac{dx}{x} \\implies \\frac{1}{2}\\ln\\left|\\frac{v - 1}{v + 1}\\right| = \\ln|x| + C_1',
        explanation: 'Her iki tarafı $2$ ile çarpıp üs alırız: $\\frac{v - 1}{v + 1} = C x^2$.',
      },
      {
        title: '$v = y/x$ geri dönüşümü',
        math: '\\frac{y - x}{y + x} = C x^2',
        explanation: 'Kesrin pay ve paydasını $x$ ile çarptık.',
      },
    ],
    answerMath: '\\frac{y - x}{y + x} = C x^2, \\qquad y = \\pm x',
  },
  {
    id: 'homogeneous-ex-7',
    source: 'diff eq 26 27 3.pdf, s. 12',
    problem: 'Homojen denklemi çözün:',
    problemMath: '2x^3 y\\,dx + (x^4 + y^4)\\,dy = 0',
    steps: [
      {
        title: 'Uygun $x = uy$ dönüşümünün seçimi',
        math: '2u^3 y^4 (u\\,dy + y\\,du) + (u^4 + 1)y^4\\,dy = 0',
        explanation: 'Her iki parantez de 4. dereceden homojendir. $dx$ önünde yalnızca tek terim bulunduğundan $x = uy$ ($dx = u\\,dy + y\\,du$) dönüşümü belirgin biçimde daha kolaydır!',
      },
      {
        title: 'Değişkenlerin ayrılması',
        math: '2u^3 y\\,du + (3u^4 + 1)\\,dy = 0 \\implies \\frac{2u^3}{3u^4 + 1}\\,du = -\\frac{dy}{y}',
        explanation: '$y^4$ ile sadeleştirip $dy$ içeren terimleri gruplarız: $2u^4 + u^4 + 1 = 3u^4 + 1$.',
      },
      {
        title: '$w = 3u^4 + 1$ dönüşümüyle integral alma',
        math: '\\frac{1}{6}\\ln|3u^4 + 1| = -\\ln|y| + C_1 \\implies (3u^4 + 1)y^6 = C',
        explanation: '$6$ ile çarpar, üs alır ve $u = x/y$ yazarız: $(3x^4/y^4 + 1)y^6 = 3x^4 y^2 + y^6$.',
      },
    ],
    answerMath: '3x^4 y^2 + y^6 = C',
    note: 'Türev alarak sağlama: $(12x^3 y^2)dx + (6x^4 y + 6y^5)dy = 6y[2x^3 y\\,dx + (x^4 + y^4)dy] = 0$.',
  },
];

export const reducibleHomogeneousExamples: WorkedExample[] = [
  {
    id: 'reducible-homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, s. 14',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: '\\frac{dy}{dx} = \\frac{2x + y}{4x + 2y - 1}',
    steps: [
      {
        title: 'Durumun belirlenmesi',
        math: '\\Delta = 2 \\cdot 2 - 4 \\cdot 1 = 0',
        explanation:
          'Katsayılar orantılıdır ($4x + 2y = 2(2x+y)$) — bu paralel doğrular durumudur.',
      },
      {
        title: '$z = 2x + y$ dönüşümü',
        math: '\\frac{dz}{dx} = 2 + \\frac{dy}{dx} \\implies \\frac{dy}{dx} = \\frac{dz}{dx} - 2',
        explanation: "Yeni $z(x)$ fonksiyonunu tanımlayıp $y'$ türevini ifade ederiz.",
      },
      {
        title: 'Değişkenlerin ayrılması',
        math: '\\frac{dz}{dx} - 2 = \\frac{z}{2z - 1} \\implies \\frac{dz}{dx} = \\frac{5z - 2}{2z - 1} \\implies \\frac{2z - 1}{5z - 2}\\,dz = dx',
        explanation: 'Sağ tarafı ortak paydaya getirip $z$ ile $x$ değişkenlerini ayırırız.',
      },
      {
        title: 'İntegral alma',
        math: '\\frac{2z-1}{5z-2} = \\frac{2}{5} - \\frac{1}{5(5z-2)} \\implies \\frac{2}{5}z - \\frac{1}{25}\\ln|5z-2| = x + C',
        explanation: 'Polinom bölmesi yaparak tam kısmı ayırır ve her iki terimin integralini alırız.',
      },
      {
        title: '$z = 2x + y$ geri dönüşümü ve sadeleştirme',
        math: '10(2x+y) - \\ln|10x+5y-2| = 25x + 25C \\implies 10y - 5x - \\ln|10x+5y-2| = C_1',
        explanation: 'Her iki tarafı $25$ ile çarpar, $z = 2x+y$ yerine koyar ve $C_1 = 25C$ olarak adlandırırız.',
      },
    ],
    answerMath: '10y - 5x - \\ln|10x + 5y - 2| = C_1',
  },
  {
    id: 'reducible-homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, s. 13',
    problem: 'Denklemi çözün (paralel doğrular durumu):',
    problemMath: '(2x + 3y + 1)\\,dx + (4x + 6y + 1)\\,dy = 0',
    steps: [
      {
        title: 'Durumun belirlenmesi ve $z = 2x + 3y$ dönüşümü',
        math: '\\Delta = 2\\cdot 6 - 4\\cdot 3 = 0, \\qquad dz = 2\\,dx + 3\\,dy \\implies dy = \\frac{dz - 2\\,dx}{3}',
        explanation: 'Orantılılığı fark ederiz: $4x + 6y = 2(2x + 3y) = 2z$.',
      },
      {
        title: 'Yerine koyma ve değişkenlerin ayrılması',
        math: '3(z + 1)\\,dx + (2z + 1)(dz - 2\\,dx) = 0 \\implies (-z + 1)\\,dx + (2z + 1)\\,dz = 0',
        explanation: '$dx$ önündeki benzer terimleri toplarız: $3z + 3 - 4z - 2 = 1 - z$. Buradan $\\frac{2z + 1}{z - 1}\\,dz = dx$.',
      },
      {
        title: 'İntegral alma',
        math: '\\int \\left(2 + \\frac{3}{z - 1}\\right)dz = \\int dx \\implies 2z + 3\\ln|z - 1| = x + C',
        explanation: '$\\frac{2z+1}{z-1} = 2 + \\frac{3}{z-1}$ tam kısmını ayırıp integral alırız.',
      },
      {
        title: '$z = 2x + 3y$ geri dönüşümü',
        math: '2(2x + 3y) + 3\\ln|2x + 3y - 1| = x + C \\implies 3x + 6y + 3\\ln|2x + 3y - 1| = C',
        explanation: '$3$\'e bölüp $C_1 = C/3$ olarak adlandırırız.',
      },
    ],
    answerMath: 'x + 2y + \\ln|2x + 3y - 1| = C_1',
    note: 'Sağlama: $dx + 2dy + \\frac{2dx + 3dy}{2x+3y-1} = \\frac{(2x+3y+1)dx + (4x+6y+1)dy}{2x+3y-1} = 0$.',
  },
  {
    id: 'reducible-homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, s. 15',
    problem: 'Denklemi çözün (kesişen doğrular durumu):',
    problemMath: '(x - 2y + 1)\\,dx + (4x - 3y - 6)\\,dy = 0',
    steps: [
      {
        title: '$(h, k)$ kesişim noktasının bulunması',
        math: '\\begin{cases} h - 2k + 1 = 0 \\\\ 4h - 3k - 6 = 0 \\end{cases} \\implies h = 3, \\quad k = 2',
        explanation: '$x = X + 3$, $y = Y + 2$ ($dx = dX$, $dy = dY$) ötelemesi sabit terimleri yok eder: $(X - 2Y)dX + (4X - 3Y)dY = 0$.',
      },
      {
        title: '$Y = vX$ homojen dönüşümü',
        math: '(1 - 2v)\\,dX + (4 - 3v)(v\\,dX + X\\,dv) = 0 \\implies (1 + 2v - 3v^2)\\,dX + X(4 - 3v)\\,dv = 0',
        explanation: 'Denklemi $\\frac{3v - 4}{3v^2 - 2v - 1}\\,dv = \\frac{dX}{X}$ biçimine getiririz.',
      },
      {
        title: 'Basit kesirlere ayırma',
        math: '3v^2 - 2v - 1 = (3v + 1)(v - 1) \\implies \\frac{3v - 4}{(3v+1)(v-1)} = \\frac{15/4}{3v + 1} - \\frac{1/4}{v - 1}',
        explanation: 'Kontrol: $\\frac{15(v-1) - (3v+1)}{4} = \\frac{12v - 16}{4} = 3v - 4$. Doğru!',
      },
      {
        title: 'İntegral alma ve geri dönüşüm',
        math: '\\frac{5}{4}\\ln|3v + 1| - \\frac{1}{4}\\ln|v - 1| = \\ln|X| + C_1 \\implies \\frac{(3Y + X)^5}{Y - X} = C',
        explanation: '$4$ ile çarpar, üs alır ($X$ üssü: $X^{4-5+1} = X^0$ sadeleşir!) ve $X = x - 3$, $Y = y - 2$ yerleştiririz: $3Y + X = x + 3y - 9$, $Y - X = y - x + 1$.',
      },
    ],
    answerMath: '(x + 3y - 9)^5 = C(y - x + 1)',
    note: 'Kök kontrolü: $v=1$ durumunda $Y-X=0 \\Rightarrow y=x-1$ doğrusu da ilk denklemi sağlar.',
  },
  {
    id: 'reducible-homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, s. 16',
    problem: 'Denklemi çözün (kesişen doğrular durumu):',
    problemMath: "y' = \\frac{2x - y + 9}{x - 3y + 2}",
    steps: [
      {
        title: '$(h, k)$ kesişim noktasının bulunması',
        math: '\\begin{cases} 2h - k + 9 = 0 \\\\ h - 3k + 2 = 0 \\end{cases} \\implies h = -5, \\quad k = -1',
        explanation: '$X = x + 5$, $Y = y + 1$ ötelemesini yaparız: $\\frac{dY}{dX} = \\frac{2X - Y}{X - 3Y}$ homojen denklemi elde edilir.',
      },
      {
        title: '$Y = vX$ dönüşümü',
        math: "v + X\\frac{dv}{dX} = \\frac{2 - v}{1 - 3v} \\implies X\\frac{dv}{dX} = \\frac{3v^2 - 2v + 2}{1 - 3v}",
        explanation: 'Değişkenleri ayırırız: $\\frac{3v - 1}{3v^2 - 2v + 2}\\,dv = -\\frac{dX}{X}$.',
      },
      {
        title: 'İntegral alma',
        math: '\\frac{1}{2}\\int \\frac{6v - 2}{3v^2 - 2v + 2}\\,dv = -\\ln|X| + C_1 \\implies \\frac{1}{2}\\ln(3v^2 - 2v + 2) + \\ln|X| = C_1',
        explanation: 'Paydaki $6v - 2$, paydadaki $3v^2 - 2v + 2$ ifadesinin tam türevidir! $2$ ile çarpıp üs alırız.',
      },
      {
        title: '$v = Y/X$ geri dönüşümü',
        math: '3Y^2 - 2XY + 2X^2 = C \\implies 3(y+1)^2 - 2(x+5)(y+1) + 2(x+5)^2 = C',
        explanation: '$X^2$ çarpanını parantez içine alırız.',
      },
    ],
    answerMath: '3(y + 1)^2 - 2(x + 5)(y + 1) + 2(x + 5)^2 = C',
  },
  {
    id: 'reducible-homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, s. 17 (Exercise 1)',
    problem: 'Alıştırmayı çözün:',
    problemMath: '(x - y + 3)\\,dx + (2x + 4y - 1)\\,dy = 0',
    steps: [
      {
        title: 'Koordinat başlangıcının ötelenmesi',
        math: '\\begin{cases} h - k + 3 = 0 \\\\ 2h + 4k - 1 = 0 \\end{cases} \\implies h = -\\frac{11}{6}, \\quad k = \\frac{7}{6}',
        explanation: '$X = x + \\frac{11}{6}$, $Y = y - \\frac{7}{6}$ tanımlarız. $(X - Y)dX + (2X + 4Y)dY = 0$ elde edilir.',
      },
      {
        title: '$Y = vX$ dönüşümü ve değişkenlerin ayrılması',
        math: '(1 - v + 2v + 4v^2)\\,dX + X(2 + 4v)\\,dv = 0 \\implies \\frac{4v + 2}{4v^2 + v + 1}\\,dv = -\\frac{dX}{X}',
        explanation: 'Payda $8v + 1$ türevini oluştururuz: $4v + 2 = \\frac{1}{2}(8v + 1) + \\frac{3}{2}$.',
      },
      {
        title: 'İntegral alma',
        math: '\\frac{1}{2}\\ln(4v^2 + v + 1) + \\frac{3}{2}\\int \\frac{dv}{(2v + \\frac{1}{4})^2 + \\frac{15}{16}} = -\\ln|X| + C',
        explanation: 'İkinci integral $\\frac{3}{2}\\cdot\\frac{1}{2}\\cdot\\frac{4}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}} = \\frac{3}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}}$ sonucunu verir.',
      },
    ],
    answerMath:
      '\\ln(4Y^2 + XY + X^2) + \\frac{6}{\\sqrt{15}}\\arctan\\!\\left(\\frac{8Y + X}{\\sqrt{15}\\,X}\\right) = C_1, \\quad X = x+\\frac{11}{6},\\; Y = y-\\frac{7}{6}',
  },
  {
    id: 'reducible-homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, s. 17 (Exercise 2)',
    problem: 'Alıştırmayı çözün:',
    problemMath: "y' = \\frac{x - y + 1}{x + y + 3}",
    steps: [
      {
        title: 'Koordinat başlangıcının ötelenmesi',
        math: '\\begin{cases} h - k + 1 = 0 \\\\ h + k + 3 = 0 \\end{cases} \\implies h = -2, \\quad k = -1',
        explanation: '$X = x + 2$, $Y = y + 1$ tanımlarız. $(X - Y)dX - (X + Y)dY = 0$ elde edilir.',
      },
      {
        title: 'Denklem hemen tam diferansiyel olur!',
        math: 'M_Y = -1 = N_X \\implies X\\,dX - (Y\\,dX + X\\,dY) - Y\\,dY = 0',
        explanation: 'Ötelemeden sonra $Y = vX$ yapmaya bile gerek kalmaz: $d\\left(\\frac{X^2}{2} - XY - \\frac{Y^2}{2}\\right) = 0$ olduğu görülür!',
      },
      {
        title: 'Geri dönüşüm',
        math: 'X^2 - 2XY - Y^2 = C \\implies (x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
        explanation: '$2$ ile çarpıp başlangıçtaki $x, y$ değişkenlerine döndük.',
      },
    ],
    answerMath: '(x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
  },
];
