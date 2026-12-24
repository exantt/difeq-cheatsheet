import type { WorkedExample } from '../../../../types/course';

export const solvableForPExamples: WorkedExample[] = [
  {
    id: 'solvable-for-p-ex-1',
    source: 'diff eq 26 27 5-6.pdf, s. 3',
    problem: "Denklemi çözün ($p = y'$ için çözülebilir):",
    problemMath: "(y')^2 - xy' - 6x^2 = 0",
    steps: [
      {
        title: "$p = y'$ dönüşümü ve çarpanlara ayırma",
        math: 'p^2 - xp - 6x^2 = 0 \\implies (p - 3x)(p + 2x) = 0',
        explanation: '$p$\'ye göre ikinci dereceden denklemin köklerini buluruz: $p_1 = 3x$, $p_2 = -2x$.',
      },
      {
        title: 'Birinci denklemin çözümü ($p = 3x$)',
        math: '\\frac{dy}{dx} = 3x \\implies y = \\frac{3}{2}x^2 + c \\implies y - \\frac{3}{2}x^2 - c = 0',
        explanation: '$x$\'e göre doğrudan integral alma.',
      },
      {
        title: 'İkinci denklemin çözümü ($p = -2x$)',
        math: '\\frac{dy}{dx} = -2x \\implies y = -x^2 + c \\implies y + x^2 - c = 0',
        explanation: '$x$\'e göre doğrudan integral alma.',
      },
      {
        title: 'Genel çözümde birleştirme',
        math: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
        explanation: 'Elde edilen her iki çözüm ailesini birbirleriyle çarparız.',
      },
    ],
    answerMath: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-2',
    source: 'diff eq 26 27 5-6.pdf, s. 1',
    problem: "Denklemi çözün ($p = y'$):",
    problemMath: 'p^2 - 5p + 6 = 0',
    steps: [
      {
        title: 'Çarpanlara ayırma',
        math: '(p - 2)(p - 3) = 0 \\implies p = 2 \\quad \\text{veya} \\quad p = 3',
        explanation: 'İkinci dereceden ifadenin köklerini buluruz.',
      },
      {
        title: 'Her çarpanın integralinin alınması',
        math: 'y = 2x + c, \\qquad y = 3x + c',
        explanation: 'İntegral sabitlerini tek bir ortak $c$ sabitiyle değiştirip çarparız.',
      },
    ],
    answerMath: '(y - 2x - c)(y - 3x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-3',
    source: 'diff eq 26 27 5-6.pdf, s. 2',
    problem: "Denklemi çözün ($p = y'$):",
    problemMath: 'p^2 - p - 6 = 0',
    steps: [
      {
        title: 'Çarpanlara ayırma',
        math: '(p - 3)(p + 2) = 0 \\implies p = 3 \\quad \\text{veya} \\quad p = -2',
        explanation: '$p$\'ye göre iki lineer çarpan.',
      },
      {
        title: 'İntegral alma ve birleştirme',
        math: 'y - 3x - c = 0, \\qquad y + 2x - c = 0',
        explanation: 'Genel çözümü çarpım biçiminde yazarız.',
      },
    ],
    answerMath: '(y - 3x - c)(y + 2x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-4',
    source: 'diff eq 26 27 5-6.pdf, s. 4 (Example)',
    problem: 'Türeve göre 3. dereceden diferansiyel denklemi çözün:',
    problemMath: "(y')^3 + y(y')^2 - x^2 y^2 y' - x^2 y^3 = 0",
    steps: [
      {
        title: 'Gruplandırma ve çarpanlara ayırma',
        math: 'p^2(p + y) - x^2 y^2(p + y) = 0 \\implies (p + y)(p^2 - x^2 y^2) = 0 \\implies (p + y)(p - xy)(p + xy) = 0',
        explanation: 'Ortak çarpanları dışarı alıp iki kare farkı özdeşliğini uygularız.',
      },
      {
        title: 'Değişkenlerine ayrılabilir üç denklemin çözümü',
        math: '\\begin{cases} y\' = -y \\implies y = c e^{-x} \\\\ y\' = xy \\implies y = c e^{x^2/2} \\\\ y\' = -xy \\implies y = c e^{-x^2/2} \\end{cases}',
        explanation: 'Aşikar $y = 0$ çözümü $c = 0$ için her aileye dâhildir.',
      },
    ],
    answerMath: '(y - c e^{-x})(y - c e^{x^2/2})(y - c e^{-x^2/2}) = 0',
  },
  {
    id: 'solvable-for-p-ex-5',
    source: 'diff eq 26 27 5-6.pdf, s. 4 (Exercise 1)',
    problem: "Alıştırmayı çözün ($p = y'$):",
    problemMath: 'p^3 - 2p^2 - p + 2 = 0',
    steps: [
      {
        title: 'Üçüncü dereceden polinomun çarpanlara ayrılması',
        math: 'p^2(p - 2) - (p - 2) = 0 \\implies (p - 2)(p^2 - 1) = 0 \\implies (p - 2)(p - 1)(p + 1) = 0',
        explanation: 'Üç sabit eğim değeri elde ederiz: $p = 2, 1, -1$.',
      },
      {
        title: 'İntegral alma',
        math: 'y = 2x + c, \\qquad y = x + c, \\qquad y = -x + c',
        explanation: 'Her üç lineer aileyi birbiriyle çarparız.',
      },
    ],
    answerMath: '(y - 2x - c)(y - x - c)(y + x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-6',
    source: 'diff eq 26 27 5-6.pdf, s. 4 (Exercise 2)',
    problem: "Alıştırmayı çözün ($p = y'$, $|x| < |a|$):",
    problemMath: '(a^2 - x^2)p^3 + bx(a^2 - x^2)p^2 - p - bx = 0',
    steps: [
      {
        title: 'Çarpanların gruplandırılması',
        math: '(a^2 - x^2)p^2(p + bx) - (p + bx) = 0 \\implies (p + bx)\\bigl[(a^2 - x^2)p^2 - 1\\bigr] = 0',
        explanation: 'Buradan $p = -bx$ veya $p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}}$ elde edilir.',
      },
      {
        title: 'Her durumun integralinin alınması',
        math: "p = -bx \\implies y = -\\frac{b}{2}x^2 + c; \\qquad p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}} \\implies y = \\pm\\arcsin\\!\\left(\\frac{x}{a}\\right) + c",
        explanation: 'Temel integrali kullanırız: $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\frac{x}{a}$ ($a > 0$ için).',
      },
    ],
    answerMath:
      '\\left(y + \\frac{b}{2}x^2 - c\\right)\\!\\left(y - \\arcsin\\frac{x}{a} - c\\right)\\!\\left(y + \\arcsin\\frac{x}{a} - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-7',
    source: 'diff eq 26 27 5-6.pdf, s. 8',
    problem: "Denklemi çözün ($p = y'$ göre çarpanlara ayrılmış biçimde):",
    problemMath: "(y' - 1)\\bigl((y')^2 - 4y\\bigr) = 0",
    steps: [
      {
        title: 'Birinci çarpan ($p = 1$)',
        math: '\\frac{dy}{dx} = 1 \\implies y = x + c \\implies y - x - c = 0',
        explanation: 'Eğimi $1$ olan doğrular ailesi.',
      },
      {
        title: 'İkinci çarpan ($p^2 = 4y$, $y \\ge 0$)',
        math: '\\frac{dy}{dx} = \\pm 2\\sqrt{y} \\implies \\frac{dy}{\\sqrt{y}} = \\pm 2\\,dx \\implies 2\\sqrt{y} = \\pm 2(x + c) \\implies y = (x + c)^2',
        explanation: 'Ayrıca $y = 0$ değerinde ikinci çarpan sıfırlanır — bu bir tekil çözümdür.',
      },
    ],
    answerMath: '\\bigl(y - x - c\\bigr)\\bigl(y - (x + c)^2\\bigr) = 0, \\qquad y = 0 \\text{ (tekil)}',
  },
];

