import type { WorkedExample } from '../../../../types/course';

export const homogeneousConstCoeffExamples: WorkedExample[] = [
  {
    id: 'hom-const-coeff-ex-1',
    source: 'diff eq 26 27 9 .pdf, s. 5 (Example 11 — IVP)',
    problem: 'Başlangıç değer problemini (BDP) çözün:',
    problemMath: "y'' - 6y' + 13y = 0, \\quad y(0) = 0, \\quad y'(0) = 10",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^2 - 6r + 13 = 0 \\implies r = \\frac{6 \\pm \\sqrt{36 - 52}}{2} = 3 \\pm 2i',
        explanation: '$a = 3$ ve $b = 2$ olmak üzere karmaşık eşlenik kökler elde ettik.',
      },
      {
        title: 'Genel çözüm',
        math: 'y(x) = e^{3x}(c_1 \\cos 2x + c_2 \\sin 2x)',
        explanation: 'Karmaşık kök çifti formülüne göre çözümü yazıyoruz.',
      },
      {
        title: 'Birinci başlangıç koşulu $y(0) = 0$',
        math: 'y(0) = e^0(c_1 \\cdot 1 + c_2 \\cdot 0) = c_1 = 0 \\implies y(x) = c_2 e^{3x}\\sin 2x',
        explanation: '$c_1$ sabiti sıfır olur.',
      },
      {
        title: "İkinci başlangıç koşulu $y'(0) = 10$",
        math: "y'(x) = c_2 e^{3x}(3\\sin 2x + 2\\cos 2x) \\implies y'(0) = 2c_2 = 10 \\implies c_2 = 5",
        explanation: 'Çarpım kuralı ile $y(x)$ türevini alıp $x = 0$ yazıyoruz.',
      },
    ],
    answerMath: 'y(x) = 5e^{3x}\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-2',
    source: 'diff eq 26 27 9 .pdf, s. 1 (Example 1)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' - 3y' - 4y = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^2 - 3r - 4 = (r - 4)(r + 1) = 0 \\implies r_1 = 4,\\; r_2 = -1',
        explanation: 'İki farklı reel kök (Durum 1).',
      },
    ],
    answerMath: 'y_g = c_1 e^{4x} + c_2 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-3',
    source: 'diff eq 26 27 9 .pdf, s. 2 (Example 2)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' + 2y' = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^2 + 2r = r(r + 2) = 0 \\implies r_1 = 0,\\; r_2 = -2',
        explanation: '$c_1 e^{0\\cdot x} = c_1$ terimini veren $r = 0$ kökünü unutmayın!',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{-2x}',
  },
  {
    id: 'hom-const-coeff-ex-4',
    source: 'diff eq 26 27 9 .pdf, s. 2 (Example 3)',
    problem: '3. mertebeden denklemin genel çözümünü bulun:',
    problemMath: '\\frac{d^3 y}{dx^3} - \\frac{d^2 y}{dx^2} - 2\\frac{dy}{dx} = 0',
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^3 - r^2 - 2r = r(r^2 - r - 2) = r(r - 2)(r + 1) = 0',
        explanation: 'Üç farklı reel kök: $r_1 = 0$, $r_2 = 2$, $r_3 = -1$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{2x} + c_3 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-5',
    source: 'diff eq 26 27 9 .pdf, s. 2 (Example 4)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "2y'' - 7y' + 3y = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: '2r^2 - 7r + 3 = (2r - 1)(r - 3) = 0 \\implies r_1 = \\frac{1}{2},\\; r_2 = 3',
        explanation: 'İki farklı reel kök.',
      },
    ],
    answerMath: 'y_g = c_1 e^{x/2} + c_2 e^{3x}',
  },
  {
    id: 'hom-const-coeff-ex-6',
    source: 'diff eq 26 27 9 .pdf, s. 3 (Example 5)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' - 8y' + 16y = 0",
    steps: [
      {
        title: 'Karakteristik denklem (Durum 2 — katlı kök)',
        math: 'r^2 - 8r + 16 = (r - 4)^2 = 0 \\implies r_1 = r_2 = 4',
        explanation: '$r = 4$ kökü $k = 2$ katlılığa sahiptir; bu nedenle ikinci sabiti $x$ ile çarpıyoruz.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{4x}',
  },
  {
    id: 'hom-const-coeff-ex-7',
    source: 'diff eq 26 27 9 .pdf, s. 3 (Example 6)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "9y'' - 12y' + 4y = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: '9r^2 - 12r + 4 = (3r - 2)^2 = 0 \\implies r_1 = r_2 = \\frac{2}{3}',
        explanation: 'İki katlı kök $r = 2/3$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{2x/3}',
  },
  {
    id: 'hom-const-coeff-ex-8',
    source: 'diff eq 26 27 9 .pdf, s. 3 (Example 7 — IVP)',
    problem: 'Başlangıç değer problemini çözün:',
    problemMath: "y'' + 2y' + y = 0, \\qquad y(0) = 5, \\quad y'(0) = -3",
    steps: [
      {
        title: 'Karakteristik denklem ve genel çözüm',
        math: 'r^2 + 2r + 1 = (r + 1)^2 = 0 \\implies r_{1,2} = -1 \\implies y(x) = (c_1 + c_2 x)e^{-x}',
        explanation: 'İki katlı reel kök $r = -1$.',
      },
      {
        title: 'Başlangıç koşullarının yerine yazılması',
        math: "y(0) = c_1 = 5; \\qquad y'(x) = (c_2 - c_1 - c_2 x)e^{-x} \\implies y'(0) = c_2 - c_1 = -3 \\implies c_2 = 2",
        explanation: '$c_1 = 5$ ve $c_2 = 2$ bulunur.',
      },
    ],
    answerMath: 'y(x) = (5 + 2x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-9',
    source: 'diff eq 26 27 9 .pdf, s. 4 (Example 8)',
    problem: '4. mertebeden denklemin genel çözümünü bulun:',
    problemMath: '\\frac{d^4 y}{dx^4} - 5\\frac{d^3 y}{dx^3} + 6\\frac{d^2 y}{dx^2} + 4\\frac{dy}{dx} - 8y = 0',
    steps: [
      {
        title: 'Karakteristik polinomun çarpanlara ayrılması',
        math: 'r^4 - 5r^3 + 6r^2 + 4r - 8 = (r - 2)^3(r + 1) = 0',
        explanation: '$r = -1$ kontrolü: $1 + 5 + 6 - 4 - 8 = 0$. Bölme işleminden sonra $r^3 - 6r^2 + 12r - 8 = (r - 2)^3$ elde edilir. Kökler: $r = 2$ (katlılık $3$) ve $r = -1$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^{2x} + c_4 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-10',
    source: 'diff eq 26 27 9 .pdf, s. 4 (Example 9)',
    problem: 'Verilen karakteristik denkleme sahip diferansiyel denklemin genel çözümünü yazın:',
    problemMath: '(r - 1)^2\\left(r + \\frac{1}{2}\\right)^2 = 0',
    steps: [
      {
        title: 'Köklerin ve katlılıklarının okunması',
        math: 'r_{1,2} = 1 \\; (k = 2), \\qquad r_{3,4} = -\\frac{1}{2} \\; (k = 2)',
        explanation: 'İki çift iki katlı reel kök.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x/2}',
  },
  {
    id: 'hom-const-coeff-ex-11',
    source: 'diff eq 26 27 9 .pdf, s. 5 (Example 10)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y'' - 4y' + 5y = 0",
    steps: [
      {
        title: 'Karakteristik denklem (Durum 3 — karmaşık kökler)',
        math: 'r^2 - 4r + 5 = 0 \\implies r = \\frac{4 \\pm \\sqrt{16 - 20}}{2} = 2 \\pm i',
        explanation: '$a = 2, b = 1$ olan karmaşık kök çifti.',
      },
    ],
    answerMath: 'y_g = e^{2x}(c_1 \\cos x + c_2 \\sin x)',
  },
  {
    id: 'hom-const-coeff-ex-12',
    source: 'diff eq 26 27 9 .pdf, s. 6 (Example 12 — IVP)',
    problem: 'Başlangıç değer problemini çözün:',
    problemMath: "\\frac{d^2 y}{dx^2} - 6\\frac{dy}{dx} + 25y = 0, \\qquad y(0) = -3, \\quad y'(0) = -1",
    steps: [
      {
        title: 'Karakteristik denklem ve genel çözüm',
        math: 'r^2 - 6r + 25 = 0 \\implies r = 3 \\pm 4i \\implies y(x) = e^{3x}(c_1 \\cos 4x + c_2 \\sin 4x)',
        explanation: 'Burada $a = 3, b = 4$.',
      },
      {
        title: 'Başlangıç koşullarının uygulanması',
        math: "y(0) = c_1 = -3; \\qquad y'(0) = 3c_1 + 4c_2 = -1 \\implies -9 + 4c_2 = -1 \\implies c_2 = 2",
        explanation: "Pratik formül: $y = e^{ax}(c_1\\cos bx + c_2\\sin bx)$ için her zaman $y(0) = c_1$ ve $y'(0) = ac_1 + bc_2$ olur.",
      },
    ],
    answerMath: 'y(x) = e^{3x}(-3\\cos 4x + 2\\sin 4x)',
  },
  {
    id: 'hom-const-coeff-ex-13',
    source: 'diff eq 26 27 9 .pdf, s. 6 (Example 13)',
    problem: 'Denklemin genel çözümünü bulun:',
    problemMath: "y''' - y = 0",
    steps: [
      {
        title: 'İki küp farkının çarpanlara ayrılması',
        math: 'r^3 - 1 = (r - 1)(r^2 + r + 1) = 0 \\implies r_1 = 1, \\quad r_{2,3} = -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i',
        explanation: 'Bir reel kök ve bir karmaşık eşlenik kök çifti.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + e^{-x/2}\\left(c_2 \\cos\\frac{\\sqrt{3}}{2}x + c_3 \\sin\\frac{\\sqrt{3}}{2}x\\right)',
  },
  {
    id: 'hom-const-coeff-ex-14',
    source: 'diff eq 26 27 9 .pdf, s. 7 (Example 14)',
    problem: 'Karakteristik denkleme göre genel çözümü yazın:',
    problemMath: '(r - 2)(r + 1)^2(r^2 + 4) = 0',
    steps: [
      {
        title: '5 kökün tamamı',
        math: 'r_1 = 2, \\quad r_{2,3} = -1 \\; (k=2), \\quad r_{4,5} = \\pm 2i',
        explanation: 'Her çarpanın katkısını topluyoruz (5. mertebeden denklem — 5 sabit).',
      },
    ],
    answerMath: 'y_g = c_1 e^{2x} + (c_2 + c_3 x)e^{-x} + c_4 \\cos 2x + c_5 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-15',
    source: 'diff eq 26 27 9 .pdf, s. 7 (Example 15)',
    problem: '5. mertebeden denklemin genel çözümünü bulun:',
    problemMath: "9y^{(5)} - 6y^{(4)} + y''' = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^3(9r^2 - 6r + 1) = r^3(3r - 1)^2 = 0 \\implies r = 0 \\;(k=3), \\quad r = \\frac{1}{3} \\;(k=2)',
        explanation: 'Üç katlı $0$ kökü $c_1 + c_2 x + c_3 x^2$ polinomunu verir.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + (c_4 + c_5 x)e^{x/3}',
  },
  {
    id: 'hom-const-coeff-ex-16',
    source: 'diff eq 26 27 9 .pdf, s. 7 (Example 16)',
    problem: '4. mertebeden denklemin genel çözümünü bulun:',
    problemMath: "y^{(4)} + 3y'' - 4y = 0",
    steps: [
      {
        title: 'Bikare karakteristik denklem',
        math: 'r^4 + 3r^2 - 4 = (r^2 - 1)(r^2 + 4) = 0 \\implies r = \\pm 1, \\quad r = \\pm 2i',
        explanation: 'İki reel kök ve bir saf sanal kök çifti.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos 2x + c_4 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-17',
    source: 'diff eq 26 27 9 .pdf, s. 8 (Example 1)',
    problem: 'Homojen denklemi çözün:',
    problemMath: "y''' - 3y'' + 3y' - y = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^3 - 3r^2 + 3r - 1 = (r - 1)^3 = 0 \\implies r_{1,2,3} = 1 \\;(k = 3)',
        explanation: 'Farkın küpünü $(r - 1)^3$ tanıyoruz.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^x',
  },
  {
    id: 'hom-const-coeff-ex-18',
    source: 'diff eq 26 27 9 .pdf, s. 8 (Example 2)',
    problem: 'Homojen denklemi çözün:',
    problemMath: "y''' - y'' + y' - y = 0",
    steps: [
      {
        title: 'Karakteristik denklemde gruplama',
        math: 'r^2(r - 1) + (r - 1) = (r - 1)(r^2 + 1) = 0 \\implies r = 1, \\quad r = \\pm i',
        explanation: 'Bir reel kök $1$ ve karmaşık kökler $\\pm i$.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 \\cos x + c_3 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-19',
    source: 'diff eq 26 27 9 .pdf, s. 9 (Example 1)',
    problem: '5. mertebeden homojen denklemi çözün:',
    problemMath: "y^{(5)} - y''' - 4y' = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r(r^4 - r^2 - 4) = 0 \\implies r_1 = 0, \\quad r^2 = \\frac{1 \\pm \\sqrt{17}}{2}',
        explanation: 'Bir pozitif $r^2 > 0$ değeri $\\pm\\alpha$ reel kök çiftini, diğer negatif $r^2 < 0$ değeri ise $\\pm i\\beta$ saf sanal kök çiftini verir.',
      },
      {
        title: '$\\alpha$ ve $\\beta$ tanımları',
        math: '\\alpha = \\sqrt{\\frac{\\sqrt{17} + 1}{2}}, \\qquad \\beta = \\sqrt{\\frac{\\sqrt{17} - 1}{2}}',
        explanation: 'Genel çözümü 5 sabit ile yazıyoruz.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 e^{\\alpha x} + c_3 e^{-\\alpha x} + c_4 \\cos(\\beta x) + c_5 \\sin(\\beta x), \\quad \\alpha,\\beta = \\sqrt{\\frac{\\sqrt{17}\\pm 1}{2}}',
  },
  {
    id: 'hom-const-coeff-ex-20',
    source: 'diff eq 26 27 9 .pdf, s. 9 (Example 2)',
    problem: '4. mertebeden homojen denklemi çözün:',
    problemMath: "y^{(4)} - 2y'' + y = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: '(r^2 - 1)^2 = (r - 1)^2(r + 1)^2 = 0 \\implies r_{1,2} = 1, \\quad r_{3,4} = -1',
        explanation: 'İki adet iki katlı reel kök.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-21',
    source: 'diff eq 26 27 9 .pdf, s. 9 (Example 3)',
    problem: '4. mertebeden homojen denklemi çözün:',
    problemMath: 'y^{(4)} - y = 0',
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^4 - 1 = (r^2 - 1)(r^2 + 1) = 0 \\implies r = \\pm 1, \\quad r = \\pm i',
        explanation: 'Birin dördüncü dereceden klasik dört kökü.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos x + c_4 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-22',
    source: 'diff eq 26 27 9 .pdf, s. 10 (Example 1)',
    problem: '6. mertebeden homojen denklemi çözün:',
    problemMath: "y^{(6)} + 8y^{(4)} + 16y'' = 0",
    steps: [
      {
        title: 'Karakteristik denklem',
        math: 'r^2(r^4 + 8r^2 + 16) = r^2(r^2 + 4)^2 = 0',
        explanation: '$2$ katlı $r = 0$ kökü ve $2$ katlı $r = \\pm 2i$ karmaşık eşlenik kök çifti.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 x + (c_3 + c_4 x)\\cos 2x + (c_5 + c_6 x)\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-23',
    source: 'diff eq 26 27 9 .pdf, s. 10 (Example 2)',
    problem: '5. mertebeden denklemi çözün:',
    problemMath: 'y^{(5)} = 0',
    steps: [
      {
        title: 'Beş katlı $r = 0$ kökü',
        math: 'r^5 = 0 \\implies r_{1,2,3,4,5} = 0 \\;(k = 5)',
        explanation: 'Aynı sonuç, beş kez doğrudan integral alınarak da elde edilir.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + c_4 x^3 + c_5 x^4',
  },
  {
    id: 'hom-const-coeff-ex-24',
    source: 'diff eq 26 27 9 .pdf, s. 10 (Example 3)',
    problem: '5. mertebeden homojen denklemi çözün:',
    problemMath: "y^{(5)} + 5y^{(4)} - 2y''' - 10y'' + y' + 5y = 0",
    steps: [
      {
        title: 'İkişerli gruplama',
        math: 'r^4(r + 5) - 2r^2(r + 5) + (r + 5) = (r + 5)(r^4 - 2r^2 + 1) = (r + 5)(r - 1)^2(r + 1)^2 = 0',
        explanation: 'Kökler: $r = -5$ (basit), $r = 1$ (katlılık $2$), $r = -1$ (katlılık $2$).',
      },
    ],
    answerMath: 'y_g = c_1 e^{-5x} + (c_2 + c_3 x)e^x + (c_4 + c_5 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-25',
    source: 'diff eq 26 27 9 .pdf, s. 11 (IVP)',
    problem: '4. mertebeden başlangıç değer problemini çözün:',
    problemMath:
      "y^{(4)} - 3y''' + 3y'' - y' = 0, \\quad y(0)=0,\\; y'(0)=0,\\; y''(0)=1,\\; y'''(0)=1",
    steps: [
      {
        title: 'Karakteristik denklem ve genel çözüm',
        math: 'r(r - 1)^3 = 0 \\implies y(x) = c_1 + (c_2 + c_3 x + c_4 x^2)e^x',
        explanation: '$r = 0$ basit kök, $r = 1$ üç katlı kök.',
      },
      {
        title: '$x = 0$ noktasında türevlerin hesaplanması',
        math: "\\begin{cases} y(0) = c_1 + c_2 = 0 \\\\ y'(0) = c_2 + c_3 = 0 \\\\ y''(0) = c_2 + 2c_3 + 2c_4 = 1 \\\\ y'''(0) = c_2 + 3c_3 + 6c_4 = 1 \\end{cases}",
        explanation: '4. denklemden 3. denklemi çıkarıyoruz: $c_3 + 4c_4 = 0 \\Rightarrow c_3 = -4c_4$. 2. denklemden: $c_2 = -c_3 = 4c_4$.',
      },
      {
        title: 'Sabitler sisteminin çözümü',
        math: '4c_4 - 8c_4 + 2c_4 = -2c_4 = 1 \\implies c_4 = -\\frac{1}{2},\\; c_3 = 2,\\; c_2 = -2,\\; c_1 = 2',
        explanation: "Kontrol: $y(0)=0$, $y'(0)=0$, $y''(0)=1$, $y'''(0)=1$ — 4 koşulun tamamı sağlanıyor!",
      },
    ],
    answerMath: 'y(x) = 2 + \\left(-2 + 2x - \\frac{1}{2}x^2\\right)e^x',
  },
];
