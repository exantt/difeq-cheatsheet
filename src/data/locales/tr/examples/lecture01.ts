import type { WorkedExample } from '../../../../types/course';

export const classificationExamples: WorkedExample[] = [
  {
    id: 'classification-ex-1',
    source: 'diff eq 26 27 1.pdf, s. 3 ve 6',
    problem:
      'Bölüm A: denklemin mertebesini ve derecesini belirleyin. Bölüm B: türevin karesini içeren denklem için genel, özel ve tekil çözümleri belirtin.',
    problemMath:
      "(y'')^{2/3} = 1 + y' \\qquad \\text{ve} \\qquad \\left(\\frac{dy}{dx}\\right)^2 - 4y = 0",
    steps: [
      {
        title: 'Mertebe ve derecenin belirlenmesi (bölüm A)',
        math: "(y'')^2 = (1 + y')^3",
        explanation:
          "Kesirli üsten kurtulmak için $(y'')^{2/3} = 1 + y'$ denkleminin her iki tarafının küpünü alalım. Denklem türevlere göre polinom hâline geldi. En yüksek mertebeli türev $y''$ (mertebe $2$) ve onun üssü $2$'dir (derece $2$).",
      },
      {
        title: 'Genel ve özel çözümlerin doğrulanması (bölüm B)',
        math: "f(x) = (x+c)^2 \\implies f'(x) = 2(x+c) \\implies 4(x+c)^2 - 4(x+c)^2 = 0",
        explanation:
          'Denklem birinci mertebedendir ve $f(x) = (x+c)^2$ fonksiyonu bir keyfi sabit $c$ içerir; dolayısıyla bu genel çözümdür. $c = 1$ veya $c = 2$ yerine konulduğunda $f_1(x) = (x+1)^2$ ve $f_2(x) = (x+2)^2$ özel çözümleri elde edilir.',
      },
      {
        title: 'Tekil çözümün bulunması (bölüm B)',
        math: "g(x) \\equiv 0 \\implies g'(x) = 0 \\implies 0^2 - 4 \\cdot 0 = 0",
        explanation:
          'Özdeş sıfır fonksiyonu denklemi sağlar, ancak hiçbir sonlu $c$ değeri için $(x+c)^2$ ifadesi tüm $x$ değerleri için $0$ olmaz. Dolayısıyla $y = 0$ bir tekil çözümdür.',
      },
    ],
    answerMath:
      "\\text{A: mertebe } 2,\\text{ derece } 2; \\quad \\text{B: } y=(x+c)^2\\text{ (genel)},\\; y=0\\text{ (tekil)}",
  },
  {
    id: 'classification-ex-2',
    source: 'diff eq 26 27 1.pdf, s. 3',
    problem: 'Aşağıdaki denklemlerin mertebesini ve derecesini belirleyin:',
    problemMath:
      "(y''')^3 = (1 + y')^{5/2}; \\quad \\sin(y') + y = 0; \\quad \\ln(y') + y = 0; \\quad \\cos(y'') + y' = 0",
    steps: [
      {
        title: 'Birinci denklem: $(y\'\'\')^3 = (1 + y\')^{5/2}$',
        math: "(y''')^6 = (1 + y')^5",
        explanation:
          '$5/2$ kesirli üssünü kaldırmak için her iki tarafın karesini alırız. En yüksek mertebeli türev $y\'\'\'$ (mertebe $3$) ve onun üssü $6$ olmuştur (derece $6$).',
      },
      {
        title: 'Türevlerin transandant fonksiyonlarını içeren denklemler',
        math: "\\sin(y') + y = 0, \\quad \\ln(y') + y = 0, \\quad \\cos(y'') + y' = 0",
        explanation:
          'Bu denklemler türevlere göre sonlu bir polinom biçiminde yazılamaz ($y\'$ veya $y\'\'$ ifadeleri $\\sin$, $\\ln$, $\\cos$ içinde yer alır). Bu nedenle **derece tanımlı değildir**, **mertebe** ise normal biçimde belirlenir: sırasıyla $1$, $1$ ve $2$.',
      },
    ],
    answerMath:
      '\\text{(1) mert. } 3,\\text{ der. } 6; \\quad \\text{(2) mert. } 1,\\text{ der. —}; \\quad \\text{(3) mert. } 1,\\text{ der. —}; \\quad \\text{(4) mert. } 2,\\text{ der. —}',
  },
  {
    id: 'classification-ex-3',
    source: 'diff eq 26 27 1.pdf, s. 5',
    problem: 'Dört diferansiyel denklemin tam sınıflandırmasını yapın (mertebe, derece, lineerlik, katsayılar, homojenlik):',
    problemMath:
      "\\text{(1) } y''+5y'+6y=0; \\quad \\text{(2) } y^{(4)}+x^3y'''-xe^xy=\\sin x; \\quad \\text{(3) } y''+2y'-y^2=0; \\quad \\text{(4) } (y^{(4)})^2+x^3(y''')^3-xe^xy=\\sin x",
    steps: [
      {
        title: '(1) ve (2) denklemlerinin analizi',
        explanation:
          '**(1)** $y\'\' + 5y\' + 6y = 0$ denkleminde tüm katsayılar sabittir, $y$ ve türevleri lineer olarak yer alır, sağ taraf $0$\'dır. **(2)** denkleminde $x^3$ ve $-xe^x$ katsayıları $x$\'e bağlıdır, sağ taraf $\\sin x \\neq 0$\'dır, ancak tüm türevler ve $y$ birinci kuvvettedir.',
      },
      {
        title: '(3) ve (4) denklemlerinin analizi',
        explanation:
          '**(3)** denkleminde lineer olmayan $-y^2$ terimi vardır, dolayısıyla denklem lineer değildir. **(4)** denkleminde en yüksek mertebeli türev $y^{(4)}$ karesi alınarak verilmiştir: derece $2$\'dir ve denklem lineer değildir (sabit/değişken katsayılı olma ve homojenlik kavramlarından genellikle yalnızca lineer diferansiyel denklemler için söz edilir).',
      },
    ],
    answerMath:
      '\\text{(1) 2. mert., 1. der., lin., sabit kats., hom.; (2) 4., 1., lin., değ. kats., hom. değ.; (3) 2., 1., nonlin.; (4) 4., 2., nonlin.}',
  },
  {
    id: 'classification-ex-4',
    source: 'diff eq 26 27 1.pdf, s. 5',
    problem: 'Denklemin genel çözümünü bulun ve özel çözümlerine örnekler verin:',
    problemMath: "y' = 3x^2",
    steps: [
      {
        title: 'Doğrudan integral alma',
        math: 'y = \\int 3x^2\\,dx = x^3 + c',
        explanation:
          'Denklem 1. mertebeden olduğundan genel çözüm tam olarak bir keyfi sabit $c$ içerir.',
      },
      {
        title: 'Özel çözümler',
        math: 'c = 0 \\Rightarrow y_1 = x^3, \\qquad c = 1 \\Rightarrow y_2 = x^3 + 1, \\qquad c = -5 \\Rightarrow y_3 = x^3 - 5',
        explanation:
          '$c$ sabitine belirli sayısal değerler vererek ayrı özel çözümler elde ederiz.',
      },
    ],
    answerMath: 'y_{\\text{genel}} = x^3 + c, \\qquad y_{\\text{özel}} = x^3,\\; x^3 + 1,\\; x^3 - 5,\\; \\dots',
  },
  {
    id: 'classification-ex-5',
    source: 'diff eq 26 27 1.pdf, s. 6',
    problem: '$y = c_1 \\sin 2x + c_2 \\cos 2x$ fonksiyonunun şu denklemin çözümü olduğunu doğrulayın:',
    problemMath: "y'' + 4y = 0",
    steps: [
      {
        title: 'Birinci ve ikinci türevlerin hesaplanması',
        math: "y' = 2c_1 \\cos 2x - 2c_2 \\sin 2x, \\qquad y'' = -4c_1 \\sin 2x - 4c_2 \\cos 2x",
        explanation: '$y(x)$ fonksiyonunu $x$\'e göre iki kez türevleriz (zincir kuralı gereği önce $2$, ardından $4$ çarpanı gelir).',
      },
      {
        title: 'Denklemin sol tarafına yerleştirme',
        math: "y'' + 4y = (-4c_1 \\sin 2x - 4c_2 \\cos 2x) + 4(c_1 \\sin 2x + c_2 \\cos 2x) = 0",
        explanation: 'Her $c_1, c_2 \\in \\mathbb{R}$ için özdeş sıfır elde ederiz.',
      },
    ],
    answerMath: 'y = c_1 \\sin 2x + c_2 \\cos 2x \\text{ — çözüm (2 sabit, genel çözüm)}',
  },
  {
    id: 'classification-ex-6',
    source: 'diff eq 26 27 1.pdf, s. 7 (Example 1)',
    problem: '$y(t) = e^{2t} - \\frac{3}{2}$ fonksiyonunun şu denklemin çözümü olduğunu gösterin:',
    problemMath: "\\frac{dy}{dt} = 2y + 3",
    steps: [
      {
        title: 'Sol tarafın hesaplanması',
        math: "\\frac{dy}{dt} = \\frac{d}{dt}\\!\\left(e^{2t} - \\frac{3}{2}\\right) = 2e^{2t}",
        explanation: '$y(t)$ fonksiyonunu $t$ değişkenine göre türevleriz.',
      },
      {
        title: 'Sağ tarafın hesaplanması ve karşılaştırma',
        math: "2y + 3 = 2\\!\\left(e^{2t} - \\frac{3}{2}\\right) + 3 = 2e^{2t} - 3 + 3 = 2e^{2t}",
        explanation: 'Sol ve sağ taraflar tüm $t \\in \\mathbb{R}$ için özdeş olarak eşittir.',
      },
    ],
    answerMath: '\\text{Sol taraf} = 2e^{2t} = \\text{Sağ taraf} \\implies y(t) = e^{2t} - \\frac{3}{2} \\text{ — özel çözüm}',
  },
  {
    id: 'classification-ex-7',
    source: 'diff eq 26 27 1.pdf, s. 7 (Example 2)',
    problem: '$f(x) = (x^3 + c)e^{-3x}$ fonksiyonunun (her $c$ için) şu denklemin çözümü olduğunu doğrulayın:',
    problemMath: "y' + 3y = 3x^2 e^{-3x}",
    steps: [
      {
        title: '$f\'(x)$ türevinin hesaplanması',
        math: "f'(x) = 3x^2 e^{-3x} - 3(x^3 + c)e^{-3x}",
        explanation: '$(x^3 + c)\\cdot e^{-3x}$ ifadesine çarpım kuralını uygularız.',
      },
      {
        title: 'Sol tarafa yerleştirme',
        math: "f'(x) + 3f(x) = \\bigl[3x^2 e^{-3x} - 3(x^3 + c)e^{-3x}\\bigr] + 3(x^3 + c)e^{-3x} = 3x^2 e^{-3x}",
        explanation: '$(x^3+c)e^{-3x}$ içeren terimler birbirini götürür ve geriye tam olarak denklemin sağ tarafı kalır.',
      },
    ],
    answerMath: 'f(x) = (x^3 + c)e^{-3x} \\text{ — her } c \\in \\mathbb{R} \\text{ için genel çözüm}',
  },
  {
    id: 'classification-ex-8',
    source: 'diff eq 26 27 1.pdf, s. 8',
    problem: '$y = e^x + 1$ fonksiyonunun şu denklemin çözümü olduğunu doğrulayın:',
    problemMath: "y'' - y' = 0",
    steps: [
      {
        title: 'Türevlerin bulunması',
        math: "y' = e^x, \\qquad y'' = e^x",
        explanation: '$1$ sabiti türev alındığında sıfırlanır, $e^x$ fonksiyonunun türevi ise yine $e^x$\'tir.',
      },
      {
        title: 'Denklemde yerine koyma',
        math: "y'' - y' = e^x - e^x = 0",
        explanation: 'Tüm $x \\in \\mathbb{R}$ için $0 = 0$ özdeşliğini elde ederiz.',
      },
    ],
    answerMath: 'y = e^x + 1 \\text{ — özel çözüm (genel: } y = c_1 e^x + c_2 \\text{)}',
  },
];

