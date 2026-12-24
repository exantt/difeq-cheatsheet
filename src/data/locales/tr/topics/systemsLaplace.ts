import type { Topic } from '../../../../types/course';
import {
  systemsEliminationExamples,
  systemsNormalMatrixExamples,
} from '../examples/lecture13';
import {
  laplaceBasicsExamples,
  laplaceOdeSystemsExamples,
} from '../examples/lecture14';

export const systemsLaplaceTopics: Topic[] = [
  {
    id: 'systems-normal-matrix',
    branchId: 'systems-laplace',
    title: 'Normal ve Matris Biçimi',
    titleEn: 'Normal & Matrix Form',
    sourcePdf: 'diff eq 26 27 13sol .pdf',
    totalLectureExamples: systemsNormalMatrixExamples.length,
    generalFormLatex: "\\mathbf{x}' = A(t)\\mathbf{x} + \\mathbf{F}(t)",
    previewExampleLatex: "y^{(4)}+3y''-\\sin(t)y'+8y=t^2",
    shortHint: 'n. mertebe DD’yi 1. mertebe sisteme indirgeme ve matrislerle yazım',
    algorithm: [
      "$n$. mertebe DD'yi 1. mertebe sisteme indirgemek için $n$ yeni fonksiyon tanımlayın: $x_1 = y,\\; x_2 = y',\\; \\dots,\\; x_n = y^{(n-1)}$.",
      "Açık bağlantı zincirini yazın: $x_1' = x_2,\\; x_2' = x_3,\\; \\dots,\\; x_{n-1}' = x_n$.",
      "En yüksek $y^{(n)} = x_n'$ türevini orijinal DD'den $t$ ve $x_1, \\dots, x_n$ cinsinden çekin.",
      "Başlangıç koşullarını ($y(0), y'(0), \\dots$) doğrudan $x_1(0), x_2(0), \\dots$ üzerine aktarın.",
      'Sistemi matris biçiminde yazmak için bilinmeyenlerin katsayılarını $A(t)$ matrisinde, serbest fonksiyonları ise $\\mathbf{F}(t)$ vektöründe toplayın.',
    ],
    theory: [
      {
        heading: 'Neden tek bir DD’den sisteme geçeriz?',
        body: 'Gerçek fizik, biyoloji ve ekonomide nadiren tek bir büyüklük kendi başına değişir: genelde **$x$’in değişim hızı $y$’ye, $y$’nin değişim hızı da $x$’e bağlıdır** (örneğin av–avcı, iki bağlı sarkaç, elektrik mühendisliğinde iki devre). İşte bu bir **diferansiyel denklem sistemidir**.\n\nAyrıca yüksek $n$ mertebeli **herhangi** bir lineer DD de **$n$ tane birinci mertebe denklemden oluşan bir sistem** olarak yeniden yazılabilir — ve denklemler bilgisayarda tam olarak bu biçimde saklanıp sayısal olarak (Euler, Runge–Kutta vb. yöntemlerle) çözülür.',
      },
      {
        heading: 'Normal biçim ve matris yazılımı',
        body: "**Normal biçimde** (*normal form*) her denklemin sol tarafında yalnızca **tek bir birinci türev** bulunur; sağ tarafında ise tüm bilinmeyen fonksiyonların lineer birleşimi ve $t$'ye bağlı serbest terim yer alır. Bu gösterim tek bir vektörel eşitliğe kolayca sıkıştırılır: $\\mathbf{x}' = A(t)\\mathbf{x} + \\mathbf{F}(t)$:",
        formula:
          "\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} a_{11}(t) & a_{12}(t) \\\\ a_{21}(t) & a_{22}(t) \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} + \\begin{pmatrix} F_1(t) \\\\ F_2(t) \\end{pmatrix}",
        bullets: [
          "$\\mathbf{F}(t) \\equiv \\mathbf{0}$ ise sistem **homojen** (*homogeneous*) olarak adlandırılır: $\\mathbf{x}' = A(t)\\mathbf{x}$.",
          "$A(t)$ matrisinde sütun sırası kesindir: $i$. satır $x_i'$ denklemine, $j$. sütun $x_j$'nin katsayısına karşılık gelir (değişken denklemde yoksa matrise **$0$** koyarız!).",
        ],
      },
      {
        heading: '$n$. mertebe DD, 1. mertebe sisteme nasıl indirgenir?',
        body: "Basit \"durum değişkenleri zinciri\" kuralını aklınızda tutun: $n$. mertebeden bir denklem için tam olarak **$n$** tane yeni harfe ihtiyacımız vardır ($y$ fonksiyonunun kendisinden $(n-1)$. türevine kadar). Örneğin 3. mertebe için $u = y,\\; v = y',\\; w = y''$ tanımlarız — ilk iki denklem ($u' = v,\\; v' = w$) otomatik olarak yazılır, üçüncüsü ($w' = y'''$) ise orijinal DD'den en yüksek türevin yalnız bırakılmasıyla elde edilir.",
        callout: {
          kind: 'tip',
          text: "Terimleri sağ tarafa taşırken tüm işaretlere mutlaka dikkat edin! Denklem $y'' + 3y' - 2y = t$ ise $y'' = t - 3y' + 2y \\implies v' = 2u - 3v + t$ olur.",
        },
      },
    ],
    examples: systemsNormalMatrixExamples,
  },
  {
    id: 'systems-elimination',
    branchId: 'systems-laplace',
    title: 'Sistemler İçin Operatörle Yok Etme Yöntemi',
    titleEn: 'Operator Elimination',
    sourcePdf: 'diff eq 26 27 13sol .pdf',
    totalLectureExamples: systemsEliminationExamples.length,
    generalFormLatex: '(L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2',
    previewExampleLatex: "x' = y,\\; y' = x",
    shortHint: 'Sistemi D = d/dt üzerinden yazıp bir bilinmeyeni yok ederiz',
    algorithm: [
      'Sistemin tüm denklemlerini ($D = \\frac{d}{dt}$) operatör biçiminde yazın; $x$ ve $y$ içeren terimleri solda, $t$ fonksiyonlarını sağda toplayın.',
      'Operatörleri çapraz uygulayarak bir bilinmeyeni (örneğin $y$’yi) yok edin: $(L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2$.',
      'Elde edilen sabit katsayılı tek lineer DD’yi çözüp $x(t)$’yi bulun.',
      "İkinci $y(t)$ fonksiyonunu sistemin en basit denkleminde yerine yazarak bulun (cebirsel olarak veya $x'$ türevi üzerinden çekilebiliyorsa).",
      '**Bağımsız** keyfi sabit sayısının $L_1 L_4 - L_2 L_3$ operatörünün mertebesiyle çakıştığından emin olun! Yanlış denklemde yerine koyup \"fazladan\" sabit çıktıysa, ikinci denklemde yerine koyarak diğerleri cinsinden ifade edin.',
    ],
    theory: [
      {
        heading: 'Sezgi: lisedeki yok etme yöntemi, ama $D$ operatörüyle',
        body: '7. sınıfta $\\begin{cases} ax + by = f_1 \\\\ cx + dy = f_2 \\end{cases}$ iki denklemli sistemi nasıl çözdüğünüzü hatırlıyor musunuz? 1.’yi $d$ ile, 2.’yi $b$ ile çarpıp çıkarırdık — $y$ yok olurdu!\n\n**Sabit katsayılı** lineer DD sistemlerinde $L_1, L_2, L_3, L_4$ operatörleri ($D = \\frac{d}{dt}$ polinomları) **değişmelidir** ($L_4 L_2 = L_2 L_4$ — Ders 8!). Bu nedenle aynı şekilde çapraz işlem yaparak tek bir bilinmeyen için **tek bir sıradan DD** elde edebiliriz:',
        formula:
          '\\begin{cases} L_1 x + L_2 y = f_1(t) \\\\ L_3 x + L_4 y = f_2(t) \\end{cases} \\implies \\begin{cases} (L_1 L_4 - L_2 L_3)x = L_4 f_1 - L_2 f_2 \\\\ (L_1 L_4 - L_2 L_3)y = L_1 f_2 - L_3 f_1 \\end{cases}',
      },
      {
        heading: 'Önemli: operatörü sağ tarafa da uygulamayı unutmayın!',
        body: 'Yeni başlayanların sık hatası: sola $(L_1 L_4 - L_2 L_3)x$ yazıp sağda eski $f_1, f_2$’yi bırakmak! Unutmayın: **birinci denkleme** $L_4 = D - 3$ operatörünü uyguladıysanız, onu $f_1(t)$ sağ tarafına da uygulamak zorundasınız: örneğin $(D - 3)(e^{2t}) = 2e^{2t} - 3e^{2t} = -e^{2t}$!',
      },
      {
        heading: 'Kaç keyfi sabit olmalı (ve \"fazladan\" sabitler nereden çıkar)?',
        body: 'Sistemin genel çözümündeki gerçek bağımsız keyfi sabit sayısı **her zaman $\\Delta = L_1 L_4 - L_2 L_3$ determinant operatörünün mertebesine eşittir**. (Örneğin standart bir 1. mertebe $2\\times 2$ sistem için $\\Delta$’nın mertebesi $2$’dir; örnek 5’teki 2. mertebe sistem için $4$’tür.)',
        bullets: [
          '**$y(t)$’yi bulmanın en iyi yolu:** $y(t)$’yi denklemlerden birinden önceden bulunmuş $x(t)$ ve türevleri cinsinden **cebirsel olarak** çekmektir (o zaman integrasyon gerekmez — fazladan sabit kesinlikle çıkmaz!).',
          '**İntegre etmeniz gerektiyse** (veya ikinci $(L_1L_4 - L_2L_3)y = \\dots$ DD’sini ayrı çözdüyseniz), **fazladan** $c_3, c_4$ sabitleri ortaya çıkar. $(x(t), y(t))$ çiftini mutlaka orijinal sistemde yerine yazıp fazladan sabitleri ana $c_1, c_2$ sabitleri cinsinden ifade edin!',
          '**Bonus:** yok etme işlemine başlamadan önce denklemlerin doğrudan toplanıp çıkarılamayacağını kontrol edin (örnek 6’daki gibi: $2y\'$ ve $3x$ anında sadeleşti!).',
        ],
        callout: {
          kind: 'warning',
          text: '$D$ üzerinden operatörle yok etme yöntemi **yalnızca sabit katsayılılarda** çalışır (çünkü değişken operatörler değişmeli değildir). $t = 0$’da bir başlangıç değer problemi verildiyse, sistemi **Laplace dönüşümüyle** (Ders 14) çözmek çoğu zaman daha hızlıdır!',
        },
      },
    ],
    examples: systemsEliminationExamples,
  },
  {
    id: 'laplace-basics',
    branchId: 'systems-laplace',
    title: 'Laplace: Tablo, L⁻¹ ve Konvolüsyon',
    titleEn: 'Laplace Basics & Convolution',
    sourcePdf: 'diff eq 26 27 14 (1).pdf',
    totalLectureExamples: laplaceBasicsExamples.length,
    generalFormLatex: 'F(s) = \\int_0^\\infty e^{-st} f(t)\\,dt',
    previewExampleLatex: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s+4}{s^2+4s+8}\\right\\}',
    shortHint: 'İleri ve ters dönüşümler, kaydırma, s’e göre türev ve konvolüsyon',
    algorithm: [
      'Doğrudan $\\mathcal{L}\\{f(t)\\}$ dönüşümü için lineerlik, temel fonksiyonlar tablosu ve kaydırma / $t^n$ ile çarpma özelliklerini kullanın.',
      'Ters $\\mathcal{L}^{-1}\\{F(s)\\}$ dönüşümü için önce paydayı kontrol edin:',
      '— payda reel çarpanlara **ayrılmıyorsa** ($s^2 + ps + q$), $(s-a)^2 + b^2$ şeklinde **tam kareye tamamlayın** ve payı $(s-a)$ ile $b$’ye uydurun;',
      '— **ayrılıyorsa**, **basit kesirlere ayırma** (*partial fractions*) yöntemini uygulayın;',
      '— orijinalleri basit olan bir $F(s)G(s)$ çarpımı varsa **konvolüsyon teoremini** kullanabilirsiniz: $(f*g)(t) = \\int_0^t f(\\tau)g(t-\\tau)\\,d\\tau$.',
    ],
    theory: [
      {
        heading: 'Laplace dönüşümü neden gereklidir (logaritma benzetmesi)?',
        body: 'Logaritmanın karmaşık **çarpmayı** basit **toplamaya** nasıl çevirdiğini hatırlayın ($\\ln(ab) = \\ln a + \\ln b$): logaritma dünyasına geç → topla → $e^x$ ile geri dön.\n\n**Laplace dönüşümü** $\\mathcal{L}$, diferansiyel denklemler için aynı şeyi yapar: $f(t)$ ($t > 0$) zaman fonksiyonunu $s$ parametresinin bir fonksiyonuna — **$F(s) = \\mathcal{L}\\{f(t)\\}$** — taşır. $s$-dünyasında **türev alma işlemleri sıradan $s$ ile çarpmaya dönüşür**, bu nedenle DD bir lise cebir denklemine indirgenir! Onu $F(s)$ için çözdükten sonra $\\mathcal{L}^{-1}\\{F(s)\\}$ ters dönüşümüyle $t$-dünyasına geri döneriz.',
        formula: 'F(s) = \\mathcal{L}\\{f(t)\\} = \\int_0^\\infty e^{-st} f(t)\\,dt, \\qquad f(t) = \\mathcal{L}^{-1}\\{F(s)\\}',
        bullets: [
          '**Yakınsama bölgesi ($s > a$):** genelleştirilmiş integralin yakınsaması için $e^{-st}$ üstel fonksiyonu $t \\to \\infty$ iken $f(t)$’nin büyümesini \"bastırmalıdır\".',
          '**Lineerlik:** $\\mathcal{L}\\{af + bg\\} = a\\mathcal{L}\\{f\\} + b\\mathcal{L}\\{g\\}$ (ve aynısı $\\mathcal{L}^{-1}$ için de geçerlidir!).',
        ],
      },
      {
        heading: 'Temel Laplace dönüşümleri tablosu',
        body: 'Bu tabloyu çarpım tablosu gibi bilmek gerekir — neredeyse tüm sorular satırlarının birleştirilmesine dayanır:',
        table: {
          headers: ['Orijinal $f(t)$', 'Dönüşüm $F(s) = \\mathcal{L}\\{f(t)\\}$', '$s$ koşulu'],
          rows: [
            ['$1$', '$\\dfrac{1}{s}$', '$s > 0$'],
            ['$t^n$ ($n=0,1,2,\\dots$)', '$\\dfrac{n!}{s^{n+1}}$', '$s > 0$'],
            ['$e^{at}$', '$\\dfrac{1}{s - a}$', '$s > a$'],
            ['$\\sin(at)$', '$\\dfrac{a}{s^2 + a^2}$', '$s > 0$'],
            ['$\\cos(at)$', '$\\dfrac{s}{s^2 + a^2}$', '$s > 0$'],
            ['$t^n e^{at}$', '$\\dfrac{n!}{(s - a)^{n+1}}$', '$s > a$'],
            ['$e^{at}\\sin(bt)$', '$\\dfrac{b}{(s - a)^2 + b^2}$', '$s > a$'],
            ['$e^{at}\\cos(bt)$', '$\\dfrac{s - a}{(s - a)^2 + b^2}$', '$s > a$'],
          ],
        },
      },
      {
        heading: 'Üç temel özellik (kaydırma, $t^n$ ile çarpma, konvolüsyon)',
        body: 'Temel tabloda bulunmayan fonksiyon çarpımlarıyla nasıl çalışılır? (Unutmayın: $\\mathcal{L}\\{fg\\} \\neq \\mathcal{L}\\{f\\}\\mathcal{L}\\{g\\}$!)',
        bullets: [
          '**Birinci kaydırma teoremi ($s$-kaydırması):** $t$-dünyasında $e^{at}$ ile çarpmak $s$-dünyasında sadece $s \\to s - a$ kaydırması yapar: $\\mathcal{L}\\{e^{at}f(t)\\} = F(s - a)$. Örnek: $\\mathcal{L}\\{\\cos 2x\\} = \\frac{s}{s^2+4}$ bilgisinden anında $\\mathcal{L}\\{e^{-x}\\cos 2x\\} = \\frac{s+1}{(s+1)^2+4}$ elde ederiz.',
          "**Dönüşümün türevi ($t^n$ ile çarpma):** $\\mathcal{L}\\{t^n f(t)\\} = (-1)^n \\frac{d^n}{ds^n} F(s)$. $n=1$ için bu sadece $-F'(s)$'dir! Soruda **hem** $e^{at}$ **hem** $t^n$ varsa ($t e^{2t}\\cos 7t$ gibi), önce $\\cos 7t$'ye $-F'(s)$ uygulamak ve **ardından** $s \\to s - 2$ kaydırması yapmak daha kolaydır!",
          '**Konvolüsyon teoremi (*Convolution*):** **$s$-dünyasındaki** çarpım sıradan bir çarpıma değil, $t$-dünyasındaki **konvolüsyon integraline** karşılık gelir: $(f * g)(t) = \\int_0^t f(\\tau)g(t - \\tau)\\,d\\tau$ ve $\\mathcal{L}\\{f * g\\} = F(s)G(s) \\iff \\mathcal{L}^{-1}\\{F(s)G(s)\\} = (f * g)(t)$. Konvolüsyon değişmelidir ($f*g = g*f$), bu yüzden integral altında daha basit fonksiyonun argümanını $(t - \\tau)$ olarak seçin!',
        ],
      },
      {
        heading: 'Ters $\\mathcal{L}^{-1}$ dönüşümü için yöntem nasıl hızlıca seçilir?',
        body: '$F(s)$ kesrinin paydasına bakın:',
        bullets: [
          '**İndirgenemez ikinci derece üç terimli** ($D < 0$, örneğin $s^2 + 4s + 8$): $(s - a)^2 + b^2$ şeklinde **tam kareye tamamlayın**! Ardından payda yapay olarak $(s - a)$ oluşturun (örneğin $s + 4 = (s + 2) + 2$), böylece kesri $e^{at}\\cos bt$ ve $e^{at}\\sin bt$ olarak ayırırsınız.',
          '**Çarpanlara ayrılıyor** ($s^2 + 3s + 2 = (s+1)(s+2)$ veya $s^3 + 3s^2 = s^2(s+3)$ gibi): **basit kesirler** (*partial fractions*) uygulayın.',
          '**Kaydırılmış binomun kuvveti** $\\frac{s}{(s+1)^5}$: uzun uzun ayırmayın — payı sadece $(s + 1) - 1$ diye yazıp terim terim bölün!',
          '**$s$ önündeki katsayı** ($\\frac{1}{3s - 5}$ gibi): önce $3$’ü parantez dışına alın — $\\frac{1}{3}\\cdot\\frac{1}{s - 5/3}$!',
        ],
        callout: {
          kind: 'tip',
          text: '$\\sin$ ve $t^n$ sabitlerini unutmayın: $\\mathcal{L}^{-1}\\{\\frac{3}{s^2+25}\\}$ için payda **$5$** gerekir; bu yüzden $5$ ile çarpıp böler ve $\\frac{3}{5}\\sin 5t$ elde ederiz. Benzer şekilde $\\frac{1}{s^4}$ için **$3! = 6$** faktöriyeli gerekir; sonuç $\\frac{1}{6}t^3$ çıkar.',
        },
      },
    ],
    examples: laplaceBasicsExamples,
  },
  {
    id: 'laplace-ode-systems',
    branchId: 'systems-laplace',
    title: 'Laplace ile BDP ve Sistemlerin Çözümü',
    titleEn: 'Solving IVPs & Systems via Laplace',
    sourcePdf: 'diff eq 26 27 14 (1).pdf',
    totalLectureExamples: laplaceOdeSystemsExamples.length,
    generalFormLatex: "\\mathcal{L}\\{y''\\} = s^2 Y - sy(0) - y'(0)",
    previewExampleLatex: "y'' - 6y' + 5y = 3e^{2t}",
    shortHint: 'DD’yi (veya sistemi) s’ye göre cebire çevirin, Y(s) bulun ve L⁻¹ alın',
    algorithm: [
      'Denklemin her iki tarafına (veya sistemin her denklemine) $\\mathcal{L}$ uygulayın; $t = 0$ başlangıç koşullarını hemen yerine yazın.',
      'Elde edilen **cebirsel** denklemi (veya Cramer/yok etme ile $2\\times 2$ sistemi) $Y(s)$ (ve $X(s)$) için çözün.',
      '$Y(s)$’yi basit kesirlere ayırın (veya tam kareye tamamlayın).',
      '$\\mathcal{L}^{-1}\\{Y(s)\\}$ ters dönüşümünü uygulayın — başlangıç koşulları zaten işlenmiş hazır özel $y(t)$ çözümünü elde edersiniz!',
    ],
    theory: [
      {
        heading: 'Türev neden $s$ ile çarpmaya dönüşür (türetim)?',
        body: "$\\mathcal{L}\\{y'\\} = \\int_0^\\infty e^{-st} y'(t)\\,dt$ tanımını uygulayalım ve **kısmi integrasyon** yapalım ($u = e^{-st}$, $dv = y'(t)\\,dt \\implies du = -s e^{-st}\\,dt$, $v = y(t)$):\n\nSonsuzda $e^{-st} y(t) \\to 0$ olur, alt sınır $t = 0$'da $-y(0)$ kalır ve ikinci integral tam olarak $+s\\mathcal{L}\\{y\\}$'dir! Aynı numarayı $y''$ ve $y'''$ için tekrarlayarak bölümün temel formüllerini elde ederiz:",
        formula: "\\mathcal{L}\\{y'\\} = sY - y(0), \\qquad \\mathcal{L}\\{y''\\} = s^2 Y - sy(0) - y'(0)",
        bullets: [
          "3. mertebe için: $\\mathcal{L}\\{y'''\\} = s^3 Y(s) - s^2 y(0) - sy'(0) - y''(0)$.",
          "İşaret örüntüsüne dikkat edin: $s^n Y$ önünde **artı**, tüm başlangıç değerleri $y(0), y'(0), \\dots$ önünde ise **eksi** vardır ve $s$'nin kuvveti her adımda $1$ azalır!",
        ],
      },
      {
        heading: 'Laplace’ın klasik yöntemlere göre en büyük avantajı',
        body: "Klasik yöntemde (Ders 9–12) **üç** ayrı aşama yapmanız gerekir: $y_h$'yi bul, $y_p$'yi bul, ardından $y_h + y_p$'nin türevini alıp $c_1, c_2$ sabitleri için bir sistem çöz. Laplace yönteminde ise **$y(0), y'(0)$ başlangıç koşulları daha 1. adımda doğrudan içine gömülür** ve $\\mathcal{L}^{-1}\\{Y(s)\\}$ sonrasında hazır nihai cevabı ($c_1, c_2$ olmadan ve ayrı bir $y_p$ aramadan!) doğrudan alırsınız.",
      },
      {
        heading: 'Sistem çözümü ve hızlı kapatma yöntemi (*cover-up*)',
        body: '**Sabit katsayılı lineer DD sistemleri** ve $t = 0$’daki başlangıç koşulları için her denkleme basitçe $\\mathcal{L}$ uygularız: $X(s)$ ve $Y(s)$ için yerine koyma veya Cramer kuralıyla çözülen sıradan bir $2\\times 2$ lise sistemi çıkar. Bu tür sorularda pay ve paydada sıklıkla ortak bir çarpan (örnek 6’daki $(s - 3)$ gibi) sadeleşir — her zaman kontrol edin!',
        callout: {
          kind: 'tip',
          text: "Basit lineer çarpanlar için hızlandırıcı (**cover-up method**): $Y(s) = \\frac{P(s)}{(s - a)(s - b)(s - c)}$ ise $\\frac{A}{s - a}$ önündeki $A$ katsayısı anında bulunur — paydadaki $(s - a)$ parantezini zihninizde **kapatın** ve kalan kesirde $s = a$ yazın! Ve sonda her zaman 5 saniyelik kontrol yapın: bulduğunuz $y(t)$ ve $y'(t)$ ifadelerinde $t = 0$ yazıp soru koşullarıyla karşılaştırın.",
        },
      },
    ],
    examples: laplaceOdeSystemsExamples,
  },
];
