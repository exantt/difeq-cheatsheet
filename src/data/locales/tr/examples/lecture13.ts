import type { WorkedExample } from '../../../../types/course';

export const systemsNormalMatrixExamples: WorkedExample[] = [
  {
    id: 'systems-normal-ex-1',
    source: 'diff eq 26 27 13sol .pdf, s. 2 (Example 2)',
    problem:
      '4. mertebeden lineer diferansiyel denklemi (başlangıç koşullarıyla birlikte) birinci mertebeden lineer diferansiyel denklemler sistemi olarak yazın:',
    problemMath: "y^{(4)} + 3y'' - \\sin(t)y' + 8y = t^2, \\quad y(0)=1,\\; y'(0)=2,\\; y''(0)=3,\\; y'''(0)=4",
    steps: [
      {
        title: 'Durum değişkenlerinin tanımlanması',
        math: "u = y, \\quad v = y', \\quad w = y'', \\quad \\theta = y'''",
        explanation: 'Mertebe $4$ olduğundan tam olarak $4$ değişken (3. türev dahil) tanımlıyoruz.',
      },
      {
        title: 'Değişkenler arası ilişkiler',
        math: "u' = v, \\quad v' = w, \\quad w' = \\theta, \\quad \\theta' = y^{(4)}",
        explanation: 'Her bir değişken bir öncekinin türevidir.',
      },
      {
        title: 'En yüksek mertebeli türevin çekilmesi',
        math: "\\theta' = t^2 - 3w + \\sin(t)v - 8u",
        explanation: 'Orijinal denklemde $u, v, w$ yerine yazıp $y^{(4)}$ dışındaki tüm terimleri sağ tarafa taşıyoruz.',
      },
    ],
    answerMath:
      "\\begin{cases} u'=v,\\; v'=w,\\; w'=\\theta \\\\ \\theta' = t^2 - 3w + \\sin(t)v - 8u \\end{cases}, \\quad u(0)=1,\\; v(0)=2,\\; w(0)=3,\\; \\theta(0)=4",
  },
  {
    id: 'systems-normal-ex-2',
    source: 'diff eq 26 27 13sol .pdf, s. 2 (Example 1)',
    problem: '2. mertebeden lineer diferansiyel denklemi (başlangıç koşullarıyla birlikte) birinci mertebeden sistem olarak yazın:',
    problemMath: "2y'' - 5y' + y = 0, \\qquad y(3) = 6, \\quad y'(3) = -1",
    steps: [
      {
        title: "$u = y$ ve $v = y'$ değişkenlerinin tanımlanması",
        math: "u' = v, \\qquad v' = y'' = \\frac{5y' - y}{2} = -\\frac{1}{2}u + \\frac{5}{2}v",
        explanation: "$2$ ile bölerek denklemden en yüksek mertebeli türev olan $y''$ ifadesini çekiyoruz.",
      },
      {
        title: 'Başlangıç koşullarının aktarılması',
        math: 'u(3) = 6, \\qquad v(3) = -1',
        explanation: 'Başlangıç koşulları aynı $t = 3$ noktasına aktarılır.',
      },
    ],
    answerMath:
      "\\begin{cases} u' = v \\\\ v' = -\\frac{1}{2}u + \\frac{5}{2}v \\end{cases}, \\qquad u(3) = 6, \\quad v(3) = -1",
  },
  {
    id: 'systems-normal-ex-3',
    source: 'diff eq 26 27 13sol .pdf, s. 3 (Example 3)',
    problem: 'Lineer diferansiyel denklemler sistemini matris biçimine dönüştürün:',
    problemMath: "x_1' = 4x_1 + 7x_2, \\qquad x_2' = -2x_1 - 5x_2",
    steps: [
      {
        title: 'Bilinmeyenler vektörü ve katsayılar matrisinin belirlenmesi',
        math: "\\mathbf{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}, \\qquad A = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix}",
        explanation: "Sistem homojendir ($\\mathbf{F}(t) = \\mathbf{0}$), bu nedenle $\\mathbf{x}' = A\\mathbf{x}$ şeklinde yazılır.",
      },
    ],
    answerMath:
      "\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}",
  },
];

