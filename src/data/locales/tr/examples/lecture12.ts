import type { WorkedExample } from '../../../../types/course';

export const variationOfParametersExamples: WorkedExample[] = [
  {
    id: 'variation-of-parameters-ex-1',
    source: 'diff eq 26 27 12 .pdf, s. 2',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' + y = \\frac{1}{\\cos x}",
    steps: [
      {
        title: 'TÇK ve tamamlayıcı fonksiyon',
        math: 'r^2 + 1 = 0 \\implies r = \\pm i \\implies y_1 = \\cos x,\\; y_2 = \\sin x, \\quad y_c = c_1\\cos x + c_2\\sin x',
        explanation: 'Burada $a_0(x) = 1$, $F(x) = \\sec x = \\frac{1}{\\cos x}$.',
      },
      {
        title: 'Wronskiyen',
        math: 'W[\\cos x, \\sin x] = \\begin{vmatrix} \\cos x & \\sin x \\\\ -\\sin x & \\cos x \\end{vmatrix} = \\cos^2 x + \\sin^2 x = 1',
        explanation: 'Çok elverişli — $a_0 W$ paydası $1$ çıkıyor.',
      },
      {
        title: "$v_1'$ ve $v_1$ hesaplanması",
        math: "v_1' = -\\frac{\\sec x \\cdot \\sin x}{1} = -\\tan x \\implies v_1 = \\int (-\\tan x)\\,dx = \\ln|\\cos x|",
        explanation: 'Hatırlatma: $\\int \\tan x\\,dx = -\\ln|\\cos x|$.',
      },
      {
        title: "$v_2'$ ve $v_2$ hesaplanması",
        math: "v_2' = \\frac{\\sec x \\cdot \\cos x}{1} = 1 \\implies v_2 = \\int 1\\,dx = x",
        explanation: '$v_1, v_2$ aranırken integral sabitlerini almıyoruz — bunlar zaten $y_c$ içinde mevcut.',
      },
      {
        title: '$y = y_c + y_p$ genel çözümü',
        math: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
        explanation: '$v_1, v_2$ ifadelerini $y_p = v_1 y_1 + v_2 y_2$ içinde yerine yazıyoruz.',
      },
    ],
    answerMath: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
  },
  {
    id: 'variation-of-parameters-ex-2',
    source: 'diff eq 26 27 12 .pdf, s. 3',
    problem: 'Parametrelerin değişimi yöntemiyle genel çözümü bulun:',
    problemMath: "y'' - 2y' + y = \\frac{e^x}{x}",
    steps: [
      {
        title: 'TÇK ve Wronskiyen',
        math: '(r - 1)^2 = 0 \\implies y_1 = e^x,\\; y_2 = x e^x, \\quad W = \\begin{vmatrix} e^x & xe^x \\\\ e^x & (x+1)e^x \\end{vmatrix} = e^{2x}',
        explanation: 'Burada $a_0 = 1$, $F(x) = e^x / x$.',
      },
      {
        title: "$v_1'$ ve $v_2'$ hesaplanması",
        math: "v_1' = -\\frac{(e^x/x)(xe^x)}{e^{2x}} = -1 \\implies v_1 = -x; \\qquad v_2' = \\frac{(e^x/x)e^x}{e^{2x}} = \\frac{1}{x} \\implies v_2 = \\ln|x|",
        explanation: 'Üstel fonksiyonlar tamamen sadeleşiyor!',
      },
      {
        title: '$y_p$ ve genel çözümün oluşturulması',
        math: 'y_p = -x e^x + x e^x \\ln|x| \\implies y = c_1 e^x + \\tilde{c}_2 x e^x + x e^x \\ln|x|',
        explanation: '$-xe^x$ terimi, $c_2 x e^x$ keyfi sabiti içine dahil edilir.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^x + x e^x \\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-3',
    source: 'diff eq 26 27 12 .pdf, s. 4',
    problem:
      'Homojen denklemin TÇK\'sinin $y_1 = x,\\; y_2 = x^2$ olduğunu bilerek denklemin genel çözümünü bulun ($x > 0$):',
    problemMath: "x^2 y'' - 2xy' + 2y = x^{9/2}, \\qquad y_1 = x, \\quad y_2 = x^2",
    steps: [
      {
        title: '$a_0(x) = x^2$ ve Wronskiyen hesabını unutmayın!',
        math: 'W[x, x^2] = \\begin{vmatrix} x & x^2 \\\\ 1 & 2x \\end{vmatrix} = x^2, \\qquad a_0(x) W = x^2 \\cdot x^2 = x^4',
        explanation: 'Klasik tuzak — $a_0(x) = x^2$ çarpanına bölmeyi unutmaktır!',
      },
      {
        title: '$v_1$ ve $v_2$ hesaplanması',
        math: "v_1' = -\\frac{x^{9/2}\\cdot x^2}{x^4} = -x^{5/2} \\implies v_1 = -\\frac{2}{7}x^{7/2}; \\qquad v_2' = \\frac{x^{9/2}\\cdot x}{x^4} = x^{3/2} \\implies v_2 = \\frac{2}{5}x^{5/2}",
        explanation: 'Kuvvet fonksiyonlarının integralini alıyoruz.',
      },
      {
        title: '$y_p$ oluşturulması',
        math: 'y_p = \\left(-\\frac{2}{7} + \\frac{2}{5}\\right)x^{9/2} = \\frac{4}{35}x^{9/2}',
        explanation: 'Kontrol: $\\left(\\frac{63}{4} - 9 + 2\\right)\\frac{4}{35} = \\frac{35}{4}\\cdot\\frac{4}{35} = 1$.',
      },
    ],
    answerMath: 'y = c_1 x + c_2 x^2 + \\frac{4}{35}x^{9/2}',
  },
  {
    id: 'variation-of-parameters-ex-4',
    source: 'diff eq 26 27 12 .pdf, s. 5',
    problem: 'Parametrelerin değişimi yöntemiyle genel çözümü bulun:',
    problemMath: "y'' + 4y' + 4y = e^{-2x} x^{-2}",
    steps: [
      {
        title: 'TÇK ve Wronskiyen',
        math: '(r + 2)^2 = 0 \\implies y_1 = e^{-2x},\\; y_2 = xe^{-2x}, \\quad W = e^{-4x}',
        explanation: 'Burada $a_0 = 1$, $F(x) = e^{-2x} x^{-2}$.',
      },
      {
        title: '$v_1$ ve $v_2$ hesaplanması',
        math: "v_1' = -\\frac{e^{-2x} x^{-2} \\cdot x e^{-2x}}{e^{-4x}} = -\\frac{1}{x} \\implies v_1 = -\\ln|x|; \\qquad v_2' = \\frac{1}{x^2} \\implies v_2 = -\\frac{1}{x}",
        explanation: '$y_p = v_1 y_1 + v_2 y_2$ ifadesinde yerine yazıyoruz.',
      },
      {
        title: 'Cevabın sadeleştirilmesi',
        math: 'y_p = -e^{-2x}\\ln|x| - e^{-2x} \\implies y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
        explanation: '$-e^{-2x}$ terimi, $c_1 e^{-2x}$ içine dahil edilir.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-5',
    source: 'diff eq 26 27 12 .pdf, s. 6',
    problem: 'Parametrelerin değişimi yöntemiyle genel çözümü bulun:',
    problemMath: "y'' - 5y' + 6y = x^2 e^{3x}",
    steps: [
      {
        title: 'TÇK ve Wronskiyen',
        math: '(r - 2)(r - 3) = 0 \\implies y_1 = e^{2x},\\; y_2 = e^{3x}, \\quad W = e^{5x}',
        explanation: 'Burada $a_0 = 1$, $F(x) = x^2 e^{3x}$.',
      },
      {
        title: '$v_1$ ve $v_2$ hesaplanması',
        math: "v_1' = -\\frac{x^2 e^{3x} \\cdot e^{3x}}{e^{5x}} = -x^2 e^x \\implies v_1 = -(x^2 - 2x + 2)e^x; \\qquad v_2' = \\frac{x^2 e^{3x} \\cdot e^{2x}}{e^{5x}} = x^2 \\implies v_2 = \\frac{1}{3}x^3",
        explanation: '$v_1$ için iki kez kısmi integrasyon uygulandı.',
      },
      {
        title: '$y_p$ ve genel çözümün oluşturulması',
        math: 'y_p = \\left(\\frac{1}{3}x^3 - x^2 + 2x - 2\\right)e^{3x}',
        explanation: '$-2e^{3x}$ terimi, $c_2 e^{3x}$ içine dahil edilir.',
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{3x} + \\left(\\frac{1}{3}x^3 - x^2 + 2x\\right)e^{3x}',
  },
];

export const cauchyEulerExamples: WorkedExample[] = [
  {
    id: 'cauchy-euler-ex-1',
    source: 'diff eq 26 27 12 .pdf, s. 10',
    problem: '$x > 0$ için Cauchy–Euler denklemini çözün:',
    problemMath: "x^2 y'' + xy' - y = x^3",
    steps: [
      {
        title: '$x = e^t$ dönüşümü',
        math: '\\bigl[D_t(D_t - 1) + D_t - 1\\bigr]y = e^{3t} \\implies (D_t^2 - 1)y = e^{3t}',
        explanation: '$D_t^2 - D_t + D_t - 1 = D_t^2 - 1$ açılımını yapıyoruz: $\\frac{d^2y}{dt^2} - y = e^{3t}$ elde ettik.',
      },
      {
        title: 'Homojen kısım $y_h(t)$',
        math: 'r^2 - 1 = 0 \\implies r = \\pm 1 \\implies y_h(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'Karakteristik denklemin kökleri farklı ve reeldir.',
      },
      {
        title: 'Özel çözüm $y_p(t)$',
        math: 'y_p(t) = A e^{3t} \\implies (9 - 1)A e^{3t} = e^{3t} \\implies A = \\frac{1}{8} \\implies y_p(t) = \\frac{1}{8}e^{3t}',
        explanation: '$s = 3$ sayısı kök değildir ($r = \\pm 1$), rezonans yoktur.',
      },
      {
        title: 'Ters dönüşüm $e^t = x$',
        math: 'y(t) = c_1 e^t + c_2 e^{-t} + \\frac{1}{8}e^{3t} \\implies y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
        explanation: '$e^t$ yerine $x$, $e^{-t}$ yerine $x^{-1}$ ve $e^{3t}$ yerine $x^3$ yazıyoruz.',
      },
    ],
    answerMath: 'y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
  },
  {
    id: 'cauchy-euler-ex-2',
    source: 'diff eq 26 27 12 .pdf, s. 8 (Example 1)',
    problem: 'Homojen Cauchy–Euler denklemini çözün ($x > 0$):',
    problemMath: "x^2 y'' + xy' - 4y = 0",
    steps: [
      {
        title: '$x = e^t$ dönüşümü',
        math: '\\bigl[D_t(D_t - 1) + D_t - 4\\bigr]y = 0 \\implies (D_t^2 - 4)y = 0',
        explanation: '$r^2 - 4 = 0 \\implies r = \\pm 2$ karakteristik denklemini elde ediyoruz.',
      },
      {
        title: 'Ters dönüşüm $e^t = x$',
        math: 'y(t) = c_1 e^{2t} + c_2 e^{-2t} \\implies y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
        explanation: '$e^{2t} = x^2$ ve $e^{-2t} = x^{-2}$ yerine yazıyoruz.',
      },
    ],
    answerMath: 'y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
  },
  {
    id: 'cauchy-euler-ex-3',
    source: 'diff eq 26 27 12 .pdf, s. 8 (Example 2)',
    problem: 'Homojen Cauchy–Euler denklemini çözün ($x > 0$):',
    problemMath: "x^2 y'' + xy' + y = 0",
    steps: [
      {
        title: '$x = e^t$ dönüşümü',
        math: '\\bigl[D_t(D_t - 1) + D_t + 1\\bigr]y = 0 \\implies (D_t^2 + 1)y = 0',
        explanation: '$r = \\pm i$ karmaşık kökleri $y(t) = c_1\\cos t + c_2\\sin t$ çözümünü verir.',
      },
      {
        title: 'Ters dönüşüm $t = \\ln x$',
        math: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
        explanation: 'Trigonometrik fonksiyonların içine $t = \\ln x$ yazmayı unutmuyoruz!',
      },
    ],
    answerMath: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
  },
  {
    id: 'cauchy-euler-ex-4',
    source: 'diff eq 26 27 12 .pdf, s. 9',
    problem: 'Homojen olmayan Cauchy–Euler denklemini çözün ($x > 0$):',
    problemMath: "x^2 y'' + xy' = x + x^2",
    steps: [
      {
        title: '$x = e^t$ dönüşümü',
        math: '\\bigl[D_t(D_t - 1) + D_t\\bigr]y = e^t + e^{2t} \\implies \\frac{d^2 y}{dt^2} = e^t + e^{2t}',
        explanation: '$D_t$ içeren terimler sadeleşti — geriye $t$ değişkenine göre basit doğrudan integrasyon kaldı!',
      },
      {
        title: '$t$ değişkenine göre iki kez integral alma',
        math: "\\frac{dy}{dt} = e^t + \\frac{1}{2}e^{2t} + c_2 \\implies y(t) = e^t + \\frac{1}{4}e^{2t} + c_2 t + c_1",
        explanation: '$x = e^t$ ve $t = \\ln x$ değişkenlerine geri dönüyoruz.',
      },
    ],
    answerMath: 'y(x) = c_1 + c_2 \\ln x + x + \\frac{1}{4}x^2',
    note: 'Kontrol: $x^2(\\frac{1}{2}) + x(1 + \\frac{1}{2}x) = x + x^2$.',
  },
];
