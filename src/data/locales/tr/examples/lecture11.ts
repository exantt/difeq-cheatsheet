import type { WorkedExample } from '../../../../types/course';

export const operatorFactorizationExamples: WorkedExample[] = [
  {
    id: 'operator-factorization-ex-1',
    source: 'diff eq 26 27 11 .pdf, s. 2',
    problem: 'Operatörlerin çarpanlara ayırma yöntemiyle çözün:',
    problemMath: "y'' - y = 2e^x",
    steps: [
      {
        title: 'Çarpanlara ayırma ve değişken değiştirme',
        math: '(D^2 - 1)y = 2e^x \\implies (D - 1)(D + 1)y = 2e^x, \\qquad u = (D + 1)y',
        explanation: '1. mertebeden iki diferansiyel denklemden oluşan bir zincir elde ediyoruz: önce $(D - 1)u = 2e^x$ denklemini çözüyoruz.',
      },
      {
        title: "Birinci denklemin çözümü ($u' - u = 2e^x$)",
        math: "\\lambda = e^{-x} \\implies (e^{-x} u)' = 2 \\implies e^{-x} u = 2x + C_1 \\implies u = (2x + C_1)e^x",
        explanation: 'İlk keyfi sabit $C_1$ ile $u(x)$ fonksiyonunu bulduk.',
      },
      {
        title: "İkinci denklem ($y' + y = u$)",
        math: "y' + y = (2x + C_1)e^x, \\quad \\lambda = e^x \\implies (e^x y)' = (2x + C_1)e^{2x}",
        explanation: 'İntegral çarpanı $e^x$ olur.',
      },
      {
        title: 'Kısmi integrasyon ve $y$ fonksiyonunun çekilmesi',
        math: 'e^x y = (2x + C_1)\\frac{e^{2x}}{2} - \\frac{e^{2x}}{2} + C_2 \\implies y = \\left(\\frac{C_1 - 1}{2}\\right)e^x + C_2 e^{-x} + xe^x',
        explanation: 'Her iki tarafı $e^{-x}$ ile çarpıp $c_1 = \\frac{C_1 - 1}{2}$ olarak yeniden adlandırıyoruz.',
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} + x e^x',
  },
  {
    id: 'operator-factorization-ex-2',
    source: 'diff eq 26 27 11 .pdf, s. 3',
    problem: 'Operatörlerin çarpanlara ayırma yöntemiyle genel çözümü bulun:',
    problemMath: "y'' + y' - 6y = 1 - 6x",
    steps: [
      {
        title: 'Çarpanlara ayırma ve $u = (D + 3)y$ dönüşümü',
        math: '(D^2 + D - 6)y = (D - 2)(D + 3)y = 1 - 6x \\implies (D - 2)u = 1 - 6x',
        explanation: 'Sabit katsayılar, operatörü ikinci dereceden bir üç terimli gibi çarpanlarına ayırmamıza olanak tanır.',
      },
      {
        title: "Birinci denklem ($u' - 2u = 1 - 6x$)",
        math: "\\lambda = e^{-2x} \\implies (e^{-2x} u)' = (1 - 6x)e^{-2x} \\implies u = 3x + 1 + C_1 e^{2x}",
        explanation: "Kontrol: $u' - 2u = 3 - 2(3x + 1) = 1 - 6x$.",
      },
      {
        title: "İkinci denklem ($y' + 3y = 3x + 1 + C_1 e^{2x}$)",
        math: "\\lambda = e^{3x} \\implies (e^{3x} y)' = (3x + 1)e^{3x} + C_1 e^{5x}",
        explanation: "İntegral alıyoruz: $e^{3x} y = x e^{3x} + \\frac{C_1}{5} e^{5x} + c_2$ (kontrol: $(xe^{3x})' = (3x+1)e^{3x}$!).",
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{-3x} + x',
    note: '$c_1 = C_1/5$ olarak adlandırdık. Kontrol: $0 + 1 - 6x = 1 - 6x$.',
  },
  {
    id: 'operator-factorization-ex-3',
    source: 'diff eq 26 27 11 .pdf, s. 4',
    problem: 'Değişken katsayılı denklemi çarpanlara ayırma yöntemiyle çözün:',
    problemMath: "xy'' + (x - 1)y' - y = x^2",
    steps: [
      {
        title: 'Operatörün çarpanlara ayrılması (kontrol zorunludur!)',
        math: "(xD - 1)(D + 1)y = (xD - 1)(y' + y) = x(y'' + y') - (y' + y) = xy'' + (x - 1)y' - y",
        explanation: 'Operatör tam olarak çarpanlarına ayrıldı! $u = (D + 1)y$ tanımlıyoruz.',
      },
      {
        title: "Birinci denklem ($xu' - u = x^2$)",
        math: "u' - \\frac{1}{x}u = x \\implies \\left(\\frac{u}{x}\\right)' = 1 \\implies u = x^2 + C_1 x",
        explanation: '$x$ ile bölüyoruz ($x \\neq 0$), integral çarpanı $\\lambda = \\frac{1}{x}$.',
      },
      {
        title: "İkinci denklem ($y' + y = x^2 + C_1 x$)",
        math: "\\lambda = e^x \\implies (e^x y)' = (x^2 + C_1 x)e^x",
        explanation: 'Kısmi integrasyon uyguluyoruz: $e^x y = (x^2 - 2x + 2)e^x + C_1(x - 1)e^x + c_1$.',
      },
    ],
    answerMath: 'y = c_1 e^{-x} + C_1(x - 1) + x^2 - 2x + 2',
  },
  {
    id: 'operator-factorization-ex-4',
    source: 'diff eq 26 27 11 .pdf, s. 5',
    problem: 'Değişken katsayılı homojen denklemi çözün:',
    problemMath: "(x + 1)y'' + (x - 1)y' - 2y = 0",
    steps: [
      {
        title: 'Operatörün çarpanlara ayrılması',
        math: "\\bigl[(x + 1)D - 2\\bigr](D + 1)y = (x+1)(y'' + y') - 2(y' + y) = (x+1)y'' + (x-1)y' - 2y",
        explanation: 'Parantezleri açarak yapılan kontrol kusursuz tuttu! $u = (D + 1)y$ tanımlıyoruz.',
      },
      {
        title: "Birinci denklem: $(x+1)u' - 2u = 0$",
        math: '\\frac{du}{u} = \\frac{2\\,dx}{x + 1} \\implies \\ln|u| = 2\\ln|x + 1| + C \\implies u = C_1(x + 1)^2',
        explanation: 'Değişkenleri ayırıp $u(x)$ buluyoruz.',
      },
      {
        title: "İkinci denklem: $y' + y = C_1(x^2 + 2x + 1)$",
        math: "\\lambda = e^x \\implies (e^x y)' = C_1(x^2 + 2x + 1)e^x \\implies e^x y = C_1(x^2 + 1)e^x + c_2",
        explanation: "Kontrol: $\\bigl[(x^2 + 1)e^x\\bigr]' = (x^2 + 2x + 1)e^x$. $e^x$ ile bölüyoruz.",
      },
    ],
    answerMath: 'y = c_1(x^2 + 1) + c_2 e^{-x}',
  },
  {
    id: 'operator-factorization-ex-5',
    source: 'diff eq 26 27 11 .pdf, s. 6',
    problem: 'Değişken katsayılı homojen denklemi çözün:',
    problemMath: "xy'' - (1 + 3x)y' + 3y = 0",
    steps: [
      {
        title: 'Operatörün çarpanlara ayrılması',
        math: "(xD - 1)(D - 3)y = x(y'' - 3y') - (y' - 3y) = xy'' - (1 + 3x)y' + 3y",
        explanation: '$u = (D - 3)y$ tanımlıyoruz.',
      },
      {
        title: "Birinci denklem: $xu' - u = 0$",
        math: '\\frac{du}{u} = \\frac{dx}{x} \\implies u = C_1 x',
        explanation: '$u(x)$ fonksiyonunu bulduk.',
      },
      {
        title: "İkinci denklem: $y' - 3y = C_1 x$",
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = C_1 x e^{-3x} \\implies e^{-3x} y = -\\frac{C_1}{9}(3x + 1)e^{-3x} + C_2",
        explanation: 'Tüm terimleri ($C_2$ sabiti dahil!) $e^{3x}$ ile çarpıp $c_1 = -C_1/9$ olarak adlandırıyoruz.',
      },
    ],
    answerMath: 'y = c_1(3x + 1) + C_2 e^{3x}',
  },
  {
    id: 'operator-factorization-ex-6',
    source: 'diff eq 26 27 11 .pdf, s. 7',
    problem: 'Operatörlerin çarpanlara ayırma yöntemiyle çözün:',
    problemMath: "y'' - y = 2\\cos x",
    steps: [
      {
        title: 'Çarpanlara ayırma ve $u = (D + 1)y$ dönüşümü',
        math: "(D - 1)(D + 1)y = 2\\cos x \\implies u' - u = 2\\cos x",
        explanation: "İntegral çarpanı $\\lambda = e^{-x}$: $(e^{-x}u)' = 2e^{-x}\\cos x$.",
      },
      {
        title: '$u(x)$ fonksiyonunun bulunması',
        math: 'u = \\sin x - \\cos x + C_1 e^x',
        explanation: "Kontrol: $u' - u = (\\cos x + \\sin x) - (\\sin x - \\cos x) = 2\\cos x$!",
      },
      {
        title: "İkinci denklem: $y' + y = \\sin x - \\cos x + C_1 e^x$",
        math: "\\lambda = e^x \\implies (e^x y)' = e^x(\\sin x - \\cos x) + C_1 e^{2x} \\implies e^x y = -e^x\\cos x + \\frac{C_1}{2}e^{2x} + C_2",
        explanation: "Kontrol: $(-e^x\\cos x)' = e^x(\\sin x - \\cos x)$! Her şeyi $e^{-x}$ ile çarpıyoruz.",
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} - \\cos x',
  },
];

export const reductionOfOrderExamples: WorkedExample[] = [
  {
    id: 'reduction-of-order-ex-1',
    source: 'diff eq 26 27 11 .pdf, s. 8',
    problem:
      '$y_1 = x$ fonksiyonunun aşağıdaki denklemin bir çözümü olduğunu bilerek mertebe indirgeme yöntemiyle genel çözümü bulun:',
    problemMath: "x^2 y'' - 4xy' + 4y = 0, \\qquad y_1 = x",
    steps: [
      {
        title: '$y = xv$ dönüşümü ve türevler',
        math: "y = xv, \\qquad y' = xv' + v, \\qquad y'' = xv'' + 2v'",
        explanation: '$xv$ çarpımının iki kez türevini alıyoruz.',
      },
      {
        title: 'Denklemde yerine yazma',
        math: "x^2(xv'' + 2v') - 4x(xv' + v) + 4xv = 0 \\implies x^3 v'' - 2x^2 v' = 0",
        explanation:
          "$v$ içeren terimler ($-4xv + 4xv$) sadeleşti — kontrol başarılı! $x^2$ ile bölüyoruz ($x \\neq 0$): $xv'' - 2v' = 0$.",
      },
      {
        title: "$w = v'$ dönüşümü ve 1. mertebeden denklemin çözümü",
        math: 'x\\frac{dw}{dx} = 2w \\implies \\frac{dw}{w} = \\frac{2}{x}\\,dx \\implies \\ln|w| = 2\\ln|x| + C \\implies w = C_1 x^2',
        explanation: 'Değişkenleri ayırıp $w$ buluyoruz.',
      },
      {
        title: "$v' = w$ integrasyonu ve $y$ değişkenine dönüş",
        math: 'v = \\int C_1 x^2\\,dx + C_2 = c_1 x^3 + c_2 \\implies y = xv = c_1 x^4 + c_2 x',
        explanation: '$c_1 = C_1/3$, $c_2 = C_2$ olarak adlandırıp $v$ ifadesini $x$ ile çarptık.',
      },
    ],
    answerMath: 'y = c_1 x^4 + c_2 x',
  },
  {
    id: 'reduction-of-order-ex-2',
    source: 'diff eq 26 27 11 .pdf, s. 9',
    problem:
      '$y_1 = e^x$ fonksiyonunun denklemin homojen kısmının bir çözümü olduğunu bilerek genel çözümü bulun:',
    problemMath: "xy'' + 2(1 - x)y' + (x - 2)y = 2e^x, \\qquad y_1 = e^x",
    steps: [
      {
        title: '$y = e^x v$ dönüşümü ve $v$ terimlerinin sadeleşmesi',
        math: "x(v'' + 2v' + v) + 2(1 - x)(v' + v) + (x - 2)v = 2",
        explanation: "$e^x$ ile sadeleştirdik. $v$ katsayısı: $x + 2 - 2x + x - 2 = 0$! $v'$ katsayısı: $2x + 2 - 2x = 2$. Geriye $xv'' + 2v' = 2$ kalır.",
      },
      {
        title: "$w = v'$ için lineer diferansiyel denklem",
        math: "w' + \\frac{2}{x}w = \\frac{2}{x} \\implies (x^2 w)' = 2x \\implies x^2 w = x^2 + C_1 \\implies w = 1 + \\frac{C_1}{x^2}",
        explanation: 'İntegral çarpanı $\\lambda(x) = x^2$.',
      },
      {
        title: "$v' = w$ integrasyonu ve $y = e^x v$ değişkenine dönüş",
        math: 'v = x - \\frac{C_1}{x} + C_2 \\implies y = x e^x + c_1 \\frac{e^x}{x} + C_2 e^x',
        explanation: '$c_1 = -C_1$ olarak adlandırdık.',
      },
    ],
    answerMath: 'y = c_1 \\frac{e^x}{x} + C_2 e^x + x e^x',
  },
  {
    id: 'reduction-of-order-ex-3',
    source: 'diff eq 26 27 11 .pdf, s. 10',
    problem: '$y_1 = e^x$ fonksiyonunun denklemin bir çözümü olduğunu bilerek genel çözümü bulun:',
    problemMath: "xy'' - (x + 2)y' + 2y = 0, \\qquad y_1 = e^x",
    steps: [
      {
        title: '$y = e^x v$ dönüşümü ve $e^x$ ile sadeleştirme',
        math: "x(v'' + 2v' + v) - (x + 2)(v' + v) + 2v = 0 \\implies xv'' + (x - 2)v' = 0",
        explanation: '$v$ içeren terimler sıfır oldu: $x - x - 2 + 2 = 0$.',
      },
      {
        title: "$w = v'$ dönüşümü ve değişkenlerin ayrılması",
        math: '\\frac{dw}{w} = \\left(\\frac{2}{x} - 1\\right)dx \\implies \\ln|w| = 2\\ln|x| - x + C \\implies w = C_1 x^2 e^{-x}',
        explanation: '$w(x)$ için integral alıyoruz.',
      },
      {
        title: 'Kısmi integrasyon ve $y$ değişkenine dönüş',
        math: 'v = \\int C_1 x^2 e^{-x}\\,dx + C_2 = -C_1(x^2 + 2x + 2)e^{-x} + C_2',
        explanation: '$v$ ifadesini $e^x$ ile çarpıyoruz: ilk terimdeki üstel fonksiyon sadeleşir! $c_1 = -C_1$ olarak adlandırıyoruz.',
      },
    ],
    answerMath: 'y = c_1(x^2 + 2x + 2) + C_2 e^x',
  },
  {
    id: 'reduction-of-order-ex-4',
    source: 'diff eq 26 27 11 .pdf, s. 11',
    problem: '$y_1 = x$ fonksiyonunun homojen kısmın bir çözümü olduğunu bilerek genel çözümü bulun ($x > 0$):',
    problemMath: "x^2 y'' - xy' + y = x, \\qquad y_1 = x",
    steps: [
      {
        title: '$y = xv$ dönüşümü',
        math: "x^2(xv'' + 2v') - x(xv' + v) + xv = x \\implies x^3 v'' + x^2 v' = x",
        explanation: "$v$ içeren terimler sadeleşti. $x^2$ ile bölüyoruz: $xw' + w = \\frac{1}{x}$.",
      },
      {
        title: "$w = v'$ için integral alma",
        math: "(xw)' = \\frac{1}{x} \\implies xw = \\ln x + C_1 \\implies w = \\frac{\\ln x + C_1}{x}",
        explanation: "Sol taraf doğrudan $(xw)'$ türevidir!",
      },
      {
        title: "$v' = w$ integrasyonu ve $y$ değişkenine dönüş",
        math: 'v = \\frac{1}{2}(\\ln x)^2 + C_1 \\ln x + C_2 \\implies y = C_1 x\\ln x + C_2 x + \\frac{1}{2}x(\\ln x)^2',
        explanation: '$t = \\ln x \\Rightarrow dt = dx/x$ dönüşümünü yaptık.',
      },
    ],
    answerMath: 'y = C_2 x + C_1 x\\ln x + \\frac{1}{2}x(\\ln x)^2',
  },
  {
    id: 'reduction-of-order-ex-5',
    source: 'diff eq 26 27 11 .pdf, s. 12',
    problem: '$y_1 = x^2$ fonksiyonunun homojen kısmın bir çözümü olduğunu bilerek genel çözümü bulun:',
    problemMath: "x^2 y'' + xy' - 4y = -6x - 4, \\qquad y_1 = x^2",
    steps: [
      {
        title: '$y = x^2 v$ dönüşümü',
        math: "y' = x^2 v' + 2xv, \\quad y'' = x^2 v'' + 4xv' + 2v \\implies x^4 v'' + 5x^3 v' = -6x - 4",
        explanation: "$v$ içeren terimler ($2 + 2 - 4 = 0$) sadeleşti! $x^4$ ile bölüyoruz: $w' + \\frac{5}{x}w = -6x^{-3} - 4x^{-4}$.",
      },
      {
        title: 'İntegral çarpanı $\\lambda(x) = x^5$',
        math: "(x^5 w)' = -6x^2 - 4x \\implies x^5 w = -2x^3 - 2x^2 + C_1 \\implies w = -2x^{-2} - 2x^{-3} + C_1 x^{-5}",
        explanation: "$w = v'$ bulduk.",
      },
      {
        title: "$v' = w$ integrasyonu ve $x^2$ ile çarpma",
        math: 'v = 2x^{-1} + x^{-2} - \\frac{C_1}{4}x^{-4} + C_2 \\implies y = x^2 v = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
        explanation: '$c_1 = -C_1/4$ olarak adlandırdık. Özel çözüm kontrolü: $x(2) - 4(2x + 1) = -6x - 4$!',
      },
    ],
    answerMath: 'y = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
  },
];
