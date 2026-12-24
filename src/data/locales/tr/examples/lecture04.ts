import type { WorkedExample } from '../../../../types/course';

export const bernoulliExamples: WorkedExample[] = [
  {
    id: 'bernoulli-ex-1',
    source: 'diff eq 26 27 4.pdf, s. 1',
    problem: 'Bernoulli diferansiyel denklemini çözün:',
    problemMath: '\\frac{dy}{dx} + y = xy^3',
    steps: [
      {
        title: '$y^3$ ile bölme ve dönüşüm',
        math: "y^{-3}y' + y^{-2} = x, \\qquad z = y^{1-3} = y^{-2}, \\quad z' = -2y^{-3}y'",
        explanation:
          'Burada $n = 3$. $y = 0$ değerinin ayrı bir çözüm olduğuna dikkat ederiz. $y^3$ ile bölüp $z = y^{-2}$ tanımlarız.',
      },
      {
        title: '$z$\'ye göre lineer denklem',
        math: "-\\frac{1}{2}z' + z = x \\implies z' - 2z = -2x",
        explanation: "$z' + p(x)z = q(x)$ standart biçimini elde etmek için denklemi $-2$ ile çarparız.",
      },
      {
        title: 'İntegrasyon çarpanı ve integral alma',
        math: "\\lambda = e^{\\int -2\\,dx} = e^{-2x} \\implies (z e^{-2x})' = -2x e^{-2x}",
        explanation: 'Sağ tarafın kısmi integrasyonu: $\\int (-2x)e^{-2x}\\,dx = xe^{-2x} + \\frac{1}{2}e^{-2x} + C$.',
      },
      {
        title: '$z$\'nin ifade edilmesi ve geri dönüşüm',
        math: 'z e^{-2x} = \\left(x + \\frac{1}{2}\\right)e^{-2x} + C \\implies y^{-2} = x + \\frac{1}{2} + Ce^{2x}',
        explanation: 'Her iki tarafı $e^{2x}$ ile çarpar ve $z = y^{-2}$ yerine koyarız.',
      },
    ],
    answerMath: '\\frac{1}{y^2} = x + \\frac{1}{2} + Ce^{2x}, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-2',
    source: 'diff eq 26 27 4.pdf, s. 2 (Example 1)',
    problem: 'Bernoulli denklemini çözün:',
    problemMath: "3y^2 y' + y^3 = e^{-x}",
    steps: [
      {
        title: 'Doğrudan $z = y^3$ dönüşümü',
        math: "z = y^3 \\implies z' = 3y^2 y' \\implies z' + z = e^{-x}",
        explanation: 'Burada $y^2$ ile bölmeye bile gerek yoktur — $3y^2 y\'$ doğrudan $y^3$ ifadesinin türevidir!',
      },
      {
        title: 'İntegrasyon çarpanı ve integral alma',
        math: "\\lambda = e^x \\implies (e^x z)' = 1 \\implies e^x z = x + C",
        explanation: '$e^x$ ile çarparız: sağ taraf $e^x e^{-x} = 1$ olur.',
      },
      {
        title: 'Geri dönüşüm',
        math: 'y^3 = (x + C)e^{-x}',
        explanation: '$e^x$ ile bölüp $z = y^3$ ifadesine döneriz.',
      },
    ],
    answerMath: 'y^3 = (x + C)e^{-x}',
  },
  {
    id: 'bernoulli-ex-3',
    source: 'diff eq 26 27 4.pdf, s. 2 (Example 2)',
    problem: 'Bernoulli denklemini çözün:',
    problemMath: "x\\frac{dy}{dx} + y = -2x^6 y^4",
    steps: [
      {
        title: '$xy^4$ ile bölme ve $z = y^{-3}$ dönüşümü',
        math: "y^{-4}y' + \\frac{1}{x}y^{-3} = -2x^5, \\qquad z = y^{-3}, \\quad z' = -3y^{-4}y'",
        explanation: 'Aşikar $y = 0$ çözümünü ayrıca belirtiriz. $-3$ ile çarparız: $z\' - \\frac{3}{x}z = 6x^5$.',
      },
      {
        title: '$\\lambda(x)$ integrasyon çarpanı',
        math: "\\lambda = e^{\\int -\\frac{3}{x}\\,dx} = x^{-3} \\implies (x^{-3} z)' = 6x^2 \\implies x^{-3} z = 2x^3 + C",
        explanation: 'Denklemi $x^{-3}$ ile çarpıp integral alırız.',
      },
      {
        title: 'Geri dönüşüm',
        math: 'z = 2x^6 + C x^3 \\implies \\frac{1}{y^3} = 2x^6 + C x^3',
        explanation: '$y$ değişkenine geri döneriz.',
      },
    ],
    answerMath: '\\frac{1}{y^3} = 2x^6 + C x^3, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-4',
    source: 'diff eq 26 27 4.pdf, s. 3 (Example)',
    problem: 'Bernoulli denklemini çözün ($a \\in \\mathbb{R}$):',
    problemMath: "(1 - x^2)y' - xy = axy^2 \\quad (a \\in \\mathbb{R})",
    steps: [
      {
        title: '$(1 - x^2)y^2$ ile bölme ve $z = y^{-1}$ dönüşümü',
        math: "y^{-2}y' - \\frac{x}{1 - x^2}y^{-1} = \\frac{ax}{1 - x^2}, \\qquad z = \\frac{1}{y}, \\quad z' = -y^{-2}y'",
        explanation: '$y = 0$ çözümünü not ederiz. Lineer denklem: $z\' + \\frac{x}{1 - x^2}z = -\\frac{ax}{1 - x^2}$.',
      },
      {
        title: '$\\lambda(x)$ integrasyon çarpanı',
        math: "\\lambda = e^{\\int \\frac{x}{1-x^2}\\,dx} = e^{-\\frac{1}{2}\\ln|1-x^2|} = \\frac{1}{\\sqrt{|1 - x^2|}}",
        explanation: 'Denklem $(\\lambda z)\' = -\\frac{ax}{(1-x^2)\\sqrt{|1-x^2|}}$ biçimine dönüşür.',
      },
      {
        title: 'İntegral alma ($|x| < 1$ için daha kullanışlıdır)',
        math: "\\left(\\frac{z}{\\sqrt{1-x^2}}\\right)' = \\frac{-ax}{(1-x^2)^{3/2}} \\implies \\frac{z}{\\sqrt{1-x^2}} = -\\frac{a}{\\sqrt{1-x^2}} + C",
        explanation: 'Kontrol: $\\frac{d}{dx}\\left(-a(1-x^2)^{-1/2}\\right) = -ax(1-x^2)^{-3/2}$. $\\sqrt{1-x^2}$ ile çarparız.',
      },
    ],
    answerMath: '\\frac{1}{y} = -a + C\\sqrt{1 - x^2}, \\qquad y = 0 \\quad (|x| < 1)',
    note: '$|x| > 1$ için benzer şekilde $\\frac{1}{y} = -a + C\\sqrt{x^2 - 1}$ elde edilir.',
  },
  {
    id: 'bernoulli-ex-5',
    source: 'diff eq 26 27 4.pdf, s. 3 (Exercise 1)',
    problem: 'Alıştırmayı çözün:',
    problemMath: "xy' = 2(y - \\sqrt{xy})",
    steps: [
      {
        title: 'Bernoulli biçimine getirme ($x > 0, y \\ge 0$)',
        math: "y' - \\frac{2}{x}y = -\\frac{2}{\\sqrt{x}}y^{1/2}",
        explanation: 'Burada $n = \\frac{1}{2}$. Aşikar $y = 0$ çözümü de denklemi sağlar.',
      },
      {
        title: '$z = y^{1 - 1/2} = \\sqrt{y}$ dönüşümü',
        math: "z' = \\frac{1}{2}y^{-1/2}y' \\implies z' - \\frac{1}{x}z = -\\frac{1}{\\sqrt{x}}",
        explanation: 'Her iki tarafı $\\frac{1}{2}y^{-1/2}$ ile çarparız.',
      },
      {
        title: 'İntegrasyon çarpanı ve integral alma',
        math: "\\lambda = \\frac{1}{x} \\implies \\left(\\frac{z}{x}\\right)' = -x^{-3/2} \\implies \\frac{z}{x} = 2x^{-1/2} + C",
        explanation: '$x$ ile çarpıp $z = \\sqrt{y}$ ifadesine geri döneriz.',
      },
    ],
    answerMath: '\\sqrt{y} = 2\\sqrt{x} + C x, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-6',
    source: 'diff eq 26 27 4.pdf, s. 3 (Exercise 2)',
    problem: 'Alıştırmayı çözün ($x(y)$\'ye göre Bernoulli):',
    problemMath: '2y\\,dx + x(x^2 \\ln y - 1)\\,dy = 0',
    steps: [
      {
        title: '$\\frac{dx}{dy}$ türevine geçiş',
        math: '2y\\frac{dx}{dy} - x = -x^3 \\ln y \\implies \\frac{dx}{dy} - \\frac{1}{2y}x = -\\frac{\\ln y}{2y}x^3',
        explanation: 'Denklem, $n = 3$ olan $x(y)$ fonksiyonuna göre bir Bernoulli denklemidir! (Ayrıca $x = 0$ da çözümdür.)',
      },
      {
        title: '$z = x^{-2}$ dönüşümü',
        math: "z' = -2x^{-3}\\frac{dx}{dy} \\implies \\frac{dz}{dy} + \\frac{1}{y}z = \\frac{\\ln y}{y}",
        explanation: '$-2x^{-3}$ ile çarpıp $z(y)$ için lineer bir diferansiyel denklem elde ettik.',
      },
      {
        title: '$\\lambda(y) = y$ integrasyon çarpanı',
        math: "(yz)' = \\ln y \\implies yz = y\\ln y - y + C \\implies \\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}",
        explanation: 'Hatırlatma: $\\int \\ln y\\,dy = y\\ln y - y$.',
      },
    ],
    answerMath: '\\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}, \\qquad x = 0',
  },
];

