import type { WorkedExample } from '../../../../types/course';

export const undeterminedCoeffExamples: WorkedExample[] = [
  {
    id: 'undetermined-coeff-ex-1',
    source: 'diff eq 26 27 10sol .pdf, s. 6 (Example 2)',
    problem: 'Denklemin genel çözümünü bulun ($r = 1$ rezonans durumu):',
    problemMath: "y'' - y' - 2y = 2e^{-x}",
    steps: [
      {
        title: 'Homojen denklem ve $y_h$',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = -1',
        explanation: 'Buna göre $y_h(x) = C_1 e^{2x} + C_2 e^{-x}$.',
      },
      {
        title: '$y_p$ biçiminin seçilmesi (rezonans kontrolü!)',
        math: 's = -1,\\; \\lambda_2 \\text{ ile çakışıyor (katlılık } r = 1) \\implies y_p = A x e^{-x}',
        explanation: 'Yalnızca $Ae^{-x}$ alırsak sol tarafta sıfır olur; bu nedenle $x^1$ ile çarpıyoruz.',
      },
      {
        title: 'Türevler ve yerine yazma',
        math: "y_p' = A(1 - x)e^{-x}, \\qquad y_p'' = A(x - 2)e^{-x}",
        explanation:
          'Diferansiyel denklemde yerine yazıyoruz: $A(x-2)e^{-x} - A(1-x)e^{-x} - 2Axe^{-x} = 2e^{-x}$. $xe^{-x}$ içeren terimler sadeleşir: $-3Ae^{-x} = 2e^{-x}$.',
      },
      {
        title: '$A$ değerinin bulunması ve genel çözüm',
        math: 'A = -\\frac{2}{3} \\implies y_p = -\\frac{2}{3}xe^{-x}',
        explanation: '$y_h$ ve $y_p$ çözümlerini topluyoruz.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} - \\frac{2}{3}xe^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-2',
    source: 'diff eq 26 27 10sol .pdf, s. 2–3 (Case i)',
    problem: 'Genel çözümü bulun (sağ taraf polinomdur):',
    problemMath: "y'' + 2y' - 3y = 3x^2 - x + 5",
    steps: [
      {
        title: 'Homojen denklem ve $y_h$',
        math: '\\lambda^2 + 2\\lambda - 3 = (\\lambda + 3)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-3x} + C_2 e^x',
        explanation: '$0$ sayısı bir kök değildir ($r = 0$).',
      },
      {
        title: 'Deneme çözümü ve türevler',
        math: "y_p = Ax^2 + Bx + C, \\quad y_p' = 2Ax + B, \\quad y_p'' = 2A",
        explanation: 'Denklemde yerine yazıyoruz: $2A + 2(2Ax + B) - 3(Ax^2 + Bx + C) = 3x^2 - x + 5$.',
      },
      {
        title: 'Katsayıların eşitlenmesi',
        math: '\\begin{cases} x^2:\\; -3A = 3 \\implies A = -1 \\\\ x:\\; 4A - 3B = -1 \\implies B = -1 \\\\ 1:\\; 2A + 2B - 3C = 5 \\implies C = -3 \\end{cases}',
        explanation: 'Buna göre $y_p = -x^2 - x - 3$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{-3x} + C_2 e^x - x^2 - x - 3',
  },
  {
    id: 'undetermined-coeff-ex-3',
    source: 'diff eq 26 27 10sol .pdf, s. 4 (Example 1 — Case i rezonanslı)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y''' + 2y'' = 4x + 6",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^3 + 2\\lambda^2 = \\lambda^2(\\lambda + 2) = 0 \\implies \\lambda_{1,2} = 0,\\; \\lambda_3 = -2',
        explanation: 'Dolayısıyla $y_h = c_1 + c_2 x + c_3 e^{-2x}$. $0$ kökü $r = 2$ katlılığına sahiptir!',
      },
      {
        title: 'Deneme çözümü ve yerine yazma',
        math: "y_p = x^2(Ax + B) = Ax^3 + Bx^2 \\implies y_p'' = 6Ax + 2B, \\quad y_p''' = 6A",
        explanation: 'Yerine yazıyoruz: $6A + 2(6Ax + 2B) = 12Ax + (6A + 4B) = 4x + 6$.',
      },
      {
        title: '$A$ ve $B$ değerlerinin bulunması',
        math: '12A = 4 \\implies A = \\frac{1}{3}; \\qquad 6\\cdot\\frac{1}{3} + 4B = 6 \\implies B = 1',
        explanation: '$y_p = x^2\\left(\\frac{1}{3}x + 1\\right)$ elde ederiz.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 e^{-2x} + x^2\\left(\\frac{x}{3} + 1\\right)',
  },
  {
    id: 'undetermined-coeff-ex-4',
    source: 'diff eq 26 27 10sol .pdf, s. 4 (Example 2 — Case i)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' + 3y' + 4y = (3x + 2)e^{0\\cdot x}",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^2 + 3\\lambda + 4 = 0 \\implies \\lambda_{1,2} = -\\frac{3}{2} \\pm \\frac{\\sqrt{7}}{2}i',
        explanation: '$y_h = e^{-3x/2}\\left(C_1\\cos\\frac{\\sqrt{7}}{2}x + C_2\\sin\\frac{\\sqrt{7}}{2}x\\right)$ elde ederiz. $0$ sayısı kök değildir ($r=0$).',
      },
      {
        title: '$y_p = Ax + B$ çözümü',
        math: "y_p' = A,\\; y_p'' = 0 \\implies 3A + 4(Ax + B) = 3x + 2",
        explanation: 'Buradan $4A = 3 \\implies A = \\frac{3}{4}$, ve $3\\cdot\\frac{3}{4} + 4B = 2 \\implies 4B = -\\frac{1}{4} \\implies B = -\\frac{1}{16}$.',
      },
    ],
    answerMath:
      'y_g = e^{-3x/2}\\left(C_1 \\cos\\frac{\\sqrt{7}}{2}x + C_2 \\sin\\frac{\\sqrt{7}}{2}x\\right) + \\frac{3}{4}x - \\frac{1}{16}',
  },
  {
    id: 'undetermined-coeff-ex-5',
    source: 'diff eq 26 27 10sol .pdf, s. 6 (Example 1 — Case ii)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' - 4y = 2e^{3x}",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^2 - 4 = 0 \\implies \\lambda_{1,2} = \\pm 2 \\implies y_h = C_1 e^{2x} + C_2 e^{-2x}',
        explanation: '$s = 3$ sayısı kök değildir ($r = 0$).',
      },
      {
        title: '$y_p = Ae^{3x}$ deneme çözümü',
        math: '(9A - 4A)e^{3x} = 2e^{3x} \\implies 5A = 2 \\implies A = \\frac{2}{5}',
        explanation: "$y_p'' = 9Ae^{3x}$ yerine yazarak $y_p = \\frac{2}{5}e^{3x}$ bulduk.",
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-2x} + \\frac{2}{5}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-6',
    source: 'diff eq 26 27 10sol .pdf, s. 7 (Example 1 — Case ii)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' - y' - 2y = e^{3x}",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^{-x}',
        explanation: '$s = 3$ sayısı kök değildir ($r = 0$).',
      },
      {
        title: '$y_p = Ae^{3x}$ deneme çözümü',
        math: '(9 - 3 - 2)A e^{3x} = e^{3x} \\implies 4A = 1 \\implies A = \\frac{1}{4}',
        explanation: 'Buna göre $y_p = \\frac{1}{4}e^{3x}$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} + \\frac{1}{4}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-7',
    source: 'diff eq 26 27 10sol .pdf, s. 7 (Example 2 — Case ii)',
    problem: 'Diferansiyel denklemi çözün (bağımsız değişken $t$):',
    problemMath: "y'' - 6y' + 25y = 64e^{-t}",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^2 - 6\\lambda + 25 = 0 \\implies \\lambda = 3 \\pm 4i \\implies y_h = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t)',
        explanation: '$s = -1$ sayısı kök değildir ($r = 0$).',
      },
      {
        title: '$y_p = Ae^{-t}$ deneme çözümü',
        math: '(1 + 6 + 25)A e^{-t} = 64e^{-t} \\implies 32A = 64 \\implies A = 2',
        explanation: 'Buradan $y_p = 2e^{-t}$.',
      },
    ],
    answerMath: 'y_g = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t) + 2e^{-t}',
  },
  {
    id: 'undetermined-coeff-ex-8',
    source: 'diff eq 26 27 10sol .pdf, s. 8–9 (Case iii)',
    problem: '3. mertebeden denklemi çözün:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 2xe^{-x}",
    steps: [
      {
        title: 'Homojen denklem',
        math: '\\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = (\\lambda - 1)(\\lambda - 2)(\\lambda - 3) = 0',
        explanation: '$y_h = C_1 e^x + C_2 e^{2x} + C_3 e^{3x}$ elde ederiz. $s = -1$ sayısı kök değildir ($r = 0$).',
      },
      {
        title: '$y_p = (Ax + B)e^{-x}$ deneme çözümü ve türevleri',
        math: "y_p' = (-Ax + A - B)e^{-x}, \\; y_p'' = (Ax - 2A + B)e^{-x}, \\; y_p''' = (-Ax + 3A - B)e^{-x}",
        explanation: 'Sol tarafta yerine yazıp $xe^{-x}$ ve $e^{-x}$ katsayılarını topluyoruz.',
      },
      {
        title: '$A$ ve $B$ için sistem',
        math: '-24A = 2 \\implies A = -\\frac{1}{12}; \\qquad 26A - 24B = 0 \\implies B = \\frac{26}{24}\\left(-\\frac{1}{12}\\right) = -\\frac{13}{144}',
        explanation: '$x$ katsayısı kontrolü: $(-1 - 6 - 11 - 6)A = -24A = 2$. $x$ olmayan terim kontrolü: $(3 + 12 + 11)A + (-1-6-11-6)B = 26A - 24B = 0$.',
      },
    ],
    answerMath: 'y_g = C_1 e^x + C_2 e^{2x} + C_3 e^{3x} + \\left(-\\frac{x}{12} - \\frac{13}{144}\\right)e^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-9',
    source: 'diff eq 26 27 10sol .pdf, s. 10 (Case iv)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' + y' - 2y = 2\\cos x",
    steps: [
      {
        title: 'Homojen denklem ve rezonans kontrolü',
        math: '\\lambda^2 + \\lambda - 2 = (\\lambda + 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-2x} + C_2 e^x',
        explanation: 'Burada $\\alpha \\pm i\\beta = \\pm i$ kök değildir ($r = 0$). $y_p = A\\cos x + B\\sin x$ alıyoruz.',
      },
      {
        title: 'Yerine yazma ve $A, B$ değerlerinin bulunması',
        math: '\\begin{cases} \\cos x:\\; -3A + B = 2 \\\\ \\sin x:\\; -A - 3B = 0 \\end{cases} \\implies A = -\\frac{3}{5}, \\quad B = \\frac{1}{5}',
        explanation: 'Hem $\\cos x$ hem de $\\sin x$ terimlerini mutlaka dahil ediyoruz!',
      },
    ],
    answerMath: 'y_g = C_1 e^{-2x} + C_2 e^x - \\frac{3}{5}\\cos x + \\frac{1}{5}\\sin x',
  },
  {
    id: 'undetermined-coeff-ex-10',
    source: 'diff eq 26 27 10sol .pdf, s. 11 (Case iv rezonanslı)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' + 4y = 3\\sin 2x",
    steps: [
      {
        title: 'Homojen denklem ve $r = 1$ rezonansı',
        math: '\\lambda^2 + 4 = 0 \\implies \\lambda_{1,2} = \\pm 2i \\implies y_h = C_1 \\cos 2x + C_2 \\sin 2x',
        explanation: '$\\alpha + i\\beta = 2i$ basit bir köktür ($r = 1$), bu nedenle $y_p = x(A\\cos 2x + B\\sin 2x)$ alıyoruz.',
      },
      {
        title: 'Türevler ve yerine yazma',
        math: "y_p' = (A\\cos 2x + B\\sin 2x) + x(-2A\\sin 2x + 2B\\cos 2x), \\quad y_p'' + 4y_p = -4A\\sin 2x + 4B\\cos 2x",
        explanation: '$x$ içeren tüm terimler birbirini götürür! $3\\sin 2x$ ifadesine eşitliyoruz.',
      },
      {
        title: '$A$ ve $B$ değerlerinin bulunması',
        math: '-4A = 3 \\implies A = -\\frac{3}{4}, \\qquad 4B = 0 \\implies B = 0',
        explanation: '$y_p = -\\frac{3}{4}x\\cos 2x$ elde ederiz.',
      },
    ],
    answerMath: 'y_g = C_1 \\cos 2x + C_2 \\sin 2x - \\frac{3}{4}x\\cos 2x',
  },
  {
    id: 'undetermined-coeff-ex-11',
    source: 'diff eq 26 27 10sol .pdf, s. 12 (Example 1 — Case iv rezonanslı)',
    problem: 'Genel çözümü bulun:',
    problemMath: "y'' + 6y' + 13y = e^{-3x}\\cos 2x",
    steps: [
      {
        title: 'Homojen denklem ve rezonans',
        math: '\\lambda^2 + 6\\lambda + 13 = 0 \\implies \\lambda_{1,2} = -3 \\pm 2i \\implies y_h = e^{-3x}(C_1\\cos 2x + C_2\\sin 2x)',
        explanation: '$\\alpha \\pm i\\beta = -3 \\pm 2i$ ile çakışır (katlılık $r = 1$). $y_p = x e^{-3x}(A\\cos 2x + B\\sin 2x)$ alıyoruz.',
      },
      {
        title: "$L[e^{-3x}u] = e^{-3x}(u'' + 4u)$ ötelemesiyle sadeleştirme",
        math: "u = x(A\\cos 2x + B\\sin 2x) \\implies u'' + 4u = -4A\\sin 2x + 4B\\cos 2x",
        explanation: '$\\cos 2x$ ifadesine eşitliyoruz: $A = 0$, $4B = 1 \\implies B = \\frac{1}{4}$.',
      },
    ],
    answerMath: 'y_g = e^{-3x}(C_1 \\cos 2x + C_2 \\sin 2x) + \\frac{1}{4}x e^{-3x}\\sin 2x',
  },
  {
    id: 'undetermined-coeff-ex-12',
    source: 'diff eq 26 27 10sol .pdf, s. 12 (yₚ deneme formu için 3 örnek)',
    problem: "Aynı $y'' + 6y' + 13y = f(x)$ denkleminin üç farklı sağ tarafı için $y_p$ özel çözümünün doğru deneme formunu (katsayıları hesaplamadan) yazın:",
    problemMath:
      '\\text{(a) } x^2 e^{-3x}\\cos 2x; \\qquad \\text{(b) } (-x^2 + 5x)e^{-3x}\\cos 2x; \\qquad \\text{(c) } x^2 e^{-2x}\\sin x',
    steps: [
      {
        title: 'Homojen denklemin kökleri',
        math: '\\lambda_{1,2} = -3 \\pm 2i',
        explanation: 'Her bir sağ tarafın $\\alpha + i\\beta$ değerini $-3 \\pm 2i$ ile karşılaştırıyoruz.',
      },
      {
        title: '(a) ve (b) şıkları: rezonans $r = 1$, polinom derecesi $k = 2$',
        math: 'y_p = x e^{-3x}\\bigl[(Ax^2 + Bx + C)\\cos 2x + (Dx^2 + Ex + F)\\sin 2x\\bigr]',
        explanation: 'Her iki fonksiyonda da $\\alpha + i\\beta = -3 + 2i$ (katlılık $r = 1$) ve 2. dereceden polinom vardır; bu nedenle deneme formu aynıdır! *(Slayttaki (a) şıkkının el yazısında ikinci derece polinom yerine $(Ax+B)$ yazım hatası vardır.)*',
      },
      {
        title: '(c) şıkkı: rezonans yok ($r = 0$), derece $k = 2$',
        math: 'y_p = e^{-2x}\\bigl[(Ax^2 + Bx + C)\\cos x + (Dx^2 + Ex + F)\\sin x\\bigr]',
        explanation: '$-2 + i$ sayısı $-3 \\pm 2i$ ile çakışmaz; dolayısıyla çarpan $x^0 = 1$ olur.',
      },
    ],
    answerMath:
      '\\text{(a),(b): } x e^{-3x}(Q_2\\cos 2x + R_2\\sin 2x); \\qquad \\text{(c): } e^{-2x}(Q_2\\cos x + R_2\\sin x)',
  },
  {
    id: 'undetermined-coeff-ex-13',
    source: 'diff eq 26 27 10sol .pdf, s. 13 (süperpozisyon)',
    problem: 'Genel çözümü bulun (süperpozisyon ilkesi):',
    problemMath: "y'' - 3y' + 2y = 3e^{-x} - 10\\cos 3x",
    steps: [
      {
        title: 'Homojen denklem ve $y_p$ seçimi',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^x',
        explanation: 'Ne $-1$ ne de $\\pm 3i$ köktür (her iki kısım için $r = 0$). $y_p = Ae^{-x} + B\\cos 3x + C\\sin 3x$ alıyoruz.',
      },
      {
        title: 'Yerine yazma ve gruplama',
        math: '6A e^{-x} + (-7B - 9C)\\cos 3x + (9B - 7C)\\sin 3x = 3e^{-x} - 10\\cos 3x',
        explanation: '$e^{-x}$ terimi ve $\\cos 3x, \\sin 3x$ çifti için bağımsız olarak çözüyoruz.',
      },
      {
        title: '$A, B, C$ değerlerinin bulunması',
        math: 'A = \\frac{1}{2}, \\qquad \\begin{cases} -7B - 9C = -10 \\\\ 9B - 7C = 0 \\end{cases} \\implies B = \\frac{7}{13}, \\quad C = \\frac{9}{13}',
        explanation: '$y_h$ ve $y_p$ çözümlerini topluyoruz.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^x + \\frac{1}{2}e^{-x} + \\frac{7}{13}\\cos 3x + \\frac{9}{13}\\sin 3x',
  },
  {
    id: 'undetermined-coeff-ex-14',
    source: 'diff eq 26 27 10sol .pdf, s. 14 (süperpozisyon)',
    problem: '3. mertebeden denklemin genel çözümünü bulun:',
    problemMath: "y''' + y'' = 3e^x + 4x^2",
    steps: [
      {
        title: 'Homojen denklem ve $y_p$ seçimi',
        math: '\\lambda^3 + \\lambda^2 = \\lambda^2(\\lambda + 1) = 0 \\implies y_h = C_1 + C_2 x + C_3 e^{-x}',
        explanation: '$3e^x$ için: $s=1$ kök değil ($r=0$). $4x^2$ için: $s=0$ iki katlı kök ($r=2$)! Dolayısıyla $y_p = Ae^x + x^2(Bx^2 + Cx + D)$.',
      },
      {
        title: '$y_{p1} = Ae^x$ kısmı',
        math: '(1 + 1)A e^x = 3e^x \\implies A = \\frac{3}{2} \\implies y_{p1} = \\frac{3}{2}e^x',
        explanation: "$Ae^x$ ifadesini $y''' + y'' = 3e^x$ denkleminde yerine yazdık.",
      },
      {
        title: '$y_{p2} = Bx^4 + Cx^3 + Dx^2$ kısmı',
        math: "y_{p2}''' + y_{p2}'' = 12B x^2 + (24B + 6C)x + (6C + 2D) = 4x^2",
        explanation: 'Buradan $B = \\frac{1}{3}$, $24\\cdot\\frac{1}{3} + 6C = 0 \\implies C = -\\frac{4}{3}$, $6(-\\frac{4}{3}) + 2D = 0 \\implies D = 4$.',
      },
    ],
    answerMath:
      'y_g = C_1 + C_2 x + C_3 e^{-x} + \\frac{3}{2}e^x + \\frac{1}{3}x^4 - \\frac{4}{3}x^3 + 4x^2',
  },
  {
    id: 'undetermined-coeff-ex-15',
    source: 'diff eq 26 27 10sol .pdf, s. 15 (iki katlı rezonans r = 2)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' - 6y' + 9y = e^{3x}",
    steps: [
      {
        title: 'Homojen denklem ve $r = 2$ rezonansı',
        math: '(\\lambda - 3)^2 = 0 \\implies \\lambda_{1,2} = 3 \\implies y_h = (C_1 + C_2 x)e^{3x}',
        explanation: '$s = 3$ sayısı **iki katlı** bir köktür ($r = 2$), bu yüzden $y_p = A x^2 e^{3x}$ alıyoruz.',
      },
      {
        title: 'Yerine yazma',
        math: "y_p' = A(2x + 3x^2)e^{3x}, \\quad y_p'' = A(2 + 12x + 9x^2)e^{3x} \\implies y_p'' - 6y_p' + 9y_p = 2A e^{3x}",
        explanation: '$x$ ve $x^2$ içeren tüm terimler sadeleşir: $2A = 1 \\implies A = \\frac{1}{2}$.',
      },
    ],
    answerMath: 'y_g = (C_1 + C_2 x)e^{3x} + \\frac{1}{2}x^2 e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-16',
    source: 'diff eq 26 27 10sol .pdf, s. 16 (deneme formunun yazılması)',
    problem: 'Denklem için $y_p$ özel çözümünün deneme formunu yazın:',
    problemMath: '\\frac{d^2 y}{dx^2} - 3\\frac{dy}{dx} + 2y = 2x^2 + e^x + 2xe^x + 4e^{3x}',
    steps: [
      {
        title: 'Karakteristik denklemin kökleri',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = 1',
        explanation: '$e^x + 2xe^x = (2x + 1)e^x$ terimlerini tek bir Case (iii) bloğunda birleştiriyoruz!',
      },
      {
        title: 'Üç terimin her biri için deneme formu',
        math: 'y_p = x^0(Ax^2 + Bx + C) + x^1(Dx + E)e^x + x^0 F e^{3x}',
        explanation: '$2x^2$ için: $0$ kök değil ($r=0$). $(2x+1)e^x$ için: $s=1$ basit kök ($r=1$). $4e^{3x}$ için: $s=3$ kök değil ($r=0$).',
      },
    ],
    answerMath: 'y_p(x) = (Ax^2 + Bx + C) + x(Dx + E)e^x + Fe^{3x}',
  },
];
