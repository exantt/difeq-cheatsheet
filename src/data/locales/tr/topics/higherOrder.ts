import type { Topic } from '../../../../types/course';
import {
  differentialOperatorsExamples,
  higherOrderTheoryExamples,
} from '../examples/lecture07_08';
import { homogeneousConstCoeffExamples } from '../examples/lecture09';
import { undeterminedCoeffExamples } from '../examples/lecture10';
import {
  operatorFactorizationExamples,
  reductionOfOrderExamples,
} from '../examples/lecture11';
import {
  cauchyEulerExamples,
  variationOfParametersExamples,
} from '../examples/lecture12';

export const higherOrderTopics: Topic[] = [
  {
    id: 'higher-order-theory',
    branchId: 'higher-order',
    title: 'TÇK, Wronskiyen ve $y = y_c + y_p$',
    titleEn: 'Basic Theory & Wronskian',
    sourcePdf: 'diff eq 26 27 7.pdf',
    totalLectureExamples: higherOrderTheoryExamples.length,
    generalFormLatex: 'L[y] = F(x),\\quad y = y_c + y_p',
    previewExampleLatex: "y'' + y = x^2",
    shortHint: 'Wronskiyen determinantı ile lineer bağımsızlık kontrolü',
    algorithm: [
      '$n$. mertebeden homojen lineer DD için $n$ tane lineer bağımsız çözüm $y_1, \\dots, y_n$ — temel çözüm kümesi (**TÇK** / *FSS*) — bulmak gerekir.',
      'Lineer bağımsızlığı **Wronskiyen determinantı** (*Wronskian*) ile kontrol edin: en az bir noktada $W(y_1,\\dots,y_n)(x_0) \\neq 0$ ise fonksiyonlar bağımsızdır.',
      'Homojen denklemin genel çözümünü (tamamlayıcı fonksiyonu) oluşturun: $y_c = c_1 y_1 + \\dots + c_n y_n$.',
      'Homojen olmayan DD için herhangi bir özel çözüm $y_p$ (keyfi sabitler olmadan) bulun ve toplayın: $y = y_c + y_p$.',
    ],
    theory: [
      {
        heading: 'Süperpozisyon ilkesi: çözümler neden toplanabilir?',
        body: '$n$. mertebeden lineer diferansiyel denklem $a_0(x)y^{(n)} + \\dots + a_n(x)y = F(x)$ biçimindedir. Sağ taraf sıfırsa ($F(x) \\equiv 0$), denklem **homojen** (*homogeneous*) olarak adlandırılır.\n\nEn büyük sihirli özelliği **süperpozisyon ilkesidir**: $y_1$ ve $y_2$ ikisi de homojen denklemi çözüyorsa, (herhangi bir $c_1, c_2$ sayıları için) **herhangi** bir $c_1 y_1 + c_2 y_2$ lineer birleşimi de onu çözer! Geometrik olarak tüm çözümler kümesi bir vektör uzayı oluşturur.',
        formula: "y_1, \\dots, y_m \\text{ için } L[y] = 0 \\implies c_1 y_1 + \\dots + c_m y_m \\text{ için } L[y] = 0",
      },
      {
        heading: 'Lineer bağımsızlık ve TÇK basitçe nedir?',
        body: '$n$. mertebeden bir denklemin **tüm** çözümlerini tanımlamak için tam olarak **$n$ tane anlamca farklı** (\"baz\") çözüme ihtiyacımız vardır — öyle ki hiçbiri diğerlerinden sayıyla çarpma ve toplamayla elde edilemesin. Örneğin $e^x$ ve $3e^x$ özünde aynı fonksiyondur (**lineer bağımlıdırlar**); buna karşılık $\\sin x$ ve $\\cos x$ temelden farklıdır (**lineer bağımsızdırlar**).\n\nBiçimsel olarak, $[a, b]$ aralığındaki tüm $x$ değerleri için $c_1 f_1(x) + \\dots + c_n f_n(x) = 0$ eşitliği **yalnızca** tüm sabitler sıfır olduğunda ($c_1 = c_2 = \\dots = c_n = 0$) sağlanıyorsa, $f_1, \\dots, f_n$ fonksiyonları **lineer bağımsızdır**. Böyle $n$ bağımsız çözümden oluşan küme **temel çözüm kümesi (TÇK / *fundamental set of solutions*)** olarak adlandırılır.',
      },
      {
        heading: 'Wronskiyen determinantı (*Wronskian*) — pratik dedektör',
        body: "Bağımsızlığı kontrol etmek için sabitleri elle denemek uzun sürer. Bunun yerine $n\\times n$'lik bir kare matris kurulur: ilk satırda fonksiyonların kendileri, ikinci satırda birinci türevleri, üçüncüde ikinci türevleri ve $(n-1)$. türeve kadar devam eder. Bu matrisin determinantına **Wronskiyen** denir:",
        formula:
          "W(f_1, \\dots, f_n)(x) = \\begin{vmatrix} f_1 & f_2 & \\cdots & f_n \\\\ f_1' & f_2' & \\cdots & f_n' \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ f_1^{(n-1)} & f_2^{(n-1)} & \\cdots & f_n^{(n-1)} \\end{vmatrix} \\neq 0",
        bullets: [
          '$[a, b]$ üzerinde **aynı** homojen lineer DD’nin **çözümleri** için Wronskiyen ya **hiçbir yerde** sıfır değildir (o zaman fonksiyonlar bağımsızdır — bu bir TÇK’dir!) ya da **her yerde** sıfırdır (o zaman bağımlıdırlar).',
          'Bu yüzden **tek** bir uygun noktada (örneğin $x_0 = 0$) $W(x_0) \\neq 0$ olduğunu kontrol etmek yeterlidir!',
          '**İnce not (Remark 7):** aynı lineer DD’nin çözümleri *olmayan* keyfi fonksiyonlar için $W \\equiv 0$ eşitliği ille de lineer bağımlılık anlamına gelmez.',
        ],
      },
      {
        heading: 'Homojen olmayan DD’nin genel çözüm yapısı: $y = y_c + y_p$',
        body: "Peki ya sağ taraf $F(x) \\not\\equiv 0$ ise ne yaparız? Diyelim ki bir şekilde **en az bir** özel çözüm $y_p$ (sabitsiz, yani $L[y_p] = F$) bulduk. O zaman **herhangi** bir başka $y$ çözümü için $y - y_p$ farkı $L[y - y_p] = L[y] - L[y_p] = F - F = 0$ verir — yani $y - y_p$ mutlaka homojen denklemin bir $y_c$ (*complementary function*, bazen $y_h$ yazılır) çözümüyle çakışır!",
        formula: 'y(x) = \\underbrace{c_1 y_1(x) + \\dots + c_n y_n(x)}_{y_c \\text{ (veya } y_h\\text{)}} + \\underbrace{y_p(x)}_{\\text{sabitsiz}}',
        callout: {
          kind: 'warning',
          text: 'Sınavda $y_c$ kısmındaki $c_1, \\dots, c_n$ keyfi sabitlerini asla unutmayın! Tek başına $y_p$ yalnızca belirli bir fonksiyondur; tam genel çözüm ise her zaman $y = y_c + y_p$ biçimindedir.',
        },
      },
    ],
    examples: higherOrderTheoryExamples,
  },
  {
    id: 'differential-operators',
    branchId: 'higher-order',
    title: 'Diferansiyel Operatörler',
    titleEn: 'Differential Operators',
    sourcePdf: 'diff eq 26 27 8 .pdf',
    totalLectureExamples: differentialOperatorsExamples.length,
    generalFormLatex: 'L = a_0(x)D^n + \\dots + a_n(x)',
    previewExampleLatex: 'D(xy) = (xD + 1)y \\neq x(Dy)',
    shortHint: 'D = d/dx: sabit katsayılılar değişmelidir, değişken katsayılılar değil!',
    algorithm: [
      'Türev operatörünü $Dy = \\frac{dy}{dx}$, $D^n y = \\frac{d^n y}{dx^n}$ şeklinde gösterin.',
      'Lineer DD’yi $L = a_0(x)D^n + \\dots + a_n(x)$ olmak üzere $L[y] = F(x)$ biçiminde yazın.',
      'Operatör çarpımı $(L_1 L_2)y = L_1(L_2 y)$, **sağdan sola ardışık uygulama** demektir: önce $L_2$, sonra $L_1$.',
      'Katsayılar **sabitse**, operatörler sıradan polinomlar gibi çarpılır ($L_1 L_2 = L_2 L_1$). **Değişkense** — mutlaka bir $y$ test fonksiyonu üzerinde açın!',
    ],
    theory: [
      {
        heading: 'Sıfırdan $D$ diferansiyel operatörü nedir?',
        body: "Bir sayı ya da değişken değil, girdi olarak bir fonksiyon alan ve çıktı olarak onun $x$'e göre türevini veren bir **komut (makine)** hayal edin. Bu komut büyük **$D$** harfiyle gösterilir: $Dy$ ifadesi basitçe \"$y$'nin $x$'e göre türevini al\" diye okunur.\n\nKomutun tekrar tekrar uygulanması üst indis ile yazılır: $D^2 y = D(Dy) = y''$, $D^3 y = D(D^2 y) = y'''$. Unutmayın: $D^n$ gösteriminde **$n$ bir sayı üssü DEĞİL, türev MERTEBESİDİR** ($D$ komutunu art arda kaç kez uyguladığımız)!",
        formula: "Dy = \\frac{dy}{dx}, \\qquad D^2 y = \\frac{d^2 y}{dx^2}, \\qquad D^n y = \\frac{d^n y}{dx^n}",
        bullets: [
          'Basit örnek: $D(e^{-3x}) = -3e^{-3x}$ ve $D^2(e^{-3x}) = 9e^{-3x}$.',
          '$D$ operatörü **lineerdir**: toplamın içinden geçer ve sabitleri öne alır — $D\\{a f(x) + b g(x)\\} = a\\,Df(x) + b\\,Dg(x)$.',
          'Sıradan bir sayı (örneğin $5$) veya $g(x)$ fonksiyonu da \"operatör\" sayılır — girdi $y$ fonksiyonunu kendisiyle çarpar: $(5)y = 5y$.',
        ],
      },
      {
        heading: 'Herhangi bir lineer DD, $L$ operatörüyle nasıl yeniden yazılır?',
        body: 'Farklı mertebeden türevleri katsayılarıyla bir araya getirerek **$n$. mertebeden lineer diferansiyel operatör** $L$’yi elde ederiz. Böylece uzun bir diferansiyel denklem, $L[y] = F(x)$ gibi son derece özlü bir satıra sıkışır:',
        formula: 'L = a_0(x)D^n + a_1(x)D^{n-1} + \\dots + a_{n-1}(x)D + a_n(x), \\qquad L[y] = F(x)',
        bullets: [
          "Örneğin $y'' - 3y' + 2y = \\sin x$ denklemi $(D^2 - 3D + 2)y = \\sin x$ olur.",
          'İki operatör $L_1$ ve $L_2$, yeterince düzgün **her** $y(x)$ fonksiyonu için aynı sonucu veriyorsa ($L_1 y = L_2 y$), **eşit** ($L_1 = L_2$) olarak adlandırılır.',
        ],
      },
      {
        heading: 'Operatörler üzerinde işlemler (toplama ve \"çarpma\")',
        body: 'Şaşırtıcı bir şekilde operatörlerle sıradan polinomlara neredeyse tamamen aynı cebiri uygulayabiliriz — ama **$y$ fonksiyonu üzerinde işlem yaptıklarını** kesinlikle unutmadan!',
        bullets: [
          '**Toplama:** $(L_1 + L_2)y = L_1 y + L_2 y$ (ikisini de uygular ve sonuçları toplarız).',
          '**Soldan sayı veya fonksiyonla çarpma:** $(kL_1)y = k(L_1 y)$ ve $[g(x)L_1]y = g(x)(L_1 y)$.',
          '**Operatör \"çarpımı\" (bileşkesi):** $(L_1 L_2)y = L_1\\bigl(L_2 y\\bigr)$. Bu sıradan çarpma DEĞİLDİR! Bu, **\"önce sağdaki $L_2$ operatörünü uygula, çıkan sonuca da soldaki $L_1$ operatörünü uygula\"** komutudur.',
        ],
      },
      {
        heading: 'Operatör cebirinin 7 özelliği (dersten)',
        body: 'İlk altı özellik tıpkı lise aritmetik kuralları gibi görünür; **yedincisi ise tüm bölümün en büyük tuzağıdır**:',
        table: {
          headers: ['No', 'Özellik', 'Formül', 'Ne zaman geçerli?'],
          rows: [
            ['1', 'Toplamada değişme özelliği', '$L_1 + L_2 = L_2 + L_1$', 'Her zaman'],
            ['2', 'Toplamada birleşme özelliği', '$L_1 + (L_2 + L_3) = (L_1 + L_2) + L_3$', 'Her zaman'],
            ['3', 'Soldan dağılma (fonksiyon)', '$g(x)(L_1 + L_2) = g(x)L_1 + g(x)L_2$', 'Her zaman'],
            ['4', 'Soldan dağılma (sayı)', '$k(L_1 + L_2) = kL_1 + kL_2$', 'Her zaman'],
            ['5', 'Çarpmada birleşme özelliği', '$L_1(L_2 L_3) = (L_1 L_2)L_3$', 'Her zaman'],
            ['6', 'Çarpmada dağılma özelliği', '$L_1(L_2 + L_3) = L_1 L_2 + L_1 L_3$', 'Her zaman'],
            ['7', '**Çarpmada değişme özelliği**', '$L_1 L_2 \\stackrel{?}{=} L_2 L_1$', '**YALNIZCA sabit katsayılarda!**'],
          ],
        },
      },
      {
        heading: 'Değişken katsayılılar neden değişmeli DEĞİLDİR (adım adım)?',
        body: "İki operatörün içinde yalnızca **sayılar** varsa (örneğin $L_1 = D + 2$ ve $L_2 = D - 3$), sayılar $D$ türevinden serbestçe geçer; bu yüzden operatörler sıradan parantezler gibi çarpılır: $(D+2)(D-3) = (D-3)(D+2) = D^2 - D - 6$.\n\nAma işin içine $x$ değişkeni girer girmez **çarpımın türevi kuralı** $(x\\cdot f)' = f + x f'$ devreye girer! $(xD + 1)(xD - 1)y$ örneğinde karşılaştırın:",
        formula: "(xD + 1)\\underbrace{(xD - 1)y}_{xy' - y} = x\\,D(xy' - y) + (xy' - y) = x(y' + xy'' - y') + xy' - y = (x^2 D^2 + xD - 1)y",
        callout: {
          kind: 'warning',
          text: '$(xD + 1)(xD - 1)$ ifadesini iki kare farkından $x^2 D^2 - 1$ diye asla açmayın! İçeride fazladan $+xD$ terimi ortaya çıktı. Demir kural: parantezlerde $x$ varsa, **her zaman** bir $y$ test fonksiyonu koyun ve kesinlikle **sağdan sola** açın!',
        },
      },
      {
        heading: 'Derste ileride bu ne işe yarayacak?',
        body: '$D$ operatörü kavramı yalnızca soyut bir teori değildir. Onunla temel bir çalışma aracı olarak üç kez daha karşılaşacaksınız:',
        bullets: [
          '**Operatör çarpanlara ayırma** (Ders 11): 2. mertebe DD’yi iki basit 1. mertebe DD zincirine ayırır.',
          '**Cauchy–Euler denklemi** (Ders 12): $xDy = D_t y,\\; x^2D^2y = D_t(D_t - 1)y$ dönüşümü değişken katsayıları anında kaldırır.',
          '**Lineer DD sistemleri** (Ders 13): yok etme yöntemi tam olarak sabit operatörler değişmeli olduğu için çalışır!',
        ],
      },
    ],
    examples: differentialOperatorsExamples,
  },
  {
    id: 'homogeneous-const-coeff',
    branchId: 'higher-order',
    title: 'Sabit Katsayılı Homojen Denklemler',
    titleEn: 'Homogeneous Constant-Coeff',
    sourcePdf: 'diff eq 26 27 9 .pdf',
    totalLectureExamples: homogeneousConstCoeffExamples.length,
    generalFormLatex: 'a_0 y^{(n)} + a_1 y^{(n-1)} + \\dots + a_n y = 0',
    previewExampleLatex: "y'' - 6y' + 13y = 0",
    shortHint: 'y = eʳˣ koyun → karakteristik denklemi çözün',
    algorithm: [
      '**Karakteristik denklemi** kurun: $y^{(k)}$ yerine $r^k$ yazın ($a_0 r^n + \\dots + a_n = 0$ polinomu elde edilir).',
      'Tüm $n$ kökü bulun (katlılığı ve karmaşık eşlenik çiftleri göz önünde bulundurun).',
      'Her kök türü için $y_g$ içindeki karşılık gelen bloğu yazın (aşağıdaki tabloya bakın).',
      'Tüm blokları $c_1, \\dots, c_n$ keyfi sabitleriyle toplayın. BDP verilmişse başlangıç koşullarından sabitleri bulun.',
    ],
    theory: [
      {
        heading: 'Neden tam olarak $y = e^{rx}$, DD’yi cebire dönüştürür?',
        body: "Matematikte türev alındığında **biçimini değiştirmeyen**, sadece $r$ sayısıyla çarpılan tek fonksiyon $e^{rx}$ üstel fonksiyonudur! Bakın: $y' = r e^{rx}$, $y'' = r^2 e^{rx}$, $y^{(n)} = r^n e^{rx}$.\n\n$y = e^{rx}$ ifadesini sabit katsayılı homojen bir DD'de yerine yazıp $e^{rx}$'i parantez dışına alırsak (ve $e^{rx} \\neq 0$ her zaman!), diferansiyel denklem anında sıradan bir **cebirsel karakteristik denkleme** dönüşür:",
        formula: '(a_0 r^n + a_1 r^{n-1} + \\dots + a_{n-1} r + a_n)\\,e^{rx} = 0 \\iff a_0 r^n + a_1 r^{n-1} + \\dots + a_n = 0',
      },
      {
        heading: 'Üç kök türü ve $x$, $\\cos$ ve $\\sin$ nereden gelir?',
        body: '$y = e^{rx}$ fonksiyonu farklı reel kökler için çözümü kolayca verir. Peki ya kök **tekrar ediyorsa** ($(r-1)^2 = 0$ gibi) veya **karmaşık** çıkıyorsa ($r = a \\pm ib$)?\n\n• **$k$ katlı reel $r$ kökü:** $k$ tane aynı $e^{rx}$ kopyası yerine $k$ tane lineer bağımsız çözüm elde etmek için $x, x^2, \\dots, x^{k-1}$ ile çarparız (bu, mertebe indirgeme yöntemiyle kesin olarak kanıtlanır).\n• **Karmaşık çift $a \\pm ib$:** **Euler formülüne** göre $e^{(a+ib)x} = e^{ax}(\\cos bx + i\\sin bx)$. Reel ve sanal kısımları alarak iki güzel reel çözüm elde ederiz: $e^{ax}\\cos bx$ ve $e^{ax}\\sin bx$!',
        table: {
          headers: ['$r$ kökünün türü', 'Genel çözüm $y_g$’ye katkısı'],
          rows: [
            ['Farklı reel kökler $r_1, \\dots, r_k$', '$c_1 e^{r_1 x} + \\dots + c_k e^{r_k x}$'],
            ['$k$ katlı reel $r$ kökü', '$(c_1 + c_2 x + \\dots + c_k x^{k-1}) e^{rx}$'],
            ['Karmaşık çift $a \\pm ib$ (tek katlı)', '$e^{ax}(c_1 \\cos bx + c_2 \\sin bx)$'],
            ['Karmaşık çift $a \\pm ib$ ($k$ katlı)', '$e^{ax}\\bigl[P_{k-1}(x)\\cos bx + Q_{k-1}(x)\\sin bx\\bigr]$'],
          ],
        },
      },
      {
        heading: '3. ve daha yüksek mertebeden denklemler nasıl hızlıca çarpanlara ayrılır?',
        body: '3–6. mertebe sorularında yüksek dereceli polinomdan korkmayın — genelde lise teknikleriyle ayrılır:',
        bullets: [
          "**$r^m$'yi parantez dışına alın:** alt türevler yoksa ($y''' - y'' - 2y' = 0$ gibi), hemen $r$ parantezine alın! **$r = 0$** kökünün $c_1$ sabiti ($k$ katlı $r = 0$ kökünün ise $c_1 + c_2 x + \\dots + c_k x^{k-1}$ polinomu) verdiğini unutmayın.",
          '**İkişerli gruplandırma** veya **$t = r^2$ bikaresel dönüşümü** ($r^4 + 3r^2 - 4 = (r^2 - 1)(r^2 + 4)$ gibi).',
          '**Rasyonel kök teoremi:** $r = \\pm 1, \\pm 2, \\dots$ (sabit terimin bölenleri) deneyin ve polinom bölmesi yapın.',
        ],
        callout: {
          kind: 'tip',
          text: "Teslimden önce demir kontrol: **cevaptaki $c_i$ keyfi sabit sayısını sayın** — orijinal denklemin mertebesiyle birebir aynı olmalıdır! Karmaşık köklü BDP'ler için de şu hızlandırıcıyı aklınızda tutun: $y = e^{ax}(c_1\\cos bx + c_2\\sin bx)$ için her zaman $y(0) = c_1$ ve $y'(0) = ac_1 + bc_2$ olur.",
        },
      },
    ],
    examples: homogeneousConstCoeffExamples,
  },
  {
    id: 'undetermined-coefficients',
    branchId: 'higher-order',
    title: 'Belirsiz Katsayılar Yöntemi',
    titleEn: 'Undetermined Coefficients',
    sourcePdf: 'diff eq 26 27 10sol .pdf',
    totalLectureExamples: undeterminedCoeffExamples.length,
    generalFormLatex: 'L(D)y = f(x),\\quad y_p = x^r \\cdot Q(x)',
    previewExampleLatex: "y'' - y' - 2y = 2e^{-x}",
    shortHint: 'Sağ taraf f(x)’e göre y_p biçimini seçin ve r kök katlılığını unutmayın',
    algorithm: [
      'Önce homojen denklemi çözün: karakteristik denklemin $\\lambda_i$ köklerini ve $y_h$’yi bulun.',
      'Sağ taraf $f(x)$’e bakın ve tablodan (4 durum) deneme $y_p$ biçimini seçin.',
      '**Rezonansı** kontrol edin: ilgili sayı ($0$, $s$ veya $\\alpha + i\\beta$) karakteristik denklemin bir kökü müdür? Evet ise deneme çözümünü, bu kökün katlılığı $r$ olmak üzere $x^r$ ile çarpın!',
      '$f(x) = f_1(x) + f_2(x)$ ise süperpozisyon ilkesi gereği $y_p = y_{p1} + y_{p2}$ toplamını alın.',
      '$y_p$’nin türevlerini alın, DD’de yerine yazın, aynı fonksiyonların katsayılarını eşitleyin ve $y_g = y_h + y_p$ yazın.',
    ],
    theory: [
      {
        heading: 'Sezgi ve yöntemin geçerlilik sınırları',
        body: 'Artık $y_h$ (homojen kısım) nasıl bulunur biliyoruz. Tam $y_g = y_h + y_p$ çözümüne ulaşmak için bir tane **özel çözüm** $y_p$ bulmak kaldı. Belirsiz katsayılar yönteminin (*Method of Undetermined Coefficients*) fikri son derece dürüsttür: **bilinmeyen $A, B, C, \\dots$ harf katsayılarıyla bir $y_p$ biçimi tahmin etmek**, DD’de yerine koymak ve bu harfleri bulmak.\n\nTahmin etmek neden işe yarar? Çünkü türev alındığında **polinomlar, üstel fonksiyonlar, sinüsler ve kosinüsler** kendilerini yeniden üretirler! Sağ tarafta $\\tan x$, $\\frac{1}{x}$, $\\ln x$ veya $\\sec x$ varsa yöntem **çalışmaz** — o zaman **parametrelerin değişimi** yöntemine (Ders 12) geçin. Ayrıca soldaki katsayılar **sabit** olmak zorundadır.',
      },
      {
        heading: 'Deneme çözümleri $y_p$ tablosu (dersteki 4 durum)',
        body: '$f(x)$ sağ tarafının dört şablondan hangisine girdiğini bulun, ilgili **kontrol sayısını** yazın ve karakteristik denklemin kökleriyle karşılaştırın ($r$ çakışma katlılığıdır; çakışmıyorsa **$r = 0$** ve $x^0 = 1$):',
        table: {
          headers: ['Sağ taraf $f(x)$', 'Kontrol sayısı', 'Deneme biçimi $y_p$', 'Örnek varsayım ($r=0$ için)'],
          rows: [
            ['$P_k(x)$ ($k$. der. polinom)', '$0$', '$x^r Q_k(x)$', '$3x^2 \\to Ax^2 + Bx + C$'],
            ['$c e^{sx}$', '$s$', '$A x^r e^{sx}$', '$2e^{3x} \\to Ae^{3x}$'],
            ['$P_k(x) e^{sx}$', '$s$', '$x^r Q_k(x) e^{sx}$', '$2xe^{-x} \\to (Ax + B)e^{-x}$'],
            ['$P_k(x) e^{\\alpha x}\\cos/\\sin(\\beta x)$', '$\\alpha + i\\beta$', '$x^r e^{\\alpha x}\\bigl[Q_k\\cos\\beta x + R_k\\sin\\beta x\\bigr]$', '$2\\cos x \\to A\\cos x + B\\sin x$'],
          ],
        },
      },
      {
        heading: '\"Rezonans\" nedir ve neden $x^r$ ile çarpılır?',
        body: "Diyelim ki $y'' - y' - 2y = 2e^{-x}$ denklemini çözüyorsunuz ve homojen denklemin kökleri arasında zaten $\\lambda_2 = -1$ var (yani $y_h = C_1 e^{2x} + C_2 e^{-x}$). Safça $y_p = A e^{-x}$ denerseniz, sol tarafta yerine yazdığınızda **özdeş sıfır** ($0 = 2e^{-x}$, çelişki!) alırsınız; çünkü $e^{-x}$ zaten homojen denklem tarafından \"yutulmuştur\"!\n\nDeneme çözümünü homojen denklemin etkisinden kurtarmak için onu **$x^r$** ile çarparız; burada $r$ çakışan kökün **katlılığıdır** (tek katlıda $x$, çift katlıda $x^2$ vb.).",
        callout: {
          kind: 'warning',
          text: '$f(x)$ yalnızca **tek** bir sinüs veya kosinüs ($2\\cos x$ gibi) içerse bile, deneme çözümüne **hem $\\cos$ hem $\\sin$** katılmalıdır — çünkü türev alırken $\\cos$, $\\sin$’e dönüşür! Ve $Q_k(x)$ **tam polinomu** her zaman tüm düşük dereceli terimlerle yazılır ($x^2$ için sadece $Ax^2$ değil, $Ax^2 + Bx + C$); ayrıca $Q_k$ ve $R_k$ için **farklı** katsayı harfleri kullanılmalıdır.',
        },
      },
      {
        heading: 'Birden fazla fonksiyon toplamı için süperpozisyon ilkesi',
        body: 'Sağ taraf $f(x) = f_1(x) + f_2(x)$ gibi farklı türden terimlerin toplamıysa tek bir ortak şablon bulmaya çalışmayın! Rahatça $y_p = y_{p1} + y_{p2}$ olarak ayırın ve tabloyu her terime **bağımsız** uygulayın (her terimin kendi $r_1, r_2$ rezonans katlılığı vardır!). Örneğin $e^x + 2xe^x$ için aynı üstel fonksiyona sahip benzer terimleri önce $(2x + 1)e^x$ şeklinde birleştirin (tek bir durum iii), farklı üstel fonksiyon veya polinom terimlerini ise ayrı ayrı ele alın.',
      },
    ],
    examples: undeterminedCoeffExamples,
  },
  {
    id: 'operator-factorization',
    branchId: 'higher-order',
    title: 'Operatör Çarpanlara Ayırma',
    titleEn: 'Operator Factorization',
    sourcePdf: 'diff eq 26 27 11 .pdf',
    totalLectureExamples: operatorFactorizationExamples.length,
    generalFormLatex: 'a_0(D - r_1)\\cdots(D - r_n)y = Q(x)',
    previewExampleLatex: '(D - 1)(D + 1)y = 2e^x',
    shortHint: 'Sağdan sola 1. mertebe lineer DD zincirine ayırın',
    algorithm: [
      'Denklemi $L(D)y = Q(x)$ operatör biçiminde yazın.',
      '$L(D)$ operatörünü birinci mertebe çarpanlara ayırın: $L_1 L_2 \\cdots L_n y = Q(x)$ (değişken katsayılarda **her zaman** geri açarak kontrol edin!).',
      'Sağdan sola yardımcı fonksiyonlar tanımlayın: $L_n y = u$, sonra $L_{n-1} u = v$ vb., ta ki $L_1 w = Q(x)$ elde edene kadar.',
      'Ortaya çıkan 1. mertebe lineer DD zincirini ($\\lambda(x)$ ile) ters sırada çözün ve **her** adımda sabitleri koruyun.',
    ],
    theory: [
      {
        heading: 'Sezgi: karmaşık DD’yi \"matruşka\" mantığıyla parçalama',
        body: 'İki 1. mertebe operatörün çarpımı olarak yazılmış 2. mertebe bir denklem hayal edin: $L_1(L_2 y) = Q(x)$. Doğrudan $y$ aramak yerine içteki paranteze **yeni bir ad veririz**: $u = L_2 y$.\n\nBöylece 2. mertebe tek bir problem, $\\lambda(x)$ integrasyon çarpanıyla zaten çok iyi çözebildiğiniz **iki temel 1. mertebe lineer DD**’ye ayrılır!',
        formula: "(D - r_1)\\underbrace{(D - r_2)y}_{u} = Q(x) \\implies \\begin{cases} u' - r_1 u = Q(x) \\\\ y' - r_2 y = u(x) \\end{cases}",
      },
      {
        heading: 'Sabit katsayılılar ve değişken katsayılılar',
        body: "Katsayılar sabit olduğunda çarpanlara ayırma yalnızca ikinci dereceden bir üç terimliyi ayırmaktır ($D^2 - 1 = (D-1)(D+1)$ gibi) ve parantezlerin sırası önemli değildir. Ancak yöntemin **asıl süper gücü**, karakteristik denklemlerin işe yaramadığı bazı **değişken katsayılı** denklemlerde ($xy'' + (x-1)y' - y = x^2$ gibi) de çalışmasıdır!",
        bullets: [
          'Değişken katsayılarda **parantez sırası kritiktir**: örneğin $(xD - 1)(D + 1)$ ifadesi $xD^2 + (x-1)D - 1$ verir; yerlerini değiştirirseniz bambaşka bir denklem çıkar!',
          '**Zorunlu test:** $L_1 L_2$ ayrışımını bulduğunuz anda onu bir $y(x)$ test fonksiyonu üzerinde **sağdan sola** açın ve her katsayıyı orijinal DD ile karşılaştırın.',
        ],
      },
      {
        heading: 'Sondaki en büyük aritmetik tuzak',
        body: 'İlk denklemi çözdükten sonra **$C_1$** sabitli $u(x)$ elde edersiniz. Bunu ikinci $L_2 y = u(x)$ denklemine yazarsınız, $\\lambda(x)$ integrasyon çarpanını bulur ve integre edersiniz — ikinci **$C_2$** sabiti ortaya çıkar.',
        callout: {
          kind: 'warning',
          text: 'En sonda $y$’yi yalnız bırakırken ($\\lambda(x)$’e bölerken veya $\\lambda^{-1}(x)$ ile çarparken), **$C_2$ sabitini de çarpmayı unutmayın**! Örneğin $e^{-3x}y = f(x) + C_2$ eşitliğinden $+ C_2$ değil, $y = e^{3x}f(x) + C_2 e^{3x}$ elde edilir!',
        },
      },
    ],
    examples: operatorFactorizationExamples,
  },
  {
    id: 'reduction-of-order',
    branchId: 'higher-order',
    title: 'Mertebe İndirgeme',
    titleEn: 'Reduction of Order',
    sourcePdf: 'diff eq 26 27 11 .pdf',
    totalLectureExamples: reductionOfOrderExamples.length,
    generalFormLatex: "a_0(x)y'' + a_1(x)y' + a_2(x)y = F(x)",
    previewExampleLatex: "x^2 y'' - 4xy' + 4y = 0,\\; y_1=x",
    shortHint: 'Homojen DD’nin bir y₁ çözümü biliniyorsa y = y₁·v ve w = v′ koyun',
    algorithm: [
      '**Homojen** denklemin sıfırdan farklı bilinen $y_1 = f(x)$ çözümünü alın.',
      "$y = f(x)\\,v(x)$ dönüşümünü yapın; $y' = fv' + f'v$ ve $y'' = fv'' + 2f'v' + f''v$ hesaplayın.",
      'Orijinal DD’de yerine yazın: **türevsiz $v$ içeren tüm terimler sadeleşmek zorundadır** (öz-denetim!).',
      "$w = v'$ ($w' = v''$) deyin: $w(x)$'e göre 1. mertebe DD elde edilir. Onu çözün.",
      '$v = \\int w\\,dx$ integre edin (ikinci $C_2$ sabitini unutmadan!) ve $y = f(x)\\,v$ yazın.',
    ],
    theory: [
      {
        heading: 'Sezgi: neden $y = y_1(x)\\cdot v(x)$ arıyoruz?',
        body: '**Değişken** katsayılı karmaşık bir 2. mertebe lineer DD’nin homojen kısmına ait bir $y_1 = f(x)$ çözümünü zaten bildiğimizi varsayalım. Sıradan bir sabitle çarpma ($y = C\\,y_1$) yalnızca *bağımlı* çözümler verir. Ama \"sabitin $x$’e bağlı olmasına izin verirsek\" — yani ikinci çözümü **$y = f(x)\\cdot v(x)$** ($v(x)$ *sabit olmayan* bilinmeyen fonksiyon) biçiminde ararsak — bir mucize gerçekleşir!',
      },
      {
        heading: "$v$'li tüm terimler neden kaybolur ve $w = v'$ geçişi",
        body: "$y = fv$, $y' = fv' + f'v$ ve $y'' = fv'' + 2f'v' + f''v$ ifadelerini genel $a_0 y'' + a_1 y' + a_2 y = F(x)$ denkleminde yerine yazıp $v$'nin türevlerine göre gruplayalım: $v$'nin katsayısı $(a_0 f'' + a_1 f' + a_2 f)v = 0$ olur; çünkü $f(x)$ homojen denklemin çözümüdür! Bu, işlemlerin yerleşik öz-denetimidir.\n\n$v$'nin kendisi kaybolduğu için denklemde yalnızca $v''$ ve $v'$ kalır. **$w = v'$** ($w' = v''$) diyerek kelimenin tam anlamıyla **mertebeyi 2'den 1'e indirgeriz**:",
        formula: "a_0(x)f(x)\\frac{dw}{dx} + \\bigl[2a_0(x)f'(x) + a_1(x)f(x)\\bigr]w = F(x), \\qquad w = \\frac{dv}{dx}",
        bullets: [
          '**$F(x) = 0$ ise (homojen DD):** $w$ için denklem **değişkenlerine ayrılarak** çözülür.',
          '**$F(x) \\neq 0$ ise (homojen olmayan DD):** $w$ için denklem sıradan bir **1. mertebeden lineer DD**’dir ($\\lambda(x)$ ile çözülür) ve **tek geçişte** tam genel çözüm $y = y_c + y_p$ verir!',
        ],
        callout: {
          kind: 'warning',
          text: 'İki sık yapılan hata: (1) en sonda **$v(x)$’i tekrar $f(x)$ ile çarpmayı unutmayın** (çünkü $v$’yi değil $y = fv$’yi arıyorduk!); (2) $v = \\int w\\,dx$ integre ederken ikinci $C_2$ sabitini kaybetmeyin — genel çözüme $C_2 f(x)$ terimini tam olarak o geri getirir.',
        },
      },
    ],
    examples: reductionOfOrderExamples,
  },
  {
    id: 'variation-of-parameters',
    branchId: 'higher-order',
    title: 'Parametrelerin Değişimi Yöntemi',
    titleEn: 'Variation of Parameters',
    sourcePdf: 'diff eq 26 27 12 .pdf',
    totalLectureExamples: variationOfParametersExamples.length,
    generalFormLatex: "y_p = v_1 y_1 + v_2 y_2,\\; v_1' = -\\frac{F y_2}{a_0 W}",
    previewExampleLatex: "y'' + y = \\frac{1}{\\cos x}",
    shortHint: 'Wronskiyen üzerinden herhangi bir F(x) sağ tarafı için evrensel yöntem',
    algorithm: [
      'Homojen denklemi çözün: $\\{y_1, y_2\\}$ TÇK’sini bulun ve $y_c = c_1 y_1 + c_2 y_2$ yazın.',
      "$y''$ önündeki en yüksek $a_0(x)$ katsayısını mutlaka not edin (veya $a_0 = 1$ olacak şekilde tüm denklemi hemen $a_0(x)$'e bölün!).",
      "$W = y_1 y_2' - y_1' y_2$ Wronskiyenini hesaplayın.",
      "$v_1' = -\\frac{F(x)y_2}{a_0(x)W}$ ve $v_2' = \\frac{F(x)y_1}{a_0(x)W}$ türevlerini bulun ($v_1'$'deki **eksiye** dikkat!).",
      '$v_1$ ve $v_2$’yi (integrasyon sabitleri olmadan) integre edin ve $y = y_c + v_1 y_1 + v_2 y_2$ yazın.',
    ],
    theory: [
      {
        heading: 'Bu yöntem olmadan neden olmaz?',
        body: 'Belirsiz katsayılar yöntemi (Ders 10) güzel ve hızlıdır; ancak $\\frac{1}{\\cos x}$, $\\tan x$, $\\frac{e^x}{x}$, $e^{-2x}x^{-2}$ gibi sağ taraflara veya **değişken katsayılı** denklemlere karşı çaresizdir.\n\n**Parametrelerin değişimi yöntemi** (*Variation of Parameters*) tamamen evrenseldir: homojen denklemin iki bağımsız $y_1, y_2$ çözümünü biliyorsanız, **herhangi** bir sürekli $F(x)$ sağ tarafı için $y_p$’yi bulur!',
      },
      {
        heading: "$v_1'$ ve $v_2'$ formülleri nereden gelir (Cramer kuralı)?",
        body: "Fikir mertebe indirgemeye benzer: $y_c = c_1 y_1 + c_2 y_2$ homojen çözümünü alır ve \"sabitlerin fonksiyon olmasına izin veririz\" — $y_p = v_1(x) y_1(x) + v_2(x) y_2(x)$ ararız. Pratik $y_1 v_1' + y_2 v_2' = 0$ koşulunu koyup ($y_p'$ içinde $v_1'', v_2''$ ikinci türevleri çıkmasın diye) orijinal DD'de yerine yazarak $v_1', v_2'$ için $2\\times 2$ lineer bir sistem elde ederiz:\n\nBu sistemin determinantı tam olarak **Wronskiyen** $W[y_1, y_2] = y_1 y_2' - y_1' y_2$'dir. $y_1, y_2$ bağımsız olduğundan $W \\neq 0$ olur ve Cramer kuralı anında şunu verir:",
        formula:
          "\\begin{cases} y_1 v_1' + y_2 v_2' = 0 \\\\ y_1' v_1' + y_2' v_2' = \\dfrac{F(x)}{a_0(x)} \\end{cases} \\implies v_1' = -\\frac{F\\,y_2}{a_0\\,W}, \\qquad v_2' = +\\frac{F\\,y_1}{a_0\\,W}",
        bullets: [
          "$v_1 = \\int v_1'\\,dx$ ve $v_2 = \\int v_2'\\,dx$ integrallerindeki sabitler **yazılmaz** — bunlar zaten $y_c = c_1 y_1 + c_2 y_2$ içinde mevcuttur.",
          '$y_p = v_1 y_1 + v_2 y_2$ içinde $y_1$ veya $y_2$ ile orantılı bir terim ($y_2 = xe^x$ varken $-xe^x$ gibi) çıkarsa, $c_1$ veya $c_2$ sabiti tarafından güzelce \"yutulabilir\"!',
        ],
        callout: {
          kind: 'warning',
          text: "Sınavdaki en sık iki hata: (1) $v_1'$ formülünde **eksiyi** unutmak ($v_1'$'de eksi ve $y_2$, $v_2'$'de artı ve $y_1$ vardır!); (2) $F(x)$'i $y''$ önündeki en yüksek **$a_0(x)$** katsayısına bölmeyi unutmak ($a_0 = x^2$ olan $x^2 y'' - 2xy' + 2y = x^{9/2}$ örneğindeki gibi!).",
        },
      },
    ],
    examples: variationOfParametersExamples,
  },
  {
    id: 'cauchy-euler',
    branchId: 'higher-order',
    title: 'Cauchy–Euler Denklemi',
    titleEn: 'Cauchy–Euler Equation',
    sourcePdf: 'diff eq 26 27 12 .pdf',
    totalLectureExamples: cauchyEulerExamples.length,
    generalFormLatex: "a_0 x^n y^{(n)} + \\dots + a_{n-1} x y' + a_n y = F(x)",
    previewExampleLatex: "x^2 y'' + xy' - y = x^3",
    shortHint: 'x = eᵗ dönüşümü: xDy = Dₜy, x²D²y = Dₜ(Dₜ−1)y → sabit katsayılı',
    algorithm: [
      'Her $y^{(m)}$ türevinin yanında tam olarak aynı $x^m$ kuvvetinin durduğunu doğrulayın ($x>0$).',
      '$x = e^t$ (yani $t = \\ln x$) dönüşümünü yapın ve $D_t = \\frac{d}{dt}$ gösterimini kullanın.',
      "Blokları (artık solda $e^t$ çarpanı **olmadan**!) değiştirin: $xy' = D_t y$, $x^2 y'' = D_t(D_t-1)y$, $x^3 y''' = D_t(D_t-1)(D_t-2)y$; sağ tarafta $x = e^t$ yazın.",
      'Elde edilen **sabit katsayılı** lineer DD’yi $y(t)$’ye göre çözün.',
      'Ters dönüşümü yapın: $t = \\ln x$ ve $e^{rt} = x^r$.',
    ],
    theory: [
      {
        heading: 'Cauchy–Euler denklemi nasıl tanınır?',
        body: "Cauchy–Euler denklemi (*equidimensional equation*), **her zaman** sabit katsayılılara indirgenen en ünlü değişken katsayılı DD sınıfıdır! Kesin kuralıyla anında tanınır: **her $y^{(m)}$ türevinin önünde aynı $m$ mertebesine sahip $x^m$ kuvveti vardır** (yanındaki $a_i$ sayısal çarpanı herhangi bir sabittir). Örneğin: $x^2 y'' + 5xy' - 4y = x^3$.",
        formula: "a_0 x^n y^{(n)} + a_1 x^{n-1} y^{(n-1)} + \\dots + a_{n-1} x y' + a_n y = F(x)",
      },
      {
        heading: '$x = e^t$ dönüşümünün türetimi (solda neden $e^t$ YOKTUR?)',
        body: '$x > 0$ varsayalım ve $t = \\ln x$ (yani **$x = e^t$**) yeni değişkenini tanımlayalım. Bu durumda $\\frac{dt}{dx} = \\frac{1}{x}$ olur. Zincir kuralıyla birinci türevi hesaplayalım:',
        formula: "\\frac{dy}{dx} = \\frac{dy}{dt}\\cdot\\frac{dt}{dx} = \\frac{1}{x}\\frac{dy}{dt} \\implies \\mathbf{x\\frac{dy}{dx} = \\frac{dy}{dt} = D_t y}",
        bullets: [
          'Solda $x$ ile çarpmak $\\frac{1}{x}$’i tamamen \"yuttu\" — solda hiçbir $e^t$ **kalmaz**!',
          'İkinci türevi hesaplayalım: $\\frac{d^2y}{dx^2} = \\frac{1}{x}\\frac{d}{dt}\\left(\\frac{1}{x}\\frac{dy}{dt}\\right) = \\frac{1}{x}\\left(-\\frac{1}{x^2}\\frac{dx}{dt}\\frac{dy}{dt} + \\frac{1}{x}\\frac{d^2y}{dt^2}\\right) = \\frac{1}{x^2}\\left(\\frac{d^2y}{dt^2} - \\frac{dy}{dt}\\right)$.',
          "$x^2$ ile çarpınca payda yine tamamen sadeleşir: $x^2 y'' = (D_t^2 - D_t)y = D_t(D_t - 1)y$!",
        ],
      },
      {
        heading: 'Altın dönüşüm ve ters yerine koyma tablosu',
        body: 'Bu tabloyu tüm mertebeler için kullanın ($D_t = \\frac{d}{dt}$):',
        table: {
          headers: ['Orijinal DD’de ($x$’e göre)', '$x = e^t$ dönüşümünden sonra ($t$’ye göre)'],
          rows: [
            ["$x\\,y'$", '$D_t y$'],
            ["$x^2\\,y''$", '$D_t(D_t - 1)y = (D_t^2 - D_t)y$'],
            ["$x^3\\,y'''$", '$D_t(D_t - 1)(D_t - 2)y$'],
            ['$x^m\\,y^{(m)}$', '$D_t(D_t - 1)\\cdots(D_t - m + 1)y$'],
            ['Sağ taraf $F(x)$', '$F(e^t)$ (örneğin $x^3 \\to e^{3t}$, $\\ln x \\to t$)'],
          ],
        },
        bullets: [
          '**Ters dönüşüm sözlüğü:** $e^{rt} \\to x^r$; $\\;e^{-rt} \\to x^{-r} = \\frac{1}{x^r}$; $\\;t \\to \\ln x$; $\\;t\\,e^{rt} \\to x^r \\ln x$; $\\;\\cos(bt) \\to \\cos(b\\ln x)$.',
          'Sağ taraf $F(e^t) \\neq 0$ ise, $t$’ye göre elde edilen sabit katsayılı DD’yi Ders 10 veya Ders 12 yöntemleriyle çözün.',
        ],
        callout: {
          kind: 'warning',
          text: 'İki tuzağa karşı dikkatli olun: (1) dönüşümde solda $e^t$ çarpanı **yoktur** ($e^t D_t y$ değil, $xDy = D_t y$); (2) Ders 12’nin orijinal slaydının son satırında $(D - m - 1)$ dizgi hatası vardır — matematiksel olarak doğrusu **$(D_t - m + 1)$**’dir!',
        },
      },
    ],
    examples: cauchyEulerExamples,
  },
];
