import type { Topic } from '../../../../types/course';
import { classificationExamples, familyOfCurvesExamples } from '../examples/lecture01';

export const basicsTopics: Topic[] = [
  {
    id: 'classification',
    branchId: 'basics',
    title: 'DD Sınıflandırması ve Çözüm Türleri',
    titleEn: 'Classification & Solutions',
    sourcePdf: 'diff eq 26 27 1.pdf',
    totalLectureExamples: classificationExamples.length,
    generalFormLatex: "F(x, y, y', \\dots, y^{(n)}) = 0",
    previewExampleLatex: "(y'')^{2/3} = 1 + y'",
    shortHint: 'Tür (ADD/KDD), mertebe, derece, lineerlik ve tekil çözümler',
    algorithm: [
      'Bağımsız değişken sayısını kontrol edin: bir tane ise adi diferansiyel denklem (**ADD / ODE**), iki veya daha fazla (kısmi türevler) ise **KDD / PDE**.',
      '**Mertebeyi** (*order*) bulun — denklemde yer alan en yüksek türevin sırasıdır.',
      'Denklem tüm türevlere göre polinom biçimine getirilebiliyorsa (köklerden ve kesirli üslerden kurtulunabiliyorsa), **derece** (*degree*) en yüksek mertebeli türevin üssüne eşittir.',
      "**Lineerliği** kontrol edin: $y, y', \\dots, y^{(n)}$ yalnızca birinci kuvvetten yer almalı, birbirleriyle çarpılmamalı ve lineer olmayan fonksiyonların ($\\sin y, e^{y'}$ vb.) içinde bulunmamalıdır.",
      'Katsayıları (sabit veya değişken) ve **homojenliği** ($b(x) \\equiv 0$ ise homojen, aksi hâlde homojen olmayan) belirleyin.',
    ],
    theory: [
      {
        heading: 'Sıfırdan diferansiyel denklem nedir?',
        body: "Sıradan bir cebirsel denklem (örneğin $x^2 - 4 = 0$) bir $x$ **sayısı** bulmamızı ister. Bir diferansiyel denklem ise fonksiyonun kendisi, bağımsız değişken $x$ ve değişim hızları olan türevleri $y', y'', \\dots, y^{(n)}$ arasındaki ilişkiyi bilerek bir $y(x)$ **fonksiyonu** bulmamızı ister.\n\nEn basit örnek: $y' = 2x$ ifadesi kelimenin tam anlamıyla \"hangi fonksiyonun türevi $2x$'e eşittir?\" diye sorar. Cevap tek bir sayı ya da tek bir fonksiyon değil, $C$ herhangi bir sabit olmak üzere $y(x) = x^2 + C$ şeklindeki bütün bir eğri ailesidir.",
        formula: "F\\!\\left(x,\\, y,\\, \\frac{dy}{dx},\\, \\dots,\\, \\frac{d^n y}{dx^n}\\right) = 0",
        bullets: [
          '**ADD (*Ordinary DE*, Adi Diferansiyel Denklem):** bilinmeyen $y$ fonksiyonu yalnızca **tek** bir bağımsız $x$ değişkenine bağlıdır. Bu derste ele alınan denklemler ADD türündedir.',
          '**KDD (*Partial DE*, Kısmi Diferansiyel Denklem):** $u(x, t)$ fonksiyonu **birden fazla** değişkene bağlıdır; bu nedenle denklemde $\\frac{\\partial u}{\\partial x}, \\frac{\\partial u}{\\partial t}$ kısmi türevleri yer alır (örneğin ısı iletimi veya dalga denklemi).',
        ],
      },
      {
        heading: 'Mertebe (*order*) ve derece (*degree*) — karıştırmayın',
        body: "Bu iki kavram yeni başlayanlar tarafından sıkça karıştırılır. **Mertebe**, denklemdeki en yüksek türevin numarasıdır. Örneğin $y'' + (y')^5 = 0$ denkleminde en yüksek türev ikinci türev ($y''$) olduğu için mertebe $5$ değil, **$2$**'dir.\n\n**Derece** ise, köklerden, paydada türev içeren kesirlerden ve kesirli üslerden kurtulduktan, yani denklemi $y', y'', \\dots$ değişkenlerine göre bir polinom olarak yazdıktan **sonra**, **en yüksek mertebeli** türevin üzerinde bulunan üs (kare, küp vb.) değeridir.",
        table: {
          headers: ['Denklem', 'Mertebe', 'Derece', 'Neden?'],
          rows: [
            ["$y'' + (y')^5 + y = 0$", '$2$', '$1$', "En yüksek türev $y''$ birinci kuvvettedir; 5 üssü daha düşük mertebeli $y'$ türevine aittir."],
            ["$(y'')^{2/3} = 1 + y'$", '$2$', '$2$', "Her iki tarafın küpünü alırız: $(y'')^2 = (1 + y')^3$. Böylece $y''$ türevinin üssü $2$ olur."],
            ["$\\sin(y') + y = 0$", '$1$', 'tanımsız', "$y'$ türevi transandantal $\\sin$ fonksiyonunun içindedir — polinom elde edilemez."],
            ["$y''' + e^{y'} = x$", '$3$', 'tanımsız', "$y'''$ birinci kuvvetten olsa da $e^{y'}$ nedeniyle denklem $y'$ değişkenine göre polinom değildir."],
          ],
        },
        callout: {
          kind: 'warning',
          text: "En yüksek mertebeli türev düzgün dursa bile, **daha düşük** mertebeli bir türev $\\sin$, $\\cos$, $\\ln$ veya $e^{(\\cdot)}$ içine girmişse tüm denklemin derecesi **tanımsız** kabul edilir. Mertebe ise her zaman tanımlıdır.",
        },
      },
      {
        heading: 'Lineerlik, katsayılar ve homojenlik',
        body: 'Lineer denklemler, düzgün ve evrensel bir teoriye sahip olan temel sınıftır. $n$. mertebeden bir lineer DD aşağıdaki kalıba kesin olarak uymalıdır: bilinmeyen $y$ fonksiyonu ve tüm türevleri **yalnızca birinci dereceden** yer alır, **birbirleriyle çarpılmaz** ve **lineer olmayan fonksiyonların içinde bulunmaz**.',
        formula: "a_0(x)\\frac{d^n y}{dx^n} + a_1(x)\\frac{d^{n-1}y}{dx^{n-1}} + \\dots + a_{n-1}(x)\\frac{dy}{dx} + a_n(x)y = b(x), \\qquad a_0(x) \\not\\equiv 0",
        bullets: [
          '**$a_0(x), \\dots, a_n(x)$ katsayıları** $x$ değişkenine bağlı istediği kadar karmaşık fonksiyonlar (örneğin $\\sin x$, $x^3 e^x$, $\\ln x$) olabilir — bu durum lineerliği **bozmaz**! Tüm $a_i$ katsayıları yalnızca sayıysa denklem **sabit katsayılı** (*constant coefficients*), aksi hâlde **değişken katsayılı** (*variable coefficients*) olarak adlandırılır.',
          '**Lineerliği bozan terimler:** $y^2$, $(y\')^3$, $y \\cdot y\'$, $\\sin y$, $e^y$, $\\sqrt{y}$, $\\frac{1}{y}$ gibi ifadeler.',
          '**Homojenlik (*homogeneity*):** lineer bir DD için yalnızca \"serbest\" sağ tarafa, yani $b(x)$ terimine ($y$ ve türevlerini içermeyen kısma) bakarız. $b(x) \\equiv 0$ ise denklem **homojen** (*homogeneous*), aksi hâlde **homojen olmayan** (*nonhomogeneous*) denklemdir.',
        ],
      },
      {
        heading: 'Üç çözüm türü ve bunları kontrol etme yöntemi',
        body: '$n$. mertebeden bir denklemi her integre edişimizde bir keyfi sabit ortaya çıkar. Bu yüzden \"tam\" çözüm tam olarak $n$ bağımsız sabit içerir. Geometrik olarak bu tek bir eğri değil, düzlemi dolduran bütün bir eğri ailesidir.',
        table: {
          headers: ['Çözüm türü', 'Sabit sayısı', 'Anlamı ve geometrik rolü'],
          rows: [
            ['Genel (*General solution*)', '$n$ bağımsız sabit $c_1, \\dots, c_n$', 'Ana eğri ailesini tanımlar (örneğin $y = (x+c)^2$ — $Ox$ eksenine teğet tüm paraboller).'],
            ['Özel (*Particular solution*)', '$0$ (sabitler belirlenmiştir)', 'Aileden tek bir belirli eğri, örneğin $c = 2$ için: $y = (x+2)^2$.'],
            ['Tekil (*Singular solution*)', '$0$ (genel çözüme dâhil değildir)', "Denklemi sağlayan ama hiçbir sonlu $c$ değeri için **elde edilemeyen** zarf veya \"kayıp\" eğri ($(y')^2 - 4y = 0$ için $y = 0$ doğrusu)."],
          ],
        },
        callout: {
          kind: 'tip',
          text: 'Sınavda cevabı kontrol etmek 20 saniye sürer: aday fonksiyonu alın, gereken sayıda türevini hesaplayın, orijinal DD’nin her iki tarafına yazın ve sol ile sağ tarafın özdeş olduğunu doğrulayın.',
        },
      },
    ],
    examples: classificationExamples,
  },
  {
    id: 'family-of-curves',
    branchId: 'basics',
    title: 'Eğri Ailesinin DD’si, BDP ve SDP',
    titleEn: 'Family of Curves, IVP & BVP',
    sourcePdf: 'diff eq 26 27 1.pdf',
    totalLectureExamples: familyOfCurvesExamples.length,
    generalFormLatex: "H(x,y,c)=0 \\Rightarrow F(x,y,y')=0",
    previewExampleLatex: 'y = cx^2',
    shortHint: 'Türev alarak parametrelerin yok edilmesi; başlangıç ve sınır değer problemleri',
    algorithm: [
      '$H(x,y,c_1,\\dots,c_n)=0$ eğri ailesindeki bağımsız keyfi sabit sayısını ($n$) belirleyin.',
      'Eşitliğin $x$’e göre kapalı türevini tam olarak $n$ kez alın — $n+1$ denklemli bir sistem elde edersiniz.',
      'Bu sistemden tüm $c_1, \\dots, c_n$ parametrelerini yok edin — geriye $n$. mertebeden bir DD kalacaktır.',
      '**BDP** (tek bir $x_0$ noktasındaki başlangıç koşulları) ve **SDP** (farklı noktalardaki sınır koşulları) problemlerinde önce genel çözümü bulun, ardından koşulları yerine yazarak sabitleri belirleyin.',
    ],
    theory: [
      {
        heading: 'Bir eğri ailesinden neden DD oluştururuz?',
        body: 'Normalde \"ileri\" yönde ilerleriz: bir diferansiyel denklem verilir ve $c_1, \\dots, c_n$ sabitli çözüm ailesini buluruz. Bu bölümün görevi ise **ters yöne** gitmektir: geometrik bir eğri ailesi verilir (örneğin $y = cx^2$ parabolleri veya merkezi orijinde olan $x^2 + y^2 = r^2$ çemberleri) ve parametrenin değerinden bağımsız olarak ailedeki **her** eğrinin sağladığı tek bir diferansiyel denklem aranır.',
        formula: "H(x,y,c) = 0 \\xrightarrow{\\;\\frac{d}{dx}\\;} H_x(x,y,c) + H_y(x,y,c)\\,y' = 0",
        bullets: [
          '**1 parametre** ($c$) olduğunda **1 kez** türev alırız: $2$ denklemli bir sistem (orijinal ve türevi) elde eder, $c$’yi yok ederiz — **1. mertebeden** DD çıkar.',
          '**2 parametre** ($c_1, c_2$) olduğunda **2 kez** türev alırız: $3$ denklemli bir sistem elde eder, iki sabiti de yok ederiz — **2. mertebeden** DD çıkar.',
          'Bazen parametre ayrı bir toplama terimi olarak durur ($3x^2 - y^2 = c$ gibi) ve daha ilk türevde hemen yok olur!',
        ],
      },
      {
        heading: 'Basit püf nokta: \"bağımsız\" sabitler',
        body: "Ailenin yazılımına dikkat edin: $n$'yi saymadan önce iki sabitin tek bir sabitte birleştirilip birleştirilemeyeceğini kontrol edin. Örneğin $y = c_1 e^{x + c_2} = (c_1 e^{c_2}) e^x = C e^x$ aslında **tek parametreli** bir ailedir; çünkü $c_1$ ve $c_2$ her zaman $C = c_1 e^{c_2}$ şeklinde tek bir birleşimde görünür. Dolayısıyla DD de 2. mertebeden değil, 1. mertebeden ($y' - y = 0$) olacaktır!",
        callout: {
          kind: 'warning',
          text: 'Elde edilen son diferansiyel denklemde **tek bir $c$ parametresi bile** kalmamalıdır. Eğer kaldıysa, parametreyi orijinal denklemden çekip türevi alınmış denklemde yerine yazmanız gerekir.',
        },
      },
      {
        heading: 'Doğrudan integrasyon $y^{(n)} = f(x)$',
        body: 'En basit diferansiyel denklem sınıfı, sağ tarafın yalnızca $x$’e bağlı olduğu ve $y$’nin bulunmadığı durumdur. Burada özel bir dönüşüm gerekmez: **her adımda** yeni bir keyfi sabit eklemeyi unutmadan art arda tam $n$ kez $x$’e göre integre ederiz.',
        formula: "y'' = f(x) \\implies y' = \\int f(x)\\,dx + C_1 \\implies y = \\iint f(x)\\,dx\\,dx + C_1 x + C_2",
        callout: {
          kind: 'tip',
          text: 'Sık yapılan hata, tüm sabitleri en sonda $+C_1 x + C_2$ yerine $+C_1 + C_2$ şeklinde yazmaktır. Sabiti her integrasyondan hemen sonra ekleyin!',
        },
      },
      {
        heading: 'Başlangıç Değer Problemi (BDP / IVP) ve Sınır Değer Problemi (SDP / BVP)',
        body: 'Genel çözüm $c_1, \\dots, c_n$ sabitlerini içerir; ancak fizik ve mühendislikteki gerçek problemlerde **tek bir** yörüngeyi seçmek gerekir. Bunun için DD’ye ek koşullar eklenir.',
        table: {
          headers: ['Problem türü', 'Koşullar nerede verilir?', '2. mertebe DD örneği', 'Sezgisel anlamı'],
          rows: [
            ['**BDP / IVP** (*Initial-Value Problem*, Başlangıç Değer Problemi)', 'Tüm koşullar **tek** bir $x_0$ noktasında', "$y(0) = 1,\\; y'(0) = -3$", 'Başlangıcı biliyoruz: cisim $t=0$ anında neredeydi ve hangi hızla fırlatıldı?'],
            ['**SDP / BVP** (*Boundary-Value Problem*, Sınır Değer Problemi)', 'Koşullar **iki veya daha fazla** noktada', '$y(0) = 0,\\; y(\\pi) = 2$', 'Uçları biliyoruz: tel veya kiriş sol ve sağ kenarlarda nerede sabitlendi?'],
          ],
        },
        callout: {
          kind: 'tip',
          text: "Düzgün lineer denklemlerde BDP için çözüm genellikle vardır ve tektir. Ancak SDP'nin hiç çözümü olmayabilir veya sonsuz sayıda çözümü olabilir (örneğin $y(0)=0, y(\\pi)=0$ koşullu $y''+y=0$ denkleminin her $c_2$ için $y = c_2\\sin x$ çözümü vardır).",
        },
      },
    ],
    examples: familyOfCurvesExamples,
  },
];