export const solvableForYExamples: WorkedExample[] = [
  {
    id: 'solvable-for-y-ex-1',
    source: 'diff eq 26 27 5-6.pdf, s. 6',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: "y = y' + \\ln y' \\quad (y' > 0)",
    steps: [
      {
        title: "$p = y'$ ile yazma ve $x$'e göre türev alma",
        math: 'y = p + \\ln p \\implies p = \\frac{dp}{dx} + \\frac{1}{p}\\frac{dp}{dx} = \\left(1 + \\frac{1}{p}\\right)\\frac{dp}{dx}',
        explanation: 'Solda $\\frac{dy}{dx} = p$, sağda zincir kuralıyla $x$\'e göre türev alırız.',
      },
      {
        title: '$x$ ve $p$ değişkenlerinin ayrılması',
        math: 'dx = \\left(\\frac{1}{p} + \\frac{1}{p^2}\\right)dp',
        explanation: 'Her iki tarafı $p > 0$ ile bölüp $dx$ ile çarparız.',
      },
      {
        title: '$p$\'ye göre integral alma',
        math: 'x = \\ln p - \\frac{1}{p} + C',
        explanation: '$x$ değişkenini $p$ parametresi cinsinden açık biçimde elde ettik.',
      },
      {
        title: 'Parametrik çözüm',
        math: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\quad (p > 0)',
        explanation: '$p$ parametresini temel fonksiyonlarla $x$ cinsinden çekemediğimiz için yanıtı parametrik biçimde yazarız.',
      },
    ],
    answerMath: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\; (p > 0)',
  },
  {
    id: 'solvable-for-y-ex-2',
    source: 'diff eq 26 27 5-6.pdf, s. 5',
    problem: 'Denklemi çözün ($y$ için çözülebilir):',
    problemMath: "(y')^3 + y' - y = 0",
    steps: [
      {
        title: '$y$\'nin ifade edilmesi ve $x$\'e göre türev alınması',
        math: 'y = p^3 + p \\implies p = (3p^2 + 1)\\frac{dp}{dx}',
        explanation: '$p = 0$ durumunda sabit (tekil) $y = 0$ çözümünü elde ederiz.',
      },
      {
        title: 'Değişkenleri ayırma ve integral alma',
        math: 'dx = \\left(3p + \\frac{1}{p}\\right)dp \\implies x = \\frac{3}{2}p^2 + \\ln|p| + C',
        explanation: '$p \\neq 0$ ile bölüp $p$\'ye göre integral alırız.',
      },
    ],
    answerMath:
      '\\begin{cases} x = \\frac{3}{2}p^2 + \\ln|p| + C \\\\ y = p^3 + p \\end{cases} \\; (p \\neq 0), \\qquad y = 0',
  },
  {
    id: 'solvable-for-y-ex-3',
    source: 'diff eq 26 27 5-6.pdf, s. 7',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: "y = x^2 y' + 1",
    steps: [
      {
        title: '1. yöntem — $x$\'e göre türev alma ($y = x^2 p + 1$)',
        math: "p = 2xp + x^2\\frac{dp}{dx} \\implies \\frac{dp}{p} = \\frac{1 - 2x}{x^2}\\,dx = \\left(\\frac{1}{x^2} - \\frac{2}{x}\\right)dx",
        explanation: '$p = 0$ durumunda $y = 1$ elde edilir. $p \\neq 0$ için integral alırız: $\\ln|p| = -\\frac{1}{x} - 2\\ln|x| + C_1 \\implies p = \\frac{C}{x^2} e^{-1/x}$.',
      },
      {
        title: '$p$\'nin $y = x^2 p + 1$ içine geri yerleştirilmesi',
        math: 'y = x^2 \\cdot \\frac{C}{x^2} e^{-1/x} + 1 = 1 + C e^{-1/x}',
        explanation: '$y = 1$ durumu $C = 0$ ile kapsanır.',
      },
    ],
    answerMath: 'y = 1 + C e^{-1/x}',
    note: 'Hızlı kontrol: bu denklem $\\frac{dy}{y - 1} = \\frac{dx}{x^2}$ biçiminde doğrudan değişkenlerine ayırılarak da çözülür.',
  },
];