export const systemsEliminationExamples: WorkedExample[] = [
  {
    id: 'systems-elimination-ex-1',
    source: 'diff eq 26 27 13sol .pdf, s. 5',
    problem: 'Sistemi operatörle yok etme yöntemiyle çözün:',
    problemMath: '\\begin{cases} \\dfrac{dx}{dt} = y \\\\[6pt] \\dfrac{dy}{dt} = x \\end{cases}',
    steps: [
      {
        title: 'Operatör biçimi',
        math: '\\begin{cases} Dx - y = 0 \\\\ x - Dy = 0 \\end{cases}',
        explanation: 'Tüm bilinmeyenleri sola taşıyıp $D = \\frac{d}{dt}$ operatörünü tanımlıyoruz.',
      },
      {
        title: '$y$ değişkeninin yok edilmesi',
        math: 'D(Dx - y) - (x - Dy) = 0 \\implies (D^2 - 1)x = 0',
        explanation: 'Birinci denkleme $D$ operatörünü uygulayıp ikinci denklemi çıkarıyoruz — $Dy$ terimleri sadeleşiyor.',
      },
      {
        title: '$x(t)$ bulunması',
        math: '\\lambda^2 - 1 = 0 \\implies \\lambda = \\pm 1 \\implies x(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'Operatörün mertebesi $2$ olduğu için çözümde tam olarak iki sabit $c_1, c_2$ vardır.',
      },
      {
        title: '$y(t)$ bulunması',
        math: 'y(t) = \\frac{dx}{dt} = c_1 e^t - c_2 e^{-t}',
        explanation: '$x(t)$ ifadesini sistemin birinci denkleminde yerine yazıyoruz — integral almaya gerek yoktur, fazladan sabit oluşmaz.',
      },
    ],
    answerMath: 'x(t) = c_1 e^t + c_2 e^{-t}, \\qquad y(t) = c_1 e^t - c_2 e^{-t}',
  },
  {
    id: 'systems-elimination-ex-2',
    source: 'diff eq 26 27 13sol .pdf, s. 6',
    problem: 'Sistemi operatörle yok etme yöntemiyle çözün:',
    problemMath: "\\begin{cases} x' = 5x + 2y \\\\ y' = -x + 3y \\end{cases}",
    steps: [
      {
        title: 'Operatör biçimi ve $y$ değişkeninin yok edilmesi',
        math: '\\begin{cases} (D - 5)x - 2y = 0 \\\\ x + (D - 3)y = 0 \\end{cases} \\implies \\bigl[(D-5)(D-3) + 2\\bigr]x = 0',
        explanation: 'Parantezleri açıyoruz: $(D^2 - 8D + 17)x = 0$.',
      },
      {
        title: '$x(t)$ için çözüm',
        math: '\\lambda^2 - 8\\lambda + 17 = 0 \\implies \\lambda = 4 \\pm i \\implies x(t) = e^{4t}(c_1 \\cos t + c_2 \\sin t)',
        explanation: '$a = 4, b = 1$ karmaşık kökleri.',
      },
      {
        title: '1. denklemden cebirsel olarak $y(t)$ bulunması',
        math: "2y = x' - 5x = e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]",
        explanation: '$2$ ile bölüyoruz (fazladan sabit oluşmaz).',
      },
    ],
    answerMath:
      'x(t) = e^{4t}(c_1\\cos t + c_2\\sin t), \\qquad y(t) = \\frac{1}{2}e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]',
  },
  {
    id: 'systems-elimination-ex-3',
    source: 'diff eq 26 27 13sol .pdf, s. 7 (IVP)',
    problem: 'Sistem için başlangıç değer problemini çözün:',
    problemMath: "\\begin{cases} x' = 4x + 6y \\\\ y' = -3x - 5y \\end{cases}, \\qquad x(0) = 1, \\quad y(0) = 0",
    steps: [
      {
        title: '$y$ değişkeninin yok edilmesi',
        math: '\\bigl[(D - 4)(D + 5) + 18\\bigr]x = 0 \\implies (D^2 + D - 2)x = 0 \\implies (D - 1)(D + 2)x = 0',
        explanation: 'Buradan $x(t) = c_1 e^t + c_2 e^{-2t}$.',
      },
      {
        title: '1. denklemden $y(t)$ bulunması',
        math: "6y = x' - 4x = -3c_1 e^t - 6c_2 e^{-2t} \\implies y(t) = -\\frac{c_1}{2}e^t - c_2 e^{-2t}",
        explanation: "$x$ ve $x'$ ifadelerini yerine yazıp $6$ ile böldük.",
      },
      {
        title: '$x(0)=1,\\; y(0)=0$ başlangıç koşullarının uygulanması',
        math: '\\begin{cases} c_1 + c_2 = 1 \\\\ -\\frac{c_1}{2} - c_2 = 0 \\end{cases} \\implies c_1 = 2, \\quad c_2 = -1',
        explanation: 'İki denklemi topladık: $\\frac{c_1}{2} = 1 \\implies c_1 = 2, c_2 = -1$.',
      },
    ],
    answerMath: 'x(t) = 2e^t - e^{-2t}, \\qquad y(t) = -e^t + e^{-2t}',
  },
  {
    id: 'systems-elimination-ex-4',
    source: 'diff eq 26 27 13sol .pdf, s. 8 (IVP)',
    problem: 'Sistem için başlangıç değer problemini çözün:',
    problemMath: "\\begin{cases} x' = 4x - 3y \\\\ y' = 6x - 7y \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = -1",
    steps: [
      {
        title: '$y$ değişkeninin yok edilmesi',
        math: '\\bigl[(D - 4)(D + 7) + 18\\bigr]x = 0 \\implies (D^2 + 3D - 10)x = 0 \\implies (D - 2)(D + 5)x = 0',
        explanation: '$x(t) = c_1 e^{2t} + c_2 e^{-5t}$ elde ediyoruz.',
      },
      {
        title: '1. denklemden $y(t)$ bulunması',
        math: "3y = 4x - x' = 2c_1 e^{2t} + 9c_2 e^{-5t} \\implies y(t) = \\frac{2}{3}c_1 e^{2t} + 3c_2 e^{-5t}",
        explanation: '$3$ ile bölüyoruz.',
      },
      {
        title: 'Başlangıç koşullarının yerine yazılması',
        math: '\\begin{cases} c_1 + c_2 = 2 \\\\ \\frac{2}{3}c_1 + 3c_2 = -1 \\end{cases} \\implies c_1 = 3, \\quad c_2 = -1',
        explanation: 'Kontrol: $x(0) = 3 - 1 = 2$, $y(0) = 2 - 3 = -1$.',
      },
    ],
    answerMath: 'x(t) = 3e^{2t} - e^{-5t}, \\qquad y(t) = 2e^{2t} - 3e^{-5t}',
  },
  {
    id: 'systems-elimination-ex-5',
    source: 'diff eq 26 27 13sol .pdf, s. 9 (2. mertebe sistem)',
    problem: '2. mertebeden diferansiyel denklemler sistemini çözün:',
    problemMath: '\\begin{cases} (D^2 + 3)x - y = 0 \\\\ -2x + (D^2 + 2)y = 0 \\end{cases}',
    steps: [
      {
        title: '$x$ değişkeninin yok edilmesi',
        math: '2\\bigl[(D^2+3)x - y\\bigr] + (D^2+3)\\bigl[-2x + (D^2+2)y\\bigr] = 0 \\implies (D^4 + 5D^2 + 4)y = 0',
        explanation: '4. mertebeden operatör çarpanlarına ayrılır: $(\\lambda^2 + 4)(\\lambda^2 + 1) = 0 \\implies \\lambda = \\pm 2i, \\pm i$.',
      },
      {
        title: '$y(t)$ için genel çözüm',
        math: 'y(t) = c_1 \\cos 2t + c_2 \\sin 2t + c_3 \\cos t + c_4 \\sin t',
        explanation: 'Dört bağımsız sabit (sistem determinantının mertebesi $4$).',
      },
      {
        title: "İkinci denklemden $x(t)$ bulunması ($2x = y'' + 2y$)",
        math: "y'' = -4c_1\\cos 2t - 4c_2\\sin 2t - c_3\\cos t - c_4\\sin t \\implies 2x = -2c_1\\cos 2t - 2c_2\\sin 2t + c_3\\cos t + c_4\\sin t",
        explanation: '$2$ ile bölüp cevabı yazıyoruz.',
      },
    ],
    answerMath:
      'y(t) = c_1\\cos 2t + c_2\\sin 2t + c_3\\cos t + c_4\\sin t, \\quad x(t) = -c_1\\cos 2t - c_2\\sin 2t + \\frac{c_3}{2}\\cos t + \\frac{c_4}{2}\\sin t',
  },
  {
    id: 'systems-elimination-ex-6',
    source: 'diff eq 26 27 13sol .pdf, s. 10 (homojen olmayan sistem)',
    problem: 'Homojen olmayan sistemi operatörle yok etme yöntemiyle çözün:',
    problemMath: "\\begin{cases} 2x' - 2y' - 3x = t \\\\ 2x' + 2y' + 3x + 8y = 2 \\end{cases}",
    steps: [
      {
        title: '$y$ değişkenini hemen çekmek için denklemlerin toplanması',
        math: "4x' + 8y = t + 2 \\implies y = \\frac{t + 2 - 4x'}{8} = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x'",
        explanation: "Toplama işleminde $2y'$ ve $3x$ terimleri hemen sadeleşti!",
      },
      {
        title: "$y' = \\frac{1}{8} - \\frac{1}{2}x''$ ifadesinin birinci denklemde yerine yazılması",
        math: "2x' - 2\\left(\\frac{1}{8} - \\frac{1}{2}x''\\right) - 3x = t \\implies x'' + 2x' - 3x = t + \\frac{1}{4}",
        explanation: 'Sabit katsayılı, 2. mertebeden alışılmış homojen olmayan bir diferansiyel denklem elde ediyoruz!',
      },
      {
        title: '$x(t)$ için çözüm',
        math: '\\lambda^2 + 2\\lambda - 3 = 0 \\implies x_h = c_1 e^t + c_2 e^{-3t}, \\qquad x_p = -\\frac{1}{3}t - \\frac{11}{36}',
        explanation: '$x_p = At + B$ kontrolü: $2A - 3(At + B) = t + \\frac{1}{4} \\implies A = -\\frac{1}{3}$, $-\\frac{2}{3} - 3B = \\frac{1}{4} \\implies B = -\\frac{11}{36}$.',
      },
      {
        title: "$y(t) = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x'$ hesaplanması",
        math: "x' = c_1 e^t - 3c_2 e^{-3t} - \\frac{1}{3} \\implies y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}",
        explanation: 'Sabit terim kontrolü: $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$.',
      },
    ],
    answerMath:
      'x(t) = c_1 e^t + c_2 e^{-3t} - \\frac{1}{3}t - \\frac{11}{36}, \\qquad y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}',
  },
];