export const familyOfCurvesExamples: WorkedExample[] = [
  {
    id: 'family-of-curves-ex-1',
    source: 'diff eq 26 27 1.pdf, s. 12',
    problem: 'Parabol ailesinin diferansiyel denklemini bulun:',
    problemMath: 'y = cx^2',
    steps: [
      {
        title: '$x$\'e göre türev alma',
        math: "y' = 2cx",
        explanation:
          'Ailede tek bir $c$ parametresi olduğundan bir kez türev alırız. Birinci mertebeden bir diferansiyel denklem bekleriz.',
      },
      {
        title: '$c$ parametresinin ifade edilmesi',
        math: 'c = \\frac{y}{x^2} \\quad (x \\neq 0)',
        explanation: '$c$ parametresini eğri ailesinin ilk denkleminden çekeriz.',
      },
      {
        title: '$c$\'nin yok edilmesi',
        math: "y' = 2\\left(\\frac{y}{x^2}\\right)x = \\frac{2y}{x} \\implies xy' - 2y = 0",
        explanation:
          '$c$ değerini türevi alınmış denkleme yerleştirir ve sade bir biçim elde etmek için her iki tarafı $x$ ile çarparız.',
      },
    ],
    answerMath: "xy' - 2y = 0",
    note: "Sağlama: $y = cx^2$ ve $y' = 2cx$ yerine konulduğunda $x(2cx) - 2(cx^2) = 0$ elde edilir.",
  },
  {
    id: 'family-of-curves-ex-2',
    source: 'diff eq 26 27 1.pdf, s. 9 (Example 1)',
    problem: 'Denklemin genel çözümünü doğrudan integral alarak bulun:',
    problemMath: "y' = x",
    steps: [
      {
        title: '$x$\'e göre integral alma',
        math: 'y = \\int x\\,dx = \\frac{x^2}{2} + C',
        explanation: '$y\' = F(x)$ biçimindeki denklem tek bir belirsiz integral ile çözülür.',
      },
    ],
    answerMath: 'y = \\frac{x^2}{2} + C',
  },
  {
    id: 'family-of-curves-ex-3',
    source: 'diff eq 26 27 1.pdf, s. 9 (Example 2)',
    problem: 'İkinci mertebeden denklemin genel çözümünü bulun:',
    problemMath: "y'' = \\sin x",
    steps: [
      {
        title: 'Birinci integral alma',
        math: "y' = \\int \\sin x\\,dx = -\\cos x + C_1",
        explanation: '$y\'\'$ ifadesinin bir kez integralini alır ve ilk sabit $C_1$\'i ekleriz.',
      },
      {
        title: 'İkinci integral alma',
        math: 'y = \\int (-\\cos x + C_1)\\,dx = -\\sin x + C_1 x + C_2',
        explanation: 'Bir kez daha integral alır ve ikinci sabit $C_2$\'yi ekleriz.',
      },
    ],
    answerMath: 'y = -\\sin x + C_1 x + C_2',
    note: "Sağlama: $y' = -\\cos x + C_1$, $y'' = \\sin x$.",
  },
  {
    id: 'family-of-curves-ex-4',
    source: 'diff eq 26 27 1.pdf, s. 10',
    problem: 'Problemlerden hangisinin Başlangıç Değer Problemi (BDP), hangisinin Sınır Değer Problemi (SDP) olduğunu belirleyin:',
    problemMath:
      "\\text{(1) } y'' + 2y' = e^x,\\; y(\\pi)=1,\\; y'(\\pi)=2; \\qquad \\text{(2) } y'' + 2y' = e^x,\\; y(0)=1,\\; y(1)=1",
    steps: [
      {
        title: 'Koşulların verildiği noktaların kontrolü',
        explanation:
          '**(1)** probleminde her iki koşul ($y$ ve $y\'$) **tek bir** $x_0 = \\pi$ noktasında verilmiştir — bu bir **BDP** (*Initial-Value Problem*, Başlangıç Değer Problemi) örneğidir. **(2)** probleminde ise $y$ değerleri **iki farklı** noktada ($x = 0$ ve $x = 1$) verilmiştir — bu bir **SDP** (*Boundary-Value Problem*, Sınır Değer Problemi) örneğidir.',
      },
    ],
    answerMath: '\\text{(1) BDP (Başlangıç Değer Problemi)}, \\qquad \\text{(2) SDP (Sınır Değer Problemi)}',
  },
  {
    id: 'family-of-curves-ex-5',
    source: 'diff eq 26 27 1.pdf, s. 11',
    problem: 'Başlangıç Değer Problemini çözün (özel çözümü bulun):',
    problemMath: "y' = x^3, \\qquad y(1) = 2",
    steps: [
      {
        title: 'Genel çözüm',
        math: 'y = \\int x^3\\,dx = \\frac{x^4}{4} + C',
        explanation: 'Sağ tarafın $x$\'e göre integralini alırız.',
      },
      {
        title: '$y(1) = 2$ başlangıç koşulunun yerleştirilmesi',
        math: '\\frac{1^4}{4} + C = 2 \\implies C = 2 - \\frac{1}{4} = \\frac{7}{4}',
        explanation: '$x = 1, y = 2$ yerine koyarak $C$ sabitini buluruz.',
      },
    ],
    answerMath: 'y = \\frac{x^4}{4} + \\frac{7}{4}',
  },
  {
    id: 'family-of-curves-ex-6',
    source: 'diff eq 26 27 1.pdf, s. 13 (Example 1)',
    problem: 'Hiperbol ailesinin diferansiyel denklemini bulun:',
    problemMath: '3x^2 - y^2 = c',
    steps: [
      {
        title: '$x$\'e göre kapalı türev alma',
        math: "6x - 2yy' = 0 \\implies 3x - yy' = 0",
        explanation:
          '$c$ sabiti sağ tarafta tek başına durduğu için türev alındığında hemen kaybolur! Her iki tarafı $2$\'ye böleriz.',
      },
    ],
    answerMath: "yy' - 3x = 0",
  },
  {
    id: 'family-of-curves-ex-7',
    source: 'diff eq 26 27 1.pdf, s. 13 (Example 2)',
    problem: 'İki parametreli eğri ailesinin diferansiyel denklemini bulun:',
    problemMath: 'y = Ae^x + Be^{-x}',
    steps: [
      {
        title: 'Birinci türev alma',
        math: "y' = Ae^x - Be^{-x}",
        explanation: 'Ailede iki bağımsız parametre ($A$ ve $B$) olduğundan iki kez türev alırız.',
      },
      {
        title: 'İkinci türev alma ve $A, B$ sabitlerinin yok edilmesi',
        math: "y'' = Ae^x + Be^{-x} = y \\implies y'' - y = 0",
        explanation: '$y\'\'$ ifadesinin sağ tarafı ilk $y$ fonksiyonuyla tamamen aynı oldu.',
      },
    ],
    answerMath: "y'' - y = 0",
  },
  {
    id: 'family-of-curves-ex-8',
    source: 'diff eq 26 27 1.pdf, s. 14',
    problem: 'İki parametreli eğri ailesinin diferansiyel denklemini bulun:',
    problemMath: 'y = c_1 \\sin x + c_2 \\cos x',
    steps: [
      {
        title: 'Birinci ve ikinci türev alma',
        math: "y' = c_1 \\cos x - c_2 \\sin x, \\qquad y'' = -c_1 \\sin x - c_2 \\cos x",
        explanation: 'İki parametre ($c_1, c_2$) $x$\'e göre iki kez türev alınmasını gerektirir.',
      },
      {
        title: '$c_1$ ve $c_2$ sabitlerinin yok edilmesi',
        math: "y'' = -(c_1 \\sin x + c_2 \\cos x) = -y \\implies y'' + y = 0",
        explanation: 'Eksi işaretini parantez dışına alıp $y$ için başlangıç ifadesini yerine yazarız.',
      },
    ],
    answerMath: "y'' + y = 0",
  },
];
