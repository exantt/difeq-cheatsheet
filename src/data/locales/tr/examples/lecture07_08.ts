import type { WorkedExample } from '../../../../types/course';

export const higherOrderTheoryExamples: WorkedExample[] = [
  {
    id: 'higher-order-theory-ex-1',
    source: 'diff eq 26 27 7.pdf, s. 7 (Example 2)',
    problem:
      "$y_p = x^2 - 2$ fonksiyonunun $y'' + y = x^2$ denkleminin bir özel çözümü olduğunu ve $\\sin x$ ile $\\cos x$ fonksiyonlarının $y'' + y = 0$ homojen denkleminin çözümleri olduğunu bilerek genel çözümü bulun.",
    problemMath: "y'' + y = x^2",
    steps: [
      {
        title: '$y_p$ özel çözümünün kontrolü',
        math: "y_p = x^2 - 2 \\implies y_p'' = 2 \\implies y_p'' + y_p = 2 + (x^2 - 2) = x^2",
        explanation: '$y_p = x^2 - 2$ fonksiyonunun homojen olmayan denklemi gerçekten sağladığını doğruluyoruz.',
      },
      {
        title: '$\\sin x$ ve $\\cos x$ için Wronskiyen hesabı',
        math: 'W(\\sin x, \\cos x) = \\begin{vmatrix} \\sin x & \\cos x \\\\ \\cos x & -\\sin x \\end{vmatrix} = -\\sin^2 x - \\cos^2 x = -1 \\neq 0',
        explanation: "Determinant her yerde sıfırdan farklıdır; dolayısıyla $\\{\\sin x, \\cos x\\}$, $y'' + y = 0$ denkleminin Temel Çözüm Kümesidir (TÇK).",
      },
      {
        title: '$y = y_h + y_p$ genel çözümünün oluşturulması',
        math: 'y_h = c_1 \\sin x + c_2 \\cos x \\implies y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
        explanation: 'Homojen denklemin genel çözümünü bulunan özel çözümle topluyoruz.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
  },
  {
    id: 'higher-order-theory-ex-2',
    source: 'diff eq 26 27 7.pdf, s. 1',
    problem: '3. mertebeden iki lineer diferansiyel denklemi sınıflandırın:',
    problemMath:
      '\\frac{d^3 y}{dx^3} + 2x\\frac{d^2 y}{dx^2} + y = \\sin x \\qquad \\text{ve} \\qquad \\frac{d^3 y}{dx^3} + 3\\frac{dy}{dx} - 2y = 0',
    steps: [
      {
        title: 'Birinci denklem',
        explanation:
          "En yüksek mertebeli türev 3. türevdir; $y''$ teriminin katsayısı $2x$ (**değişken katsayılı**); sağ taraf $\\sin x \\not\\equiv 0$ (**homojen olmayan**).",
      },
      {
        title: 'İkinci denklem',
        explanation:
          'En yüksek mertebeli türev 3. türevdir; tüm katsayılar $1, 3, -2$ sabit sayılarıdır (**sabit katsayılı**); sağ taraf $0$ (**homojen**).',
      },
    ],
    answerMath:
      '\\text{(1) 3. mer., lin., değ. kats., hom. değ.;} \\quad \\text{(2) 3. mer., lin., sab. kats., hom.}',
  },
  {
    id: 'higher-order-theory-ex-3',
    source: 'diff eq 26 27 7.pdf, s. 2 (Example 1)',
    problem: '$\\sin x$ ve $\\cos x$ fonksiyonlarının herhangi bir lineer kombinasyonunun şu denklemi sağladığını doğrulayın:',
    problemMath: "y'' + y = 0, \\qquad y = c_1 \\sin x + c_2 \\cos x",
    steps: [
      {
        title: 'İki kez türev alma',
        math: "y' = c_1 \\cos x - c_2 \\sin x, \\qquad y'' = -c_1 \\sin x - c_2 \\cos x = -y",
        explanation: '$\\sin x$ ve $\\cos x$ fonksiyonlarının her biri homojen denklemi çözer.',
      },
      {
        title: 'Süperpozisyon ilkesi (Teorem 2)',
        math: "y'' + y = (-c_1 \\sin x - c_2 \\cos x) + (c_1 \\sin x + c_2 \\cos x) = 0",
        explanation: 'Homojen lineer diferansiyel denklemin çözümlerinin lineer kombinasyonu da bir çözümdür.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x \\text{ — her } c_1, c_2 \\text{ için çözüm}',
  },
  {
    id: 'higher-order-theory-ex-4',
    source: 'diff eq 26 27 7.pdf, s. 2 (Examples 2 ve 3)',
    problem: 'İki fonksiyon kümesinin lineer bağımlılığını gösterin:',
    problemMath: '\\{x,\\; 2x\\}\\; ([0, 1] \\text{ üzerinde}) \\qquad \\text{ve} \\qquad \\{\\sin x,\\; 3\\sin x,\\; -\\sin x\\}\\; ([-1, 2] \\text{ üzerinde})',
    steps: [
      {
        title: '$\\{x, 2x\\}$ kümesi',
        math: 'c_1 x + c_2(2x) = 0 \\quad (c_1 = 2,\\; c_2 = -1 \\text{ için})',
        explanation: 'Özdeş olarak sıfır veren sıfırdan farklı sabitler mevcuttur; bu nedenle fonksiyonlar lineer bağımlıdır.',
      },
      {
        title: '$\\{\\sin x, 3\\sin x, -\\sin x\\}$ kümesi',
        math: 'c_1 \\sin x + c_2(3\\sin x) + c_3(-\\sin x) = 0 \\quad (c_1 = 1,\\; c_2 = 1,\\; c_3 = 4 \\text{ için})',
        explanation: 'Kontrol: $1 + 3 - 4 = 0$. Sıfırdan farklı katsayılar bulunduğundan küme lineer bağımlıdır.',
      },
    ],
    answerMath: '\\text{Her iki küme de lineer bağımlıdır}',
  },
  {
    id: 'higher-order-theory-ex-5',
    source: 'diff eq 26 27 7.pdf, s. 3',
    problem: '$\\{1, x, x^2\\}$ ve $\\{e^x, -2e^x\\}$ kümelerinin lineer bağımsızlığını inceleyin:',
    problemMath: 'c_1 + c_2 x + c_3 x^2 = 0 \\qquad \\text{ve} \\qquad c_1 e^x + c_2(-2e^x) = 0',
    steps: [
      {
        title: 'Kuvvet fonksiyonları $\\{1, x, x^2\\}$',
        math: 'c_1 + c_2 x + c_3 x^2 \\equiv 0 \\implies c_1 = c_2 = c_3 = 0',
        explanation: 'Derecesi $\\le 2$ olan sıfırdan farklı bir polinomun en fazla iki kökü vardır; bu nedenle özdeş olarak sıfır polinomun yalnızca sıfır katsayıları olabilir — fonksiyonlar **lineer bağımsızdır**.',
      },
      {
        title: 'Üstel fonksiyonlar $\\{e^x, -2e^x\\}$',
        math: '2\\cdot e^x + 1\\cdot (-2e^x) = 0 \\qquad (c_1 = 2,\\; c_2 = 1)',
        explanation: 'Sıfırdan farklı sabitler vardır — fonksiyonlar **lineer bağımlıdır**.',
      },
    ],
    answerMath: '\\{1, x, x^2\\} \\text{ — bağımsız}; \\qquad \\{e^x, -2e^x\\} \\text{ — bağımlı}',
  },
  {
    id: 'higher-order-theory-ex-6',
    source: 'diff eq 26 27 7.pdf, s. 4 (Examples 1 ve 2)',
    problem: 'Bilinen Temel Çözüm Kümesini (TÇK) kullanarak iki homojen denklemin genel çözümünü yazın:',
    problemMath: "y'' + y = 0 \\quad (\\sin x, \\cos x) \\qquad \\text{ve} \\qquad y''' - 2y'' - y' + 2y = 0 \\quad (e^x, e^{-x}, e^{2x})",
    steps: [
      {
        title: '2. mertebeden denklem',
        math: 'y = c_1 \\sin x + c_2 \\cos x',
        explanation: 'TÇK, $(-\\infty, \\infty)$ üzerinde $2$ lineer bağımsız çözümden oluşur.',
      },
      {
        title: '3. mertebeden denklem',
        math: 'y = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
        explanation: 'TÇK, $\\{e^x, e^{-x}, e^{2x}\\}$ şeklinde $3$ lineer bağımsız çözümden oluşur.',
      },
    ],
    answerMath: 'y_1 = c_1\\sin x + c_2\\cos x, \\qquad y_2 = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
  },
  {
    id: 'higher-order-theory-ex-7',
    source: 'diff eq 26 27 7.pdf, s. 5',
    problem: '$e^x, e^{2x}, e^{3x}$ çözümlerinin Wronskiyenini hesaplayın ve denklemin genel çözümünü yazın:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 0",
    steps: [
      {
        title: '$3\\times 3$ Wronskiyen determinantının kurulması',
        math: 'W(e^x, e^{2x}, e^{3x}) = \\begin{vmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{vmatrix} = e^{6x}\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}',
        explanation: 'Sütunlardan $e^x$, $e^{2x}$, $e^{3x}$ çarpanlarını dışarı çıkarıyoruz — geriye Vandermonde determinantı kalır.',
      },
      {
        title: 'Determinantın hesaplanması',
        math: 'W = e^{6x}(2 - 1)(3 - 1)(3 - 2) = 2e^{6x} \\neq 0',
        explanation: '$W \\neq 0$ her yerde sağlandığı için $\\{e^x, e^{2x}, e^{3x}\\}$ kümesi bir TÇK oluşturur.',
      },
    ],
    answerMath: 'W = 2e^{6x} \\neq 0, \\qquad y = c_1 e^x + c_2 e^{2x} + c_3 e^{3x}',
  },
  {
    id: 'higher-order-theory-ex-8',
    source: 'diff eq 26 27 7.pdf, s. 6',
    problem: 'Wronskiyen yardımıyla $y_1 = e^{2x}$ ve $y_2 = e^{-2x}$ fonksiyonlarının şu denklemin bir TÇK\'sini oluşturduğunu kanıtlayın:',
    problemMath: "y'' - 4y = 0",
    steps: [
      {
        title: 'Wronskiyen hesabı',
        math: 'W(e^{2x}, e^{-2x}) = \\begin{vmatrix} e^{2x} & e^{-2x} \\\\ 2e^{2x} & -2e^{-2x} \\end{vmatrix} = -2 - 2 = -4 \\neq 0',
        explanation: 'Fonksiyonlar $(-\\infty, \\infty)$ üzerinde lineer bağımsızdır; dolayısıyla bir TÇK oluştururlar.',
      },
    ],
    answerMath: 'W = -4 \\neq 0, \\qquad y = C_1 e^{2x} + C_2 e^{-2x}',
  },
  {
    id: 'higher-order-theory-ex-9',
    source: 'diff eq 26 27 7.pdf, s. 7 (Example 1)',
    problem: 'Homojen olmayan denklem için tamamlayıcı fonksiyonu $y_c$ yazın:',
    problemMath: "y'' - y = \\cos x",
    steps: [
      {
        title: 'İlişkili homojen denklem',
        math: "y'' - y = 0 \\implies y_1 = e^x, \\quad y_2 = e^{-x}",
        explanation: "Ders notundaki metinde $y''+y=0$ şeklinde bir dizgi hatası vardır; $y''-y=\\cos x$ denklemi için doğru homojen denklem $y''-y=0$ şeklindedir.",
      },
      {
        title: 'Tamamlayıcı fonksiyon $y_c$',
        math: 'W(e^x, e^{-x}) = -2 \\neq 0 \\implies y_c = c_1 e^x + c_2 e^{-x}',
        explanation: '$y = c_1 e^x + c_2 e^{-x} - \\frac{1}{2}\\cos x$ elde etmek için $y_c$ üzerine $y_p = -\\frac{1}{2}\\cos x$ özel çözümünü eklemek gerekir.',
      },
    ],
    answerMath: 'y_c = c_1 e^x + c_2 e^{-x}',
  },
];

export const differentialOperatorsExamples: WorkedExample[] = [
  {
    id: 'differential-operators-ex-1',
    source: 'diff eq 26 27 8 .pdf, s. 7 (Property vii)',
    problem:
      'Değişken katsayılı operatörlerin ($L_1 = D,\\; L_2 = x$) çarpımı ile sabit katsayılı operatörlerin ($L_1 = D + 2,\\; L_2 = D - 3$) çarpımını karşılaştırın.',
    problemMath: 'L_1 L_2 \\stackrel{?}{=} L_2 L_1',
    steps: [
      {
        title: 'Değişken katsayılı durum: $L_1 L_2$',
        math: "(L_1 L_2)y = D(xy) = xy' + y = (xD + 1)y \\implies L_1 L_2 = xD + 1",
        explanation: 'Önce $y$ fonksiyonunu $x$ ile çarpıyor, ardından çarpım kuralına göre türev alıyoruz.',
      },
      {
        title: 'Değişken katsayılı durum: $L_2 L_1$',
        math: "(L_2 L_1)y = x(Dy) = xy' = (xD)y \\implies L_2 L_1 = xD",
        explanation: 'Önce $y$ fonksiyonunun türevini alıyor, ardından $x$ ile çarpıyoruz. $xD + 1 \\neq xD$ olduğunu görüyoruz!',
      },
      {
        title: 'Sabit katsayılı durum',
        math: '(D+2)(D-3) = D^2 - D - 6 = (D-3)(D+2)',
        explanation:
          'Sabit katsayılı operatörlerde sıra önemli değildir — tıpkı polinomlar gibi değişmelidirler.',
      },
    ],
    answerMath: 'D\\cdot x = xD + 1 \\neq xD = x\\cdot D, \\qquad (D+2)(D-3) = (D-3)(D+2)',
  },
  {
    id: 'differential-operators-ex-2',
    source: 'diff eq 26 27 8 .pdf, s. 1',
    problem: '$D = \\frac{d}{dx}$ diferansiyel operatörünü üç fonksiyona uygulayın:',
    problemMath: 'D(e^{-3x}), \\qquad D(6x^5 - 4x), \\qquad D(\\tan 3x)',
    steps: [
      {
        title: 'Türevlerin hesaplanması',
        math: 'D(e^{-3x}) = -3e^{-3x}, \\quad D(6x^5 - 4x) = 30x^4 - 4, \\quad D(\\tan 3x) = 3\\sec^2(3x)',
        explanation: "$Df$ gösterimi, $x$ değişkenine göre alışılmış birinci türevi $f'(x)$ ifade eder.",
      },
    ],
    answerMath: '-3e^{-3x}; \\quad 30x^4 - 4; \\quad 3\\sec^2(3x)',
  },
  {
    id: 'differential-operators-ex-3',
    source: 'diff eq 26 27 8 .pdf, s. 2 (Example 1)',
    problem: '$L = D^2 + 2D - 4$ operatörünü $y = e^{2x}$ fonksiyonuna uygulayın:',
    problemMath: '(D^2 + 2D - 4)e^{2x}',
    steps: [
      {
        title: 'Türevlerin hesaplanması',
        math: 'D(e^{2x}) = 2e^{2x}, \\qquad D^2(e^{2x}) = 4e^{2x}',
        explanation: '$D$ operatörünün $e^{2x}$ üzerine her uygulanışı onu $2$ ile çarpar.',
      },
      {
        title: 'Toplama',
        math: '(D^2 + 2D - 4)e^{2x} = 4e^{2x} + 2(2e^{2x}) - 4e^{2x} = 4e^{2x}',
        explanation: 'Katsayıları topluyoruz: $4 + 4 - 4 = 4$.',
      },
    ],
    answerMath: '4e^{2x}',
  },
  {
    id: 'differential-operators-ex-4',
    source: 'diff eq 26 27 8 .pdf, s. 2 (Example 2)',
    problem: '$L = D^2 - 3D + 2$ operatörünü $y = \\sin x$ fonksiyonuna uygulayın:',
    problemMath: '(D^2 - 3D + 2)\\sin x',
    steps: [
      {
        title: 'Türevlerin hesaplanması',
        math: 'D(\\sin x) = \\cos x, \\qquad D^2(\\sin x) = -\\sin x',
        explanation: 'Türevleri operatör ifadesinde yerine yazıyoruz.',
      },
      {
        title: 'Sadeleştirme',
        math: '-\\sin x - 3\\cos x + 2\\sin x = \\sin x - 3\\cos x',
        explanation: '$\\sin x$ içeren benzer terimleri birleştiriyoruz.',
      },
    ],
    answerMath: '\\sin x - 3\\cos x',
  },
  {
    id: 'differential-operators-ex-5',
    source: 'diff eq 26 27 8 .pdf, s. 3 (Example 1)',
    problem: 'Sabit katsayılı $L_1 = D + 1$ ve $L_2 = D - 1$ operatörlerinin çarpımını bulun:',
    problemMath: '(L_1 L_2)y = L_1(L_2 y)',
    steps: [
      {
        title: 'Sağdan sola ardışık uygulama',
        math: "(D + 1)\\bigl[(D - 1)y\\bigr] = (D + 1)(y' - y) = (y'' - y') + (y' - y) = y'' - y = (D^2 - 1)y",
        explanation: 'Katsayılar sabit olduğu için bu sonuç, alışılmış parantez açma işlemi $(D+1)(D-1) = D^2 - 1$ ile aynıdır.',
      },
    ],
    answerMath: 'L_1 L_2 = D^2 - 1',
  },
  {
    id: 'differential-operators-ex-6',
    source: 'diff eq 26 27 8 .pdf, s. 3 (Example 2)',
    problem: 'Değişken katsayılı $L_1 = xD + 1$ ve $L_2 = xD - 1$ operatörlerinin çarpımını bulun:',
    problemMath: '(xD + 1)(xD - 1)y',
    steps: [
      {
        title: 'İç operatör $L_2$ etkisi',
        math: "(L_2)y = (xD - 1)y = xy' - y",
        explanation: 'Parantezi bir $y(x)$ test fonksiyonu üzerine açıyoruz.',
      },
      {
        title: 'Dış operatör $L_1 = xD + 1$ etkisi',
        math: "xD(xy' - y) + (xy' - y) = x(y' + xy'' - y') + xy' - y = x^2 y'' + xy' - y",
        explanation: "$xy'$ türevini alırken mutlaka çarpım kuralını uyguluyoruz! $y'$ ve $-y'$ terimleri sadeleşir ve $x^2D^2 + xD - 1$ kalır.",
      },
    ],
    answerMath: '(xD + 1)(xD - 1) = x^2 D^2 + xD - 1',
    note: '$x^2 D^2 - 1$ ile karıştırmayın — fazladan gelen $+xD$ terimi, $D$ ve $x$ operatörlerinin değişmeli olmamasından kaynaklanır!',
  },
  {
    id: 'differential-operators-ex-7',
    source: 'diff eq 26 27 8 .pdf, s. 4',
    problem: '$L_1 = D$ ve $L_2 = xD$ için $L_1 L_2$ ve $L_2 L_1$ çarpımlarını bulun ve değişmelilik özelliğini kontrol edin:',
    problemMath: 'L_1 = D, \\qquad L_2 = xD',
    steps: [
      {
        title: '$L_1 L_2$ çarpımı',
        math: "(L_1 L_2)y = D(xy') = y' + xy'' = (xD^2 + D)y \\implies L_1 L_2 = xD^2 + D",
        explanation: "$xy'$ türevi alınırken fazladan bir $y'$ terimi ortaya çıkar.",
      },
      {
        title: '$L_2 L_1$ çarpımı',
        math: "(L_2 L_1)y = xD(y') = xy'' = (xD^2)y \\implies L_2 L_1 = xD^2",
        explanation: 'Operatörler farklı sonuçlar verir.',
      },
    ],
    answerMath: 'L_1 L_2 = xD^2 + D \\neq xD^2 = L_2 L_1 \\quad (\\text{değişmeli değil})',
  },
  {
    id: 'differential-operators-ex-8',
    source: 'diff eq 26 27 8 .pdf, s. 5 (Properties i ve ii)',
    problem: 'Operatör toplamanın değişme ve birleşme özelliklerini kontrol edin:',
    problemMath: '\\text{(i) } L_1 = D^2 + 2D,\\; L_2 = 3D - 1; \\qquad \\text{(ii) } L_1 = D^2,\\; L_2 = 2D,\\; L_3 = 4',
    steps: [
      {
        title: 'Özellik (i): toplamanın değişme özelliği',
        math: 'L_1 + L_2 = (D^2 + 2D) + (3D - 1) = D^2 + 5D - 1 = (3D - 1) + (D^2 + 2D) = L_2 + L_1',
        explanation: 'Her iki sıra da aynı operatörü verir.',
      },
      {
        title: 'Özellik (ii): toplamanın birleşme özelliği',
        math: 'D^2 + (2D + 4) = D^2 + 2D + 4 = (D^2 + 2D) + 4',
        explanation: 'Toplamada parantezlerin yerleşimi sonucu değiştirmez.',
      },
    ],
    answerMath: 'L_1 + L_2 = D^2 + 5D - 1; \\qquad L_1 + L_2 + L_3 = D^2 + 2D + 4',
  },
  {
    id: 'differential-operators-ex-9',
    source: 'diff eq 26 27 8 .pdf, s. 6 (Properties iii, iv, v)',
    problem: 'Dağılma özelliklerini (iii, iv) ve çarpmanın birleşme özelliğini (v) kontrol edin:',
    problemMath:
      '\\text{(iii) } x(D+2); \\qquad \\text{(iv) } 3(D^2 - D); \\qquad \\text{(v) } D\\bigl((D+1)(D-2)\\bigr)',
    steps: [
      {
        title: 'Özellik (iii): $g(x) = x$ fonksiyonu ile soldan çarpma',
        math: "[x(D + 2)]y = x(y' + 2y) = xy' + 2xy = (xD + 2x)y",
        explanation: 'Bir fonksiyonla **soldan** çarpmada dağılma özelliği her zaman sağlanır.',
      },
      {
        title: 'Özellik (iv): $k = 3$ sabiti ile çarpma',
        math: '3(D^2 - D) = 3D^2 - 3D',
        explanation: 'Sabit çarpan tüm terimlere serbestçe dağılır.',
      },
      {
        title: 'Özellik (v): çarpmanın birleşme özelliği',
        math: 'D\\bigl((D+1)(D-2)\\bigr) = D(D^2 - D - 2) = D^3 - D^2 - 2D = (D^2 + D)(D - 2) = \\bigl(D(D+1)\\bigr)(D-2)',
        explanation: 'Çarpanların sırası değiştirilmediği sürece parantezlerin gruplanması operatörü değiştirmez.',
      },
    ],
    answerMath: 'xD + 2x; \\qquad 3D^2 - 3D; \\qquad D^3 - D^2 - 2D',
  },
  {
    id: 'differential-operators-ex-10',
    source: 'diff eq 26 27 8 .pdf, s. 7 (Property vi)',
    problem: '$L_1 = D,\\; L_2 = D^2,\\; L_3 = 3x$ için çarpmanın toplama üzerine dağılma özelliğini kontrol edin:',
    problemMath: 'L_1(L_2 + L_3)y \\stackrel{?}{=} (L_1 L_2 + L_1 L_3)y',
    steps: [
      {
        title: 'Sol taraf: $D(D^2 + 3x)y$',
        math: "D(y'' + 3xy) = y''' + 3y + 3xy' = (D^3 + 3xD + 3)y",
        explanation: "$D(3xy) = 3y + 3xy'$ için çarpım kuralını uyguluyoruz.",
      },
      {
        title: 'Sağ taraf: $(L_1 L_2 + L_1 L_3)y$',
        math: "(D^3)y + D(3xy) = y''' + (3xy' + 3y) = (D^3 + 3xD + 3)y",
        explanation: 'Sol ve sağ taraflar özdeş olarak eşittir.',
      },
    ],
    answerMath: 'L_1(L_2 + L_3) = L_1 L_2 + L_1 L_3 = D^3 + 3xD + 3',
  },
];