export const solvableForXExamples: WorkedExample[] = [
  {
    id: 'solvable-for-x-ex-1',
    source: 'diff eq 26 27 5-6.pdf, s. 11',
    problem: 'Diferansiyel denklemi çözün:',
    problemMath: 'x = 1 + p^2, \\qquad p = \\frac{dy}{dx}',
    steps: [
      {
        title: '$y$\'ye göre türev alma',
        math: '\\frac{dx}{dy} = 2p\\frac{dp}{dy} \\implies \\frac{1}{p} = 2p\\frac{dp}{dy}',
        explanation: '$\\frac{dx}{dy}$ yerine $\\frac{1}{p}$ yazarız.',
      },
      {
        title: 'Değişkenleri ayırma ve integral alma',
        math: 'dy = 2p^2\\,dp \\implies y = \\frac{2}{3}p^3 + C',
        explanation: 'Her iki tarafı $p\\,dy$ ile çarpıp integral alırız.',
      },
      {
        title: '$p$ parametresinin yok edilmesi',
        math: 'p^2 = x - 1 \\implies (y - C)^2 = \\frac{4}{9}p^6 = \\frac{4}{9}(x - 1)^3',
        explanation:
          "$y - C = \\frac{2}{3}p^3$ eşitliğinin karesini alır ve $p^2 = x - 1$ yerine koyarız.",
      },
    ],
    answerMath: '(y - C)^2 = \\frac{4}{9}(x - 1)^3',
  },
  {
    id: 'solvable-for-x-ex-2',
    source: 'diff eq 26 27 5-6.pdf, s. 9',
    problem: 'Denklemi çözün ($x$ için çözülebilir):',
    problemMath: 'y = 2px + y^2 p^3',
    steps: [
      {
        title: '$x$\'in ifade edilmesi ve $y$\'ye göre türev alınması',
        math: 'x = \\frac{y}{2p} - \\frac{y^2 p^2}{2} \\implies \\frac{1}{p} = \\frac{1}{2p} - \\frac{y}{2p^2}\\frac{dp}{dy} - yp^2 - y^2 p\\frac{dp}{dy}',
        explanation: 'Terimleri toplarız: $\\frac{1}{2p} + yp^2 + \\left(\\frac{y}{2p^2} + y^2 p\\right)\\frac{dp}{dy} = 0$.',
      },
      {
        title: 'Ortak çarpan parantezine alma',
        math: '\\left(\\frac{1}{2p} + yp^2\\right)\\!\\left(1 + \\frac{y}{p}\\frac{dp}{dy}\\right) = 0',
        explanation: '$\\left(\\frac{1}{2p} + yp^2\\right)$ ortak çarpanını fark ederiz!',
      },
      {
        title: 'Genel çözüm ($p + y\\,dp/dy = 0$)',
        math: '\\frac{dp}{p} + \\frac{dy}{y} = 0 \\implies py = c \\implies p = \\frac{c}{y}',
        explanation: '$p = c/y$ ifadesini ilk denkleme yerleştiririz: $y = 2\\frac{c}{y}x + y^2\\frac{c^3}{y^3} \\implies y^2 = 2cx + c^3$.',
      },
      {
        title: 'Tekil çözüm (birinci parantez $= 0$)',
        math: 'yp^3 = -\\frac{1}{2} \\implies 2x = \\frac{y}{p} - y^2 p^2 = \\frac{3y}{2p} \\implies \\frac{27}{4}y^2 = -8x^3',
        explanation: '$yp^3 = -1/2$ ve $y = 2px - x \\implies y = \\frac{4}{3}px$? Kontrol edelim: $y = 2px + y^2 p^3 = 2px - \\frac{1}{2}y \\implies \\frac{3}{2}y = 2px \\implies p = \\frac{3y}{4x}$; $yp^3 = -\\frac{1}{2}$ içine koyarız: $y\\cdot\\frac{27y^3}{64x^3} = -\\frac{1}{2} \\implies 27y^4 + 32x^3 = 0$! Sağlama doğrudur.',
      },
    ],
    answerMath: 'y^2 = 2cx + c^3 \\text{ (genel)}, \\qquad 27y^4 + 32x^3 = 0 \\text{ (tekil)}',
  },
  {
    id: 'solvable-for-x-ex-3',
    source: 'diff eq 26 27 5-6.pdf, s. 10',
    problem: 'Diferansiyel denklemi çözün ($|p| > 1$):',
    problemMath: 'e^{p - x} = p^2 - 1',
    steps: [
      {
        title: '$x$\'in $p$ cinsinden ifade edilmesi',
        math: 'p - x = \\ln(p^2 - 1) \\implies x = p - \\ln(p^2 - 1)',
        explanation: 'Her iki tarafın logaritmasını alır ve $x$\'i çekeriz.',
      },
      {
        title: '$p$\'ye göre türev alma ve $dy = p\\,dx$ kullanma',
        math: '\\frac{dx}{dp} = 1 - \\frac{2p}{p^2 - 1} \\implies dy = p\\left(1 - \\frac{2p}{p^2 - 1}\\right)dp = \\left(p - 2 - \\frac{2}{p^2 - 1}\\right)dp',
        explanation: 'Denklem $y$ içermediğinden $y(p)$ doğrudan integral alarak bulunur!',
      },
      {
        title: '$p$\'ye göre integral alma',
        math: 'y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p - 1}{p + 1}\\right| + C',
        explanation: 'Hatırlatma: $\\int \\frac{2}{p^2 - 1}\\,dp = \\int\\left(\\frac{1}{p-1} - \\frac{1}{p+1}\\right)dp = \\ln\\left|\\frac{p-1}{p+1}\\right|$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = p - \\ln(p^2 - 1) \\\\ y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p-1}{p+1}\\right| + C \\end{cases} \\; (|p| > 1)',
  },
];

export const clairautExamples: WorkedExample[] = [
  {
    id: 'clairaut-ex-1',
    source: 'diff eq 26 27 5-6.pdf, s. 12 (Problem 1)',
    problem: 'Clairaut denkleminin genel ve tekil çözümlerini bulun:',
    problemMath: 'y = (x - a)p - p^2',
    steps: [
      {
        title: '$x$\'e göre türev alma',
        math: 'p = p + (x - a - 2p)\\frac{dp}{dx} \\implies (x - a - 2p)\\frac{dp}{dx} = 0',
        explanation: 'Parantezleri açar ve iki çarpanın çarpımı biçiminde yazarız.',
      },
      {
        title: 'Genel çözüm ($dp/dx = 0$)',
        math: 'p = c \\implies y = (x - a)c - c^2',
        explanation: 'İlk denklemde $p$ yerine keyfi $c$ sabitini yazarız.',
      },
      {
        title: 'Tekil çözüm ($x - a - 2p = 0$)',
        math: 'p = \\frac{x - a}{2} \\implies y = (x - a)\\frac{x-a}{2} - \\left(\\frac{x-a}{2}\\right)^2 = \\frac{(x - a)^2}{4}',
        explanation: 'İkinci çarpandan $p$\'yi çekip ilk denkleme yerleştiririz. Bu, doğrular ailesinin zarfı olan paraboldür.',
      },
    ],
    answerMath: 'y = (x - a)c - c^2 \\text{ (genel)}, \\qquad y = \\frac{(x - a)^2}{4} \\text{ (tekil)}',
  },
  {
    id: 'clairaut-ex-2',
    source: 'diff eq 26 27 5-6.pdf, s. 12 (Problem 2)',
    problem: 'Clairaut denkleminin genel ve tekil çözümlerini bulun:',
    problemMath: 'y = px + \\frac{ap}{(1 + p^2)^{1/2}}',
    steps: [
      {
        title: 'Genel çözüm',
        math: 'p = c \\implies y = cx + \\frac{ac}{\\sqrt{1 + c^2}}',
        explanation: 'Denklem $f(p) = \\frac{ap}{\\sqrt{1+p^2}}$ olmak üzere $y = px + f(p)$ Clairaut biçimindedir; bu yüzden doğrudan $p$ yerine $c$ yazarız.',
      },
      {
        title: 'Tekil çözüm koşulu $x + f\'(p) = 0$',
        math: "f'(p) = \\frac{a}{(1 + p^2)^{3/2}} \\implies x = -\\frac{a}{(1 + p^2)^{3/2}}",
        explanation: '$x$ ifadesini $y$ için başlangıç denklemine geri yerleştiririz:',
      },
      {
        title: '$y$\'nin hesaplanması ve $p$\'nin yok edilmesi (astroid)',
        math: 'y = \\frac{-ap}{(1+p^2)^{3/2}} + \\frac{ap(1+p^2)}{(1+p^2)^{3/2}} = \\frac{ap^3}{(1 + p^2)^{3/2}}',
        explanation: '$x$ ve $y$\'nin $2/3$ kuvvetlerini alıp toplarız: $x^{2/3} + y^{2/3} = a^{2/3}\\frac{1 + p^2}{1 + p^2} = a^{2/3}$!',
      },
    ],
    answerMath:
      'y = cx + \\frac{ac}{\\sqrt{1 + c^2}} \\text{ (genel)}, \\qquad x^{2/3} + y^{2/3} = a^{2/3} \\text{ (tekil)}',
  },
];

export const lagrangeExamples: WorkedExample[] = [
  {
    id: 'lagrange-ex-1',
    source: 'diff eq 26 27 5-6.pdf, s. 12 formülü için açıklayıcı örnek',
    problem: 'Lagrange denklemini çözün:',
    problemMath: 'y = 2xp + p^2',
    steps: [
      {
        title: '$x$\'e göre türev alma',
        math: 'p = 2p + (2x + 2p)\\frac{dp}{dx} \\implies -p = (2x + 2p)\\frac{dp}{dx}',
        explanation: 'Burada $f(p) = 2p$, $g(p) = p^2$. Tekil kök $p - 2p = 0 \\implies p = 0$, $y = 0$ doğrusunu verir.',
      },
      {
        title: '$x(p)$ için lineer denkleme geçiş',
        math: '\\frac{dx}{dp} + \\frac{2}{p}x = -2',
        explanation: '$-p\\frac{dp}{dx}$ ($p \\neq 0$ için) ile bölüp $x$ içeren terimi sola taşırız.',
      },
      {
        title: '$\\lambda(p)$ integrasyon çarpanı',
        math: "\\lambda(p) = e^{\\int \\frac{2}{p}\\,dp} = p^2 \\implies (p^2 x)' = -2p^2 \\implies p^2 x = -\\frac{2}{3}p^3 + C",
        explanation: '$p^2$ ile çarpıp $p$\'ye göre integral alırız.',
      },
      {
        title: '$x(p)$ ve $y(p)$ ifadelerinin bulunması',
        math: 'x = -\\frac{2}{3}p + \\frac{C}{p^2}, \\qquad y = 2p\\left(-\\frac{2}{3}p + \\frac{C}{p^2}\\right) + p^2 = -\\frac{1}{3}p^2 + \\frac{2C}{p}',
        explanation: 'Bulunan $x(p)$ ifadesini ilk $y = 2xp + p^2$ denklemine yerleştiririz.',
      },
    ],
    answerMath:
      '\\begin{cases} x = -\\frac{2}{3}p + \\frac{C}{p^2} \\\\ y = -\\frac{1}{3}p^2 + \\frac{2C}{p} \\end{cases} \\quad \\text{ve } y = 0',
  },
];