export const riccatiExamples: WorkedExample[] = [
  {
    id: 'riccati-ex-1',
    source: 'diff eq 26 27 4.pdf, s. 5',
    problem: '$y_1 = \\frac{2}{x}$ özel çözümünü bilerek Riccati denklemini çözün:',
    problemMath: "y' + y^2 + \\frac{1}{x}y - \\frac{4}{x^2} = 0, \\qquad y_1 = \\frac{2}{x}",
    steps: [
      {
        title: 'Dönüşüm ve türev',
        math: "y = \\frac{2}{x} + \\frac{1}{u}, \\qquad y' = -\\frac{2}{x^2} - \\frac{u'}{u^2}",
        explanation: '$y$ ifadesini ve türevini denklemde yerine koyarız.',
      },
      {
        title: 'Yerine koyma ve $u$ içermeyen terimlerin sadeleşmesi',
        math: "\\left(-\\frac{2}{x^2} - \\frac{u'}{u^2}\\right) + \\left(\\frac{4}{x^2} + \\frac{4}{xu} + \\frac{1}{u^2}\\right) + \\left(\\frac{2}{x^2} + \\frac{1}{xu}\\right) - \\frac{4}{x^2} = 0",
        explanation:
          "$x^{-2}$ terimlerini kontrol edelim: $-2 + 4 + 2 - 4 = 0$ — sadeleştiler! Geriye $-\\frac{u'}{u^2} + \\frac{5}{xu} + \\frac{1}{u^2} = 0$ kalır.",
      },
      {
        title: '$u$\'ya göre lineer denkleme indirgeme',
        math: "u' - \\frac{5}{x}u = 1",
        explanation: 'Denklemin her iki tarafını $-u^2$ ile çarparız.',
      },
      {
        title: 'Lineer denklemin çözümü',
        math: "\\lambda = e^{\\int -\\frac{5}{x}\\,dx} = x^{-5} \\implies (x^{-5}u)' = x^{-5} \\implies x^{-5}u = -\\frac{x^{-4}}{4} + C",
        explanation: 'Buradan $u = Cx^5 - \\frac{x}{4} = \\frac{C_1 x^5 - x}{4}$ elde edilir ($C_1 = 4C$).',
      },
      {
        title: 'Geri dönüşüm',
        math: 'y = \\frac{2}{x} + \\frac{1}{u} = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
        explanation: 'Bulunan $u(x)$ ifadesini $y = y_1 + \\frac{1}{u}$ formülüne geri yerleştiririz.',
      },
    ],
    answerMath: 'y = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
  },
  {
    id: 'riccati-ex-2',
    source: 'diff eq 26 27 4.pdf, s. 4',
    problem: '$y_1 = 1$ özel çözümünü bilerek Riccati denklemini çözün:',
    problemMath: "\\frac{dy}{dx} = (1 - x)y^2 + (2x - 1)y - x, \\qquad y_1 = 1",
    steps: [
      {
        title: '$y = 1 + \\frac{1}{u}$ dönüşümü',
        math: "y' = -\\frac{u'}{u^2}, \\qquad -\\frac{u'}{u^2} = (1-x)\\!\\left(1 + \\frac{2}{u} + \\frac{1}{u^2}\\right) + (2x-1)\\!\\left(1 + \\frac{1}{u}\\right) - x",
        explanation: 'Sabit terimler: $(1-x) + (2x-1) - x = 0$ — sadeleştiler!',
      },
      {
        title: '$u$ için lineer denkleme indirgeme',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u} + \\frac{1 - x}{u^2} \\implies u' + u = x - 1",
        explanation: 'Her iki tarafı $-u^2$ ile çarparız ($1/u$ katsayısı kontrolü: $2 - 2x + 2x - 1 = 1$).',
      },
      {
        title: 'Lineer denklemin çözümü',
        math: "\\lambda = e^x \\implies (e^x u)' = (x - 1)e^x \\implies e^x u = (x - 2)e^x + C \\implies u = x - 2 + Ce^{-x}",
        explanation: 'Kısmi integrasyon: $\\int (x-1)e^x\\,dx = (x-1)e^x - e^x = (x-2)e^x$.',
      },
    ],
    answerMath: 'y = 1 + \\frac{1}{x - 2 + C e^{-x}}',
  },
  {
    id: 'riccati-ex-3',
    source: 'diff eq 26 27 4.pdf, s. 6 (Example)',
    problem: '$y_1 = x$ özel çözümünü bilerek Riccati denklemini çözün:',
    problemMath: "y' + 2xy = 1 + x^2 + y^2, \\qquad y_1 = x",
    steps: [
      {
        title: '$y = x + \\frac{1}{u}$ dönüşümü',
        math: "\\left(1 - \\frac{u'}{u^2}\\right) + 2x\\!\\left(x + \\frac{1}{u}\\right) = 1 + x^2 + \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right)",
        explanation: '$u$ içermeyen tüm terimler ($1 + 2x^2 = 1 + 2x^2$) ve hatta $\\frac{2x}{u}$ terimleri birbirini götürür!',
      },
      {
        title: '$u$ için denklem',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u^2} \\implies u' = -1 \\implies u = C - x",
        explanation: '$-u^2$ ile çarpıp hemen integral alırız.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{C - x}',
  },
  {
    id: 'riccati-ex-4',
    source: 'diff eq 26 27 4.pdf, s. 6 (Exercise 1)',
    problem: 'Alıştırmayı çözün (basit bir $y_1$ özel çözümü bulun):',
    problemMath: "xy' - y^2 + (2x + 1)y = x^2 + 2x",
    steps: [
      {
        title: '$y_1 = x$ özel çözümünün seçilmesi',
        math: 'x(1) - x^2 + (2x + 1)x = x - x^2 + 2x^2 + x = x^2 + 2x',
        explanation: '$y_1 = x$ doğrusal fonksiyonu denklemi tam olarak sağlar!',
      },
      {
        title: '$y = x + \\frac{1}{u}$ dönüşümü',
        math: "x\\!\\left(1 - \\frac{u'}{u^2}\\right) - \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right) + (2x+1)\\!\\left(x + \\frac{1}{u}\\right) = x^2 + 2x",
        explanation: "Sadeleştirmelerden sonra $-\\frac{xu'}{u^2} + \\frac{1}{u} - \\frac{1}{u^2} = 0$, yani $xu' - u = -1$ elde edilir.",
      },
      {
        title: '$u$ için lineer denklemin çözümü',
        math: "u' - \\frac{1}{x}u = -\\frac{1}{x} \\implies \\left(\\frac{u}{x}\\right)' = -\\frac{1}{x^2} \\implies \\frac{u}{x} = \\frac{1}{x} + C \\implies u = 1 + Cx",
        explanation: 'Çarpan $\\lambda = \\frac{1}{x}$. $y = x + \\frac{1}{u}$ ifadesine geri yerleştiririz.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{1 + Cx}',
  },
  {
    id: 'riccati-ex-5',
    source: 'diff eq 26 27 4.pdf, s. 6 (Exercise 2)',
    problem: 'Alıştırmayı çözün (bir $y_1$ özel çözümü bulun):',
    problemMath: "e^{-x}\\frac{dy}{dx} + y^2 - 2ye^x = 1 - e^{2x}",
    steps: [
      {
        title: '$y_1 = e^x$ özel çözümünün seçilmesi',
        math: 'e^{-x}(e^x) + e^{2x} - 2e^{2x} = 1 - e^{2x}',
        explanation: '$y_1 = e^x$ fonksiyonu denklemi sağlar.',
      },
      {
        title: '$y = e^x + \\frac{1}{u}$ dönüşümü',
        math: "e^{-x}\\!\\left(e^x - \\frac{u'}{u^2}\\right) + \\left(e^{2x} + \\frac{2e^x}{u} + \\frac{1}{u^2}\\right) - 2e^x\\!\\left(e^x + \\frac{1}{u}\\right) = 1 - e^{2x}",
        explanation: "Hem $u$ içermeyen terimler hem de $\\frac{2e^x}{u}$ terimleri sadeleşir! Geriye $-\\frac{e^{-x}u'}{u^2} + \\frac{1}{u^2} = 0$ kalır.",
      },
      {
        title: '$u$\'ya göre integral alma',
        math: "u' = e^x \\implies u = e^x + C",
        explanation: '$u(x)$ ifadesini $y = e^x + \\frac{1}{u}$ içine yerleştiririz.',
      },
    ],
    answerMath: 'y = e^x + \\frac{1}{e^x + C}',
  },
];

export const applicationsExamples: WorkedExample[] = [
  {
    id: 'applications-ex-1',
    source: 'diff eq 26 27 4.pdf, s. 9 (Example 1)',
    problem:
      'Sıcaklığı $80^\\circ F$ olan bir cisim $t = 0$ anında sıcaklığı sabit $50^\\circ F$ olan bir ortama konuluyor. $5$ dakika sonra cismin sıcaklığı $70^\\circ F$ değerine düşüyor. Bulun: (a) $10$ dakika sonraki sıcaklığı; (b) sıcaklığın $60^\\circ F$ olacağı süreyi.',
    problemMath: '\\frac{dT}{dt} = -k(T - 50), \\quad T(0)=80, \\quad T(5)=70',
    steps: [
      {
        title: 'Soğuma yasasının genel çözümü',
        math: '\\frac{dT}{T - 50} = -k\\,dt \\implies T(t) = 50 + C e^{-kt}',
        explanation: 'Değişkenleri ayırıp integral alırız. Burada $T_m = 50^\\circ F$.',
      },
      {
        title: '$T(0) = 80$ başlangıç koşulundan $C$\'nin bulunması',
        math: '80 = 50 + C e^0 \\implies C = 30 \\implies T(t) = 50 + 30 e^{-kt}',
        explanation: '$t = 0$ yerine koyduğumuzda $C = 30$ bulunur.',
      },
      {
        title: '$T(5) = 70$ koşulundan $e^{-5k}$ ve $k$\'nin bulunması',
        math: '70 = 50 + 30 e^{-5k} \\implies e^{-5k} = \\frac{2}{3} \\implies k = \\frac{1}{5}\\ln\\frac{3}{2}',
        explanation: 'İkinci koşuldan doğrudan $e^{-5k} = \\frac{2}{3}$ kesin değerini buluruz.',
      },
      {
        title: '(a) şıkkının yanıtı: $T(10)$',
        math: 'T(10) = 50 + 30\\left(e^{-5k}\\right)^2 = 50 + 30\\cdot\\frac{4}{9} = 50 + \\frac{40}{3} = 63.\\overline{3}^\\circ F',
        explanation: 'Yuvarlama hatası olmadan $(e^{-5k})^2 = e^{-10k}$ eşitliğini kullanırız.',
      },
      {
        title: '(b) şıkkının yanıtı: $T = 60^\\circ F$ olduğunda süre',
        math: '60 = 50 + 30 e^{-kt} \\implies e^{-kt} = \\frac{1}{3} \\implies t = \\frac{\\ln 3}{k} = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ dk}',
        explanation: 'Her iki tarafın logaritmasını alıp $k$ değerini yerine koyarız.',
      },
    ],
    answerMath:
      '\\text{(a) } T(10) = \\frac{190}{3}^\\circ F \\approx 63.3^\\circ F, \\qquad \\text{(b) } t = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ dk}',
  },
  {
    id: 'applications-ex-2',
    source: 'diff eq 26 27 4.pdf, s. 10 (Example 2)',
    problem:
      'Bir fincan kahvenin başlangıç sıcaklığı $150^\\circ F$\'dir. $1$ dakika sonra sıcaklığı $135^\\circ F$ olur. Oda sıcaklığı $70^\\circ F$\'dir. Bulun: (a) $t$ dakika sonraki kahve sıcaklığını; (b) kahvenin $75^\\circ F$ sıcaklığına kaç dakika sonra soğuyacağını.',
    problemMath: '\\frac{dT}{dt} = -k(T - 70), \\quad T(0)=150, \\quad T(1)=135',
    steps: [
      {
        title: 'Model ve $C$ sabiti',
        math: 'T(t) = 70 + C e^{-kt}, \\qquad T(0) = 150 \\implies C = 80',
        explanation: 'Burada $T_m = 70^\\circ F$, dolayısıyla $T(t) = 70 + 80 e^{-kt}$.',
      },
      {
        title: '$T(1) = 135$ koşulundan $e^{-k}$ bulunması',
        math: '135 = 70 + 80 e^{-k} \\implies e^{-k} = \\frac{65}{80} = \\frac{13}{16} \\implies k = \\ln\\frac{16}{13} \\approx 0.2076',
        explanation: 'Buradan (a) şıkkının kesin formülü elde edilir.',
      },
      {
        title: '$75^\\circ F$ sıcaklığına soğuma süresi ((b) şıkkı)',
        math: '75 = 70 + 80\\left(\\frac{13}{16}\\right)^t \\implies \\left(\\frac{13}{16}\\right)^t = \\frac{1}{16} \\implies t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ dk}',
        explanation: 'Her iki tarafın logaritmasını alırız.',
      },
    ],
    answerMath:
      '\\text{(a) } T(t) = 70 + 80\\left(\\frac{13}{16}\\right)^t, \\qquad \\text{(b) } t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ dk}',
  },
  {
    id: 'applications-ex-3',
    source: 'diff eq 26 27 4.pdf, s. 11 (Growth & Decay — Example 1)',
    problem:
      'Bir bakteri kültürü mevcut miktarıyla orantılı bir hızda büyümektedir. $1$ saat sonra $1000$ bakteri, $4$ saat sonra $3000$ bakteri gözlemlenir. Bulun: (a) $t$ anındaki bakteri sayısını; (b) $t = 0$ anındaki başlangıç sayısını.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(1) = 1000, \\quad N(4) = 3000',
    steps: [
      {
        title: 'Genel çözüm',
        math: 'N(t) = N_0 e^{kt}',
        explanation: '$t = 1$ ve $t = 4$ için denklemleri yazarız: $N_0 e^k = 1000$, $N_0 e^{4k} = 3000$.',
      },
      {
        title: '$k$ değerini bulmak için denklemlerin bölünmesi',
        math: '\\frac{N_0 e^{4k}}{N_0 e^k} = e^{3k} = 3 \\implies e^k = 3^{1/3}, \\quad k = \\frac{\\ln 3}{3} \\approx 0.3662',
        explanation: '$e^{kt} = 3^{t/3}$ eşitliğini kullanmak pratiktir.',
      },
      {
        title: '$N_0$ bulunması ve $N(t)$ formülü',
        math: 'N_0 \\cdot 3^{1/3} = 1000 \\implies N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
        explanation: '$N_0$ değerini $N(t) = N_0 \\cdot 3^{t/3}$ içine yerleştiririz.',
      },
    ],
    answerMath:
      '\\text{(a) } N(t) = 1000\\cdot 3^{(t-1)/3} \\approx 693\\, e^{0.3662 t}, \\qquad \\text{(b) } N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
  },
  {
    id: 'applications-ex-4',
    source: 'diff eq 26 27 4.pdf, s. 12 (Growth & Decay — Example 2)',
    problem:
      'Bir ülkenin nüfusu mevcut büyüklüğüyle orantılı olarak artmaktadır. $2$ yılda iki katına çıkmış ve $3$ yıl sonra $20\\,000$ kişi olmuştur. Başlangıç nüfusunu tahmin edin.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(2) = 2N_0, \\quad N(3) = 20\\,000',
    steps: [
      {
        title: 'İki katına çıkma koşulundan $e^k$ bulunması',
        math: 'N_0 e^{2k} = 2N_0 \\implies e^{2k} = 2 \\implies e^k = \\sqrt{2} = 2^{1/2}',
        explanation: '$N_0 > 0$ ile sadeleştiririz. $N(t) = N_0 \\cdot 2^{t/2}$ elde edilir.',
      },
      {
        title: '$N(3) = 20\\,000$ koşulundan $N_0$ bulunması',
        math: 'N_0 \\cdot 2^{3/2} = 20\\,000 \\implies N_0 = \\frac{20\\,000}{2\\sqrt{2}} = 5000\\sqrt{2} \\approx 7071',
        explanation: '$N_0$ değerini çekip sayısal olarak hesaplarız.',
      },
    ],
    answerMath: 'N_0 = 5000\\sqrt{2} \\approx 7071 \\text{ kişi}',
  },
];
