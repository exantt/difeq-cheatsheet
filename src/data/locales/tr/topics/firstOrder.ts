import type { Topic } from '../../../../types/course';
import {
  exactExamples,
  integratingFactorExamples,
  separableExamples,
} from '../examples/lecture02';
import {
  homogeneousExamples,
  linearFirstOrderExamples,
  reducibleHomogeneousExamples,
} from '../examples/lecture03';
import {
  applicationsExamples,
  bernoulliExamples,
  riccatiExamples,
} from '../examples/lecture04';

export const firstOrderTopics: Topic[] = [
  {
    id: 'separable',
    branchId: 'first-order',
    title: 'Değişkenlerine Ayrılabilir Denklemler',
    titleEn: 'Separable Equations',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: separableExamples.length,
    generalFormLatex: '\\frac{dy}{dx} = g(x)h(y)',
    previewExampleLatex: "y' = x(1 + y^2)",
    shortHint: 'y ve dy içeren her şeyi sola, x ve dx içerenleri sağa alın — integre edin',
    algorithm: [
      "Türevi $y' = \\frac{dy}{dx}$ biçiminde yazın ve sağ tarafın $g(x)h(y)$ çarpımına (veya $F(x)dx + G(y)dy = 0$ biçimine) ayrıldığını doğrulayın.",
      'Değişkenleri ayırın: $y$ içeren tüm çarpanları $dy$ tarafına, $x$ içerenleri $dx$ tarafına taşıyın: $\\frac{dy}{h(y)} = g(x)\\,dx$.',
      'Eğer $h(y)$ ifadesine böldüyseniz, $h(y)=0$ köklerini ayrıca kontrol edin — bunlar kaybolmuş (tekil veya sabit) çözümler olabilir.',
      'Her iki tarafı integre edin ve bir tane integrasyon sabiti $C$ ekleyin.',
      'Mümkünse $y$’yi açık olarak çekin (başlangıç koşulu verilmişse yerine yazıp $C$’yi bulun).',
    ],
    theory: [
      {
        heading: 'Yöntemin fikri basitçe nedir?',
        body: 'Değişkenlerine ayrılabilir denklemler (*Separable Equations*), tüm 1. mertebe DD’lerin temelidir. Diğer neredeyse tüm yöntemler (homojen, homojene indirgenebilir, yüksek derecelilerin bir kısmı) akıllıca bir değişken değiştirme ile karmaşık bir denklemi tam da **değişkenlerine ayrılabilir** biçime dönüştürmeyi hedefler.\n\nÖzü basittir: sağ taraf **yalnızca $x$’e bağlı** bir fonksiyon ile **yalnızca $y$’ye bağlı** bir fonksiyonun çarpımına ayrılıyorsa, değişkenleri eşittir işaretinin farklı taraflarına gönderebiliriz — solda $y$ dünyası ($dy$ ile), sağda $x$ dünyası ($dx$ ile) kalır. Ardından her iki taraf da 1. dönemden bildiğimiz sıradan integrallere dönüşür.',
        formula: "\\frac{dy}{dx} = g(x)h(y) \\implies \\int \\frac{dy}{h(y)} = \\int g(x)\\,dx + C",
      },
      {
        heading: '$\\frac{dy}{dx}$ ifadesine neden kesir gibi davranabiliriz?',
        body: "Biçimsel olarak $dy$ ve $dx$ sayı değildir; ancak zincir kuralıyla integrasyon, \"$dx$'i sağa taşımanın\" tamamen meşru olduğunu garanti eder! $H(y)$, $\\frac{1}{h(y)}$ fonksiyonunun bir ilkel fonksiyonuysa (yani $H'(y) = \\frac{1}{h(y)}$):",
        formula: "\\frac{1}{h(y)}\\frac{dy}{dx} = g(x) \\iff \\frac{d}{dx}\\bigl[H(y(x))\\bigr] = g(x) \\iff H(y) = \\int g(x)\\,dx + C",
        bullets: [
          '$M_1(x)N_1(y)\\,dx + M_2(x)N_2(y)\\,dy = 0$ biçimindeki denklemler de ayrılabilirdir: iki tarafı $N_1(y)M_2(x)$ çarpımına böler ve $\\frac{M_1(x)}{M_2(x)}\\,dx + \\frac{N_2(y)}{N_1(y)}\\,dy = 0$ elde ederiz.',
          'İntegrasyon sabiti $C$’yi **bir kez** yazmak yeterlidir (örneğin yalnızca sağda): $C_1$ ve $C_2$ zaten $C = C_2 - C_1$ olarak tek bir sabitte birleşir.',
        ],
      },
      {
        heading: 'Sınavda nasıl tanınır (ve lineer ile nasıl karıştırılmaz)?',
        body: "Ana test şudur: **$x$ ve $y$'yi farklı çarpanlara ayırabiliyor musunuz?** Örneğin $y' = e^{x+y} = e^x \\cdot e^y$ ayrılabilir! Buna karşılık $y' = x + y$ veya $y' = \\sin(x+y)$ **ayrılamaz** (toplam veya sinüs içinden $x$ ve $y$ ayrı parantez-çarpanlara çıkarılamaz).",
        table: {
          headers: ['Denklem', 'Ayrılabilir mi?', 'Yorum'],
          rows: [
            ["$y' = x^2(1 + y^2)$", 'Evet', 'Hazır $g(x)h(y)$ çarpımı.'],
            ["$y' = e^{x - 2y}$", 'Evet', '$e^x \\cdot e^{-2y}$ şeklinde yazın.'],
            ["$y' = x + y$", 'Hayır', 'Toplam — 1. mertebeden lineer DD olarak çözün.'],
            ["$y' = \\frac{x^2 + y^2}{xy}$", 'Hayır', 'Terimler çarpanlara ayrılmaz — homojen DD ($y=vx$).'],
          ],
        },
      },
      {
        heading: 'Kaybolan çözümler, $C$ sabiti ve başlangıç değer problemleri',
        body: '$h(y)$’ye böldüğümüzde örtük olarak $h(y) \\neq 0$ varsayarız. Ancak $h(y_0) = 0$ yapan her $y_0$ sayısı denklemin iki tarafını da $0 = 0$ yapar: çünkü $y(x) \\equiv y_0$ sabit fonksiyonunun türevi sıfırdır ve sağ taraf $g(x)h(y_0) = 0$’dır. Bu \"denge\" çözümlerini mutlaka yazmalı ve herhangi bir $C$ değeri için genel formüle girip girmediklerini kontrol etmelisiniz.',
        callout: {
          kind: 'warning',
          text: "Klasik sınav tuzağı: $y' = 2xy^2$ denkleminde $y^2$’ye böldükten sonra $y = 0$ çözümü kaybolur ve hiçbir sonlu $C$ için $y = -\\frac{1}{x^2 + C}$ formülünden elde edilemez. Ayrıca köklü BDP’lerde ($y(4) = -3$ koşullu $x^2 + y^2 = C$ gibi) dalın **işaretine** dikkat edin: negatif $y(4)$ değeri $y = -\\sqrt{25 - x^2}$ demektir!",
        },
      },
    ],
    examples: separableExamples,
  },
  {
    id: 'exact',
    branchId: 'first-order',
    title: 'Tam Diferansiyel Denklemler',
    titleEn: 'Exact Equations',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: exactExamples.length,
    generalFormLatex: 'M\\,dx + N\\,dy = 0,\\; M_y = N_x',
    previewExampleLatex: '(3x^2+4xy)dx + (2x^2+2y)dy = 0',
    shortHint: '∂M/∂y = ∂N/∂x kontrolünü yapın, sonra F(x,y) = C potansiyelini bulun',
    algorithm: [
      'Denklemi $M(x,y)\\,dx + N(x,y)\\,dy = 0$ biçimine getirin (özellikle $dy$ önünde eksi işareti varsa işaretlere çok dikkat edin!).',
      'Tamlık koşulunu kontrol edin: $M_y = \\frac{\\partial M}{\\partial y}$ ve $N_x = \\frac{\\partial N}{\\partial x}$ hesaplayın. Eşit çıkmalıdır.',
      '$M$’yi $x$’e göre integre edin ($y$’yi sabit sayarak): $F(x,y) = \\int M(x,y)\\,dx + g(y)$.',
      "$F(x,y)$'nin $y$'ye göre türevini alın, $N(x,y)$'ye eşitleyin, $g'(y)$'yi bulun ve integre ederek $g(y)$'yi elde edin.",
      'Genel çözümü kapalı biçimde yazın: $F(x,y) = C$.',
    ],
    theory: [
      {
        heading: 'Sezgi: \"tam diferansiyel\" nereden gelir?',
        body: '$F(x, y)$ yükseklik fonksiyonuna sahip bir arazi haritası hayal edin. $(dx, dy)$ kadar hafifçe hareket ettiğinizde yükseklikteki değişim (tam diferansiyel) $dF = \\frac{\\partial F}{\\partial x}\\,dx + \\frac{\\partial F}{\\partial y}\\,dy$ olur.\n\nEğer $M(x,y)\\,dx + N(x,y)\\,dy = 0$ problemimiz aslında $dF = 0$ şeklinde yazılabiliyorsa, tam olarak bir **eş yükselti eğrisi** boyunca (yüksekliğin değişmediği yerlerde) ilerliyoruz demektir: $F(x, y) = C$! Tüm çözüm, $F_x = M$ ve $F_y = N$ kısmi türevlerinden $F(x, y)$ potansiyel fonksiyonunu geri kazanmaya indirgenir.',
        formula: 'dF(x,y) = F_x\\,dx + F_y\\,dy = M\\,dx + N\\,dy = 0 \\implies F(x,y) = C',
      },
      {
        heading: 'Tamlık kriteri neden tam olarak $M_y = N_x$ şeklindedir?',
        body: 'Karışık kısmi türevlere ilişkin Clairaut (Schwarz) teoremine göre, herhangi bir düzgün $F(x,y)$ fonksiyonu için türev alma sırası önemli değildir: $F_{xy} = F_{yx}$. Mademki $M = F_x$ ve $N = F_y$, o hâlde $M_y = F_{xy}$ ve $N_x = F_{yx}$ olur. Demek ki $\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x}$ koşulu, bir $F(x,y)$ potansiyelinin varlığının şaşmaz dedektörüdür!',
        formula: '\\frac{\\partial M}{\\partial y} = \\frac{\\partial N}{\\partial x} \\quad \\text{(} D \\text{ dikdörtgeninde tamlık koşulu)}',
      },
      {
        heading: 'Hangi taraftan integre etmeli — $M$’den mi, $N$’den mi?',
        body: 'İki yol da tamamen aynı cevabı verir; bu nedenle her zaman integrali daha kolay olanı seçin!',
        bullets: [
          '**$M$ üzerinden yol:** $M$’yi $x$’e göre integre ederiz ($y$’yi sabit sayı gibi tutarak) ve \"bilinmeyen kuyruk\" $g(y)$ ekleriz: $F = \\int M\\,dx + g(y)$. Sonra $F_y = N$ eşitleyip $g(y)$’yi buluruz.',
          '**$N$ üzerinden yol:** eğer $N$ çok daha basit görünüyorsa (örnek 5’teki $(1+x^2)\\,dy$ gibi), önce $N$’yi $y$’ye göre integre eder ve $h(x)$ ekleriz: $F = \\int N\\,dy + h(x)$. Sonra $F_x = M$ eşitleyip $h(x)$’i buluruz.',
          'Neden sadece $C$ sayısı değil de $g(y)$ ekliyoruz? Çünkü yalnızca $y$’ye bağlı **herhangi bir** fonksiyonun $x$’e göre türevi sıfırdır — $x$’e göre integre ederken $y^2$ veya $\\sin y$ gibi terimler \"görünmez\" olur.',
        ],
      },
      {
        heading: 'Sık yapılan hatalar ve yerleşik öz-denetim',
        body: "Tam diferansiyel denklemler yöntemi aritmetik hatalara karşı harika bir yerleşik korumaya sahiptir: $g'(y) = N(x,y) - \\frac{\\partial}{\\partial y}\\int M\\,dx$ hesaplarken **$x$ içeren tüm terimler mutlaka sadeleşmelidir**.",
        callout: {
          kind: 'warning',
          text: 'İki şeye dikkat edin: (1) her zaman $dx$’in yanındaki ($M$) ve $dy$’nin yanındaki ($N$) ifadeyi kontrol edin — sınavda bunların yerlerini sıkça değiştirirler; (2) parantezlerin arasında **eksi** varsa $N$’nin içine alın: $M\\,dx - N_0\\,dy = 0 \\implies N = -N_0$!',
        },
      },
    ],
    examples: exactExamples,
  },
  {
    id: 'integrating-factor',
    branchId: 'first-order',
    title: 'İntegrasyon Çarpanı',
    titleEn: 'Integrating Factor',
    sourcePdf: 'diff eq 26 27 2.pdf',
    totalLectureExamples: integratingFactorExamples.length,
    generalFormLatex: '\\lambda(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx}',
    previewExampleLatex: '(x^2+y^2+x)dx + xy\\,dy = 0',
    shortHint: 'Tam olmayan denklemi tam hâle getirmek için λ(x) veya λ(y) ile çarpın',
    algorithm: [
      '$M_y$ ve $N_x$ değerlerini kontrol edin. Eşit değillerse denklem tam değildir — $\\lambda$ integrasyon çarpanını ararız.',
      '$\\frac{M_y - N_x}{N}$ oranını hesaplayın. **Yalnızca $x$’e** bağlıysa $\\lambda(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)$ olur.',
      'Aksi hâlde $\\frac{M_y - N_x}{-M} = \\frac{N_x - M_y}{M}$ oranını hesaplayın. **Yalnızca $y$’ye** bağlıysa $\\lambda(y) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{-M}\\,dy\\right)$ olur.',
      'Orijinal denklemin **tamamını** $\\lambda$ ile çarpın ve $(\\lambda M)_y = (\\lambda N)_x$ eşitliğini doğrulayın.',
      'Elde edilen tam diferansiyel denklemi çözüp $F(x,y) = C$ bulun.',
    ],
    theory: [
      {
        heading: 'İntegrasyon çarpanı nedir ve neden gereklidir?',
        body: 'Diyelim ki $M_y$ ve $N_x$ değerlerini kontrol ettiniz ve **eşit çıkmadılar** — örneğin denklem bir zamanlar sadeleştirildiği $x$, $y^{-2}$ veya $e^y$ gibi ortak bir çarpanı kaybetmiş olabilir. **İntegrasyon çarpanı** (*integrating factor*) $\\lambda(x,y) \\neq 0$, bu \"kayıp\" çarpanı geri getiren fonksiyondur: tüm denklemi $\\lambda$ ile çarptıktan sonra tamlık koşulu sağlanmaya başlar!',
        formula: '(\\lambda M)_y = (\\lambda N)_x',
      },
      {
        heading: 'İki formül nereden gelir (kısa türetim)?',
        body: '$(\\lambda M)_y = (\\lambda N)_x$ ifadesini çarpım kuralıyla açalım: $\\lambda_y M + \\lambda M_y = \\lambda_x N + \\lambda N_x$.\n\n$\\lambda$’nın **yalnızca $x$’e** bağlı olduğunu varsayarsak $\\lambda_y = 0$ olur ve denklem $\\lambda(x)$ için basit bir değişkenlerine ayrılabilir DD’ye dönüşür:',
        formula: "\\lambda M_y = \\lambda' N + \\lambda N_x \\implies \\frac{\\lambda'}{\\lambda} = \\frac{M_y - N_x}{N} \\implies \\lambda(x) = e^{\\int \\frac{M_y - N_x}{N}\\,dx}",
        bullets: [
          "Aynı şekilde $\\lambda$ **yalnızca $y$'ye** bağlıysa ($\\lambda_x = 0$), $\\frac{\\lambda'}{\\lambda} = \\frac{N_x - M_y}{M} = \\frac{M_y - N_x}{-M}$ elde ederiz.",
          'Bu türetim şunun için faydalıdır: sınavda işareti unutursanız $(\\lambda M)_y = (\\lambda N)_x$ eşitliğinden 10 saniyede çıkarabilirsiniz!',
        ],
      },
      {
        heading: 'İki temel durumun özet tablosu',
        body: 'Uygulamada her zaman önce ilk kesir kontrol edilir; içinde $y$ sadeleşmiyorsa hemen ikincisi hesaplanır.',
        table: {
          headers: ['Kontrol edilecek kesir', 'Geriye ne kalmalı?', 'Çarpan formülü'],
          rows: [
            ['$\\dfrac{M_y - N_x}{N}$', '**Yalnızca $x$** (veya sayı)', '$\\lambda(x) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{N}\\,dx\\right)$'],
            ['$\\dfrac{M_y - N_x}{-M} = \\dfrac{N_x - M_y}{M}$', '**Yalnızca $y$** (veya sayı)', '$\\lambda(y) = \\exp\\!\\left(\\int \\frac{M_y - N_x}{-M}\\,dy\\right)$'],
          ],
        },
        callout: {
          kind: 'warning',
          text: 'Paydada işareti karıştırmak kolaydır! Şu kesin çifti aklınızda tutun: $M_y - N_x$ payını ya **$+N$**’ye (sonuç $\\lambda(x)$) ya da **$-M$**’ye (sonuç $\\lambda(y)$) böleriz. Çarpma sonrasında **her zaman** $(\\lambda M)_y = (\\lambda N)_x$ kontrolü yapın — bu, çarpanın hatasız bulunduğunu garantiler.',
        },
      },
    ],
    examples: integratingFactorExamples,
  },
  {
    id: 'linear-first-order',
    branchId: 'first-order',
    title: '1. Mertebeden Lineer Denklemler',
    titleEn: 'First-Order Linear DEs',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: linearFirstOrderExamples.length,
    generalFormLatex: "y' + p(x)y = q(x)",
    previewExampleLatex: "xy' + 2y = x^2",
    shortHint: 'y′ + p(x)y = q(x) biçimine getirin ve λ = e^{∫p dx} ile çarpın',
    algorithm: [
      "Denklemi $y' + p(x)y = q(x)$ standart biçimine getirin ($y'$ önünde bir fonksiyon varsa tüm denklemi ona **bölün**!).",
      '$\\lambda(x) = e^{\\int p(x)\\,dx}$ integrasyon çarpanını hesaplayın (integralde sabit yazmayız).',
      "Denklemin her iki tarafını $\\lambda(x)$ ile çarpın: sol taraf kendiliğinden $(\\lambda(x)\\,y)'$ türevine toplanır.",
      'İki tarafı da integre edin: $\\lambda(x)\\,y = \\int \\lambda(x)q(x)\\,dx + C$.',
      '$y(x)$’i bulmak için $\\lambda(x)$’e bölün.',
    ],
    theory: [
      {
        heading: '1. mertebeden lineer DD nasıl tanınır?',
        body: "Birinci mertebeden lineer denklem tüm dersin \"iş gücü\"dür: Bernoulli, Riccati, Lagrange denklemleri ve operatör çarpanlara ayırma zincirleri hep ona indirgenir. Ayırt edici özelliği şudur: $y'$ ve $y$ kesinlikle **birinci dereceden** yer alır, çarpılmaz ve sinüs ya da logaritma içine saklanmaz. Buna karşılık $p(x)$ ve $q(x)$ herhangi bir $x$ fonksiyonu olabilir.",
        formula: "y' + p(x)y = q(x)",
        bullets: [
          "**Lineer** DD örnekleri: $y' + xy = x$, $xy' + 2y = x^2$, $(1+x^2)y' + 4xy = (1+x^2)^{-2}$.",
          "$y'$ önünde $a(x) \\neq 1$ katsayısı varsa, **ilk adım** olarak tüm denklemi ($y$'yi ve sağ tarafı da!) $a(x)$'e bölün.",
        ],
      },
      {
        heading: '$\\lambda(x) = e^{\\int p(x)\\,dx}$ integrasyon çarpanı neden işe yarar?',
        body: "Solda $y' + p(x)y$ toplamının durması işimizi zorlaştırıyor. Liseden bildiğimiz çarpımın türevi kuralını hatırlayalım: $(\\lambda y)' = \\lambda y' + \\lambda' y$. Denklemimizi bilinmeyen bir $\\lambda(x)$ fonksiyonuyla çarparsak $\\lambda y' + (\\lambda p)y = \\lambda q$ elde ederiz.\n\n$y$ katsayılarını karşılaştırdığımızda $\\lambda' = \\lambda p$ olmasını isteriz. Bu en basit değişkenlerine ayrılabilir denklemdir: $\\frac{\\lambda'}{\\lambda} = p(x) \\implies \\ln|\\lambda| = \\int p(x)\\,dx \\implies \\lambda(x) = e^{\\int p(x)\\,dx}$! Bu yüzden sol taraf **her zaman** tam olarak $(\\lambda y)'$ tek türevine toplanır:",
        formula: "\\frac{d}{dx}\\bigl[\\lambda(x)\\,y\\bigr] = \\lambda(x)q(x) \\implies y(x) = \\frac{1}{\\lambda(x)}\\left(\\int \\lambda(x)q(x)\\,dx + C\\right)",
      },
      {
        heading: 'Logaritma numaraları ve başlıca tuzaklar',
        body: "Sorularda çok sık $p(x) = \\frac{k}{x}$ veya $p(x) = \\frac{f'(x)}{f(x)}$ karşımıza çıkar. Böyle durumlarda $\\lambda(x)$ hesaplarken sağ tarafı integre etmeden önce **logaritmalı üssü mutlaka sadeleştirin**:",
        bullets: [
          '$e^{k\\ln|x|} = e^{\\ln|x|^k} = |x|^k$ (aralıktaki $x$ işaretini göz önüne alarak mutlak değer işareti genelde kaldırılabilir, örneğin $x>0$ için sadece $x^k$).',
          '$e^{-\\ln x} = \\frac{1}{x}$’tir, $-x$ değil! Önce eksiyi üsse alın: $\\ln(x^{-1})$.',
          '$\\int p(x)\\,dx$ integraline $+C$ sabiti **yazmak gerekmez** — iki tarafta da hemen sadeleşecek sabit bir $e^C$ çarpanı verir.',
        ],
        callout: {
          kind: 'warning',
          text: "Sınavdaki en pahalı iki hata: (1) $p(x)$'i bulmadan önce $y'$ önündeki katsayıya bölmeyi unutmak; (2) son adımda yalnızca integrali $\\lambda(x)$'e bölüp **$C$ sabitini bölmeyi unutmak**! Doğrusu: $y = \\frac{1}{\\lambda}\\int\\lambda q\\,dx + \\frac{C}{\\lambda}$.",
        },
      },
    ],
    examples: linearFirstOrderExamples,
  },
  {
    id: 'homogeneous',
    branchId: 'first-order',
    title: 'Homojen Denklemler',
    titleEn: 'Homogeneous Equations',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: homogeneousExamples.length,
    generalFormLatex: "\\frac{dy}{dx} = g\\!\\left(\\frac{y}{x}\\right)",
    previewExampleLatex: "y' = e^{y/x} + \\frac{y}{x}",
    shortHint: 'y = vx (veya y/x = v) dönüşümü değişkenlerine ayrılabilir hâle getirir',
    algorithm: [
      "Homojenliği kontrol edin: ya $M(\\lambda x, \\lambda y) = \\lambda^k M(x,y)$ ve $N(\\lambda x, \\lambda y) = \\lambda^k N(x,y)$ **aynı** $k$ derecesine sahip olmalıdır ya da $y'$ yalnızca $y/x$ oranına bağlı olmalıdır.",
      '$v = v(x)$ yeni bilinmeyen fonksiyon olmak üzere $y = vx$ dönüşümünü yapın.',
      'Türevi çarpım kuralıyla değiştirin: $\\frac{dy}{dx} = v + x\\frac{dv}{dx}$ (veya $dy = v\\,dx + x\\,dv$).',
      'Denklem $v$ ve $x$ değişkenlerine göre **ayrılabilir** hâle gelir. Çözün.',
      '$v = \\frac{y}{x}$ ters dönüşümünü yapın.',
    ],
    theory: [
      {
        heading: 'Dikkat: \"homojen\" kelimesinin iki farklı anlamı!',
        body: 'Diferansiyel denklemler dersinde *homogeneous* sözcüğü **iki tamamen farklı anlamda** kullanılır — karıştırmamak önemlidir:\n\n1. **1. mertebe DD’ler** için (bu konu): denklem $(x,y) \\mapsto (\\lambda x, \\lambda y)$ ölçeklendirmesi altında değişmez kalır, yani tüm terimlerin \"toplam derecesi\" aynıdır.\n2. **Lineer DD’ler** için (bölüm 2 ve yüksek mertebeler): sağ taraf sıfırdır ($b(x) \\equiv 0$).',
        formula: 'f(\\lambda x, \\lambda y) = \\lambda^k f(x, y)',
      },
      {
        heading: '1. mertebeden homojen DD’yi hızlıca tanımanın iki yolu',
        body: 'Gözünüze daha çabuk çarpan kriteri seçin:',
        bullets: [
          '**Oran kriteri:** $x$ ve $y$ yalnızca $\\frac{y}{x}$ (veya $\\frac{x}{y}$) kesri biçiminde geçer — örneğin $\\sin(y/x)$, $e^{y/x}$, $\\cot(y/x)$.',
          '**Toplam derece kriteri:** $M(x,y)dx + N(x,y)dy = 0$ denkleminde **her** terimdeki $x$ ve $y$ üslerini toplayın (örneğin $x^2 y$ için $2+1=3$, $x^3$ için $3$, $y^3$ için $3$). Tüm toplamlar aynı $k$ sayısına eşitse denklem homojendir! $+1$ gibi serbest bir sayının derecesi $0$’dır ve homojenliği hemen bozar (bu artık \"homojene indirgenebilir\" olur).',
        ],
      },
      {
        heading: '$y = vx$ dönüşümü neden değişkenleri kesin olarak ayırır?',
        body: "$y = vx$ ($v$, $x$'e bağlı yeni fonksiyon) aldığımızda $\\frac{y}{x}$ oranı doğrudan $v$'ye dönüşür ve türev çarpım kuralıyla $y' = v + x v'$ olur. $y' = g(y/x)$ denkleminde yerine yazarsak anında değişkenlerine ayrılabilir bir denklem elde ederiz:",
        formula: "v + x\\frac{dv}{dx} = g(v) \\implies x\\frac{dv}{dx} = g(v) - v \\implies \\frac{dv}{g(v) - v} = \\frac{dx}{x}",
        callout: {
          kind: 'tip',
          text: '$M\\,dx + N\\,dy = 0$ diferansiyel biçiminde doğrudan $y = vx$ ve $dy = v\\,dx + x\\,dv$ yazmak pratiktir — ortak $x^k$ çarpanları hemen sadeleşir. Eğer $dx$ önündeki ifade $dy$ önündekinden çok daha kısaysa ($2x^3y\\,dx + (x^4+y^4)dy = 0$ gibi), **$x = uy$**, **$dx = u\\,dy + y\\,du$** ayna dönüşümünü kullanın — integral katbekat kolaylaşır!',
        },
      },
      {
        heading: 'Tekil $y = v_0 x$ ışınlarını kaybetmeyin',
        body: 'Normal değişkenlerine ayrılabilir denklemlerde olduğu gibi, $g(v) - v$ ifadesine bölerken sabit $v = v_0$ ($g(v_0) = v_0$) kökleri kaybolabilir. Ters dönüşümden sonra bunlar orijinden geçen $y = v_0 x$ doğrularına dönüşür — onları kontrol etmeyi unutmayın!',
      },
    ],
    examples: homogeneousExamples,
  },
  {
    id: 'reducible-homogeneous',
    branchId: 'first-order',
    title: 'Homojene İndirgenebilir Denklemler',
    titleEn: 'Reducible to Homogeneous',
    sourcePdf: 'diff eq 26 27 3.pdf',
    totalLectureExamples: reducibleHomogeneousExamples.length,
    generalFormLatex: "y' = \\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}",
    previewExampleLatex: "y' = \\frac{2x+y}{4x+2y-1}",
    shortHint: 'Doğrular kesişiyorsa (h,k) ötelemesi; paralelse z = a₁x + b₁y dönüşümü',
    algorithm: [
      '$\\Delta = a_1 b_2 - a_2 b_1$ determinantını hesaplayın ($a_1x+b_1y+c_1=0$ ve $a_2x+b_2y+c_2=0$ doğrularının kesişip kesişmediğini kontrol edin).',
      '**Durum 1 ($\\Delta \\neq 0$, doğrular kesişiyor):** sistemi çözüp $(h,k)$ kesişim noktasını bulun. $x = X + h,\\; y = Y + k$ ötelemesini yapın — sabit terimler kaybolur ve denklem homojen olur.',
      "**Durum 2 ($\\Delta = 0$, doğrular paralel):** lineer kısımlar orantılıdır! $z = a_1x + b_1y$ dönüşümünü yapın; $y'$ ifadesi $z'$ cinsinden yazılır ve denklem değişkenlerine ayrılabilir hâle gelir.",
      'Elde edilen basit denklemi çözün ve ters dönüşümü uygulayın.',
    ],
    theory: [
      {
        heading: 'Sorun nerede ve geometrik fikir nedir?',
        body: '$\\frac{a_1x + b_1y + c_1}{a_2x + b_2y + c_2}$ kesrine bakın: $c_1$ ve $c_2$ sabit sayıları olmasaydı denklem kusursuz şekilde **homojen** (tüm terimler 1. dereceden) olurdu! İşi bozan yalnızca bu iki sabittir.\n\nSıfıra eşitlenen pay ve payda, $Oxy$ düzleminde **iki doğru** tanımlar. Tüm numara, bu doğruların kesişip kesişmediğine bağlıdır.',
        table: {
          headers: ['Doğruların konumu', 'Kriter', 'Dönüşüm', 'Neye indirgenir?'],
          rows: [
            ['$(h,k)$ noktasında kesişiyor', '$\\Delta = a_1b_2 - a_2b_1 \\neq 0$', '$x = X + h,\\; y = Y + k$', '**Homojen** DD’ye (sonra $Y = vX$)'],
            ['Paralel (veya çakışık)', '$\\Delta = a_1b_2 - a_2b_1 = 0$', '$z = a_1x + b_1y$', 'Doğrudan **değişkenlerine ayrılabilir** DD’ye'],
          ],
        },
      },
      {
        heading: 'Durum 1 (kesişen doğrular) nasıl çalışır?',
        body: "Doğrular $(h, k)$ noktasında kesişiyorsa, **orijini bu noktaya taşırız**: $x = X + h$, $y = Y + k$. $h$ ve $k$ sabit olduğundan diferansiyeller değişmez ($dx = dX$, $dy = dY$, $y' = \\frac{dY}{dX}$).\n\n$(h, k)$ noktası $a_1 h + b_1 k + c_1 = 0$ ve $a_2 h + b_2 k + c_2 = 0$ sistemini sağladığı için tüm sabit terimler **sıfırlanır**:",
        formula: "\\frac{dY}{dX} = \\frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}",
        callout: {
          kind: 'tip',
          text: 'Dikkatliler için bonus: ötelemeden sonra bir saniye tamlık kontrolü ($M_Y \\stackrel{?}{=} N_X$) yapın. Örneğin 6. alıştırmada denklem ötelemeden sonra doğrudan tam hâle gelir ve zahmetli $Y = vX$ dönüşümüne bile gerek kalmaz!',
        },
      },
      {
        heading: 'Durum 2 (paralel doğrular) nasıl çalışır?',
        body: "$\\Delta = 0$ olduğunda doğrular kesişmez — öteleyecek bir nokta yoktur. Ama bu daha bile iyidir! Determinant sıfır olduğu için paydanın lineer kısmı payın lineer kısmıyla orantılıdır: $a_2x + b_2y = m(a_1x + b_1y)$. $z = a_1x + b_1y$ diyerek iki uzun ifadeyi de tek $z$ ve $mz$ harfleriyle değiştiririz; $z' = a_1 + b_1 y'$ türevi de yalnızca $y'$'ye bağlıdır — $x$ değişkeni tamamen kaybolur!",
        callout: {
          kind: 'warning',
          text: 'Ters dönüşümde öteleme işaretlerini unutmayın: $x = X + h$ ise **$X = x - h$** olur ($x + h$ değil!).',
        },
      },
    ],
    examples: reducibleHomogeneousExamples,
  },
  {
    id: 'bernoulli',
    branchId: 'first-order',
    title: 'Bernoulli Denklemi',
    titleEn: 'Bernoulli Equation',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: bernoulliExamples.length,
    generalFormLatex: "y' + P(x)y = Q(x)y^n",
    previewExampleLatex: "y' + y = xy^3",
    shortHint: 'yⁿ’ye bölün ve z = y¹⁻ⁿ dönüşümü yapın — lineer DD elde edersiniz',
    algorithm: [
      '$n$ üssünü kontrol edin: $n = 0$ ise denklem zaten **lineerdir**; $n = 1$ ise **değişkenlerine ayrılabilirdir**.',
      '$n \\neq 0, 1$ için her iki tarafı $y^n$’ye bölün ($n > 0$ için $y = 0$ önemsiz çözümünü ayrıca kontrol edin).',
      "$z = y^{1-n}$ dönüşümünü yapın; böylece $z' = (1-n)y^{-n}y'$ olur.",
      "Yerine yazın — $z' + (1-n)P(x)z = (1-n)Q(x)$ lineer DD'si elde edilir.",
      'Denklemi $\\lambda(x)$ integrasyon çarpanıyla çözün ve $y$’ye geri dönün ($z = y^{1-n}$).',
    ],
    theory: [
      {
        heading: 'Bernoulli denklemi nasıl tanınır?',
        body: "Bernoulli denklemi neredeyse 1. mertebeden lineer bir denklemdir, ancak $Q(x)$ sağ tarafını $y^n$ çarpanı \"bozmuştur\" (burada $n$ herhangi bir reel sayı olabilir: $2, 3, -1, \\frac{1}{2}$ vb.). Gizli biçimleri de vardır: örneğin $y'$ önünde $x$ veya $y$ içeren bir fonksiyon bulunabilir ($3y^2 y' + y^3 = e^{-x}$ gibi) ya da $x$ ile $y$'nin yerlerini değiştirdiğinizde **$x(y)$ fonksiyonuna göre** Bernoulli olabilir!",
        formula: "y' + P(x)y = Q(x)y^n \\qquad (n \\in \\mathbb{R})",
        bullets: [
          "$n = 0$ için: $y^0 = 1 \\implies y' + P(x)y = Q(x)$ (sıradan **lineer** DD).",
          "$n = 1$ için: $y' = [Q(x) - P(x)]y$ (**değişkenlerine ayrılabilir**).",
          '$n \\neq 0, 1$ için: gerçek lineer olmayan Bernoulli durumudur ve **her zaman** aynı dönüşümle lineerleştirilir.',
        ],
      },
      {
        heading: '$z = y^{1-n}$ dönüşümü neden her zaman işe yarar (türetim)?',
        body: "Fikir dahice basittir: sağ taraf $y$'den kurtulsun diye tüm denklemi $y^{-n}$ ile çarpar (veya $y^n$'ye böleriz): $y^{-n}y' + P(x)y^{1-n} = Q(x)$.\n\nŞimdi ortadaki $y^{1-n}$ terimine bakın — ona $z = y^{1-n}$ diyelim. Zincir kuralına göre türevi $z' = (1 - n)y^{-n}y'$, yani $y^{-n}y' = \\frac{1}{1-n}z'$ olur! İlk terimde duran ifade de birebir aynıdır.",
        formula: "\\frac{1}{1-n}z' + P(x)z = Q(x) \\implies z' + (1 - n)P(x)z = (1 - n)Q(x)",
        callout: {
          kind: 'tip',
          text: "Formülü ezberlemeye çalışmayın — sınavda $n > 1$ iken eksiyi kaybetmek kolaydır. Her seferinde dürüstçe iki satır yazın: $z = y^{1-n}$ ve $z' = (1-n)y^{-n}y'$, sonra denklemi $(1-n)$ ile çarpın.",
        },
      },
      {
        heading: 'İnce noktalar: $y = 0$, kesirli $n$ ve $x(y)$',
        body: 'Önemli sınav ayrıntıları:',
        bullets: [
          '**$y = 0$ çözümü:** $n > 0$ iken $y^n$’ye böldüğümüz için $y = 0$ çözümünü mutlaka kontrol edip cevaba ekleyin.',
          '**$n$ negatifse** (örneğin $n = -1$), $1 - n = 2$ ve $z = y^2$ olur (hiçbir şeye bölmeniz gerekmez — doğrudan $y$ ile çarparsınız).',
          '**$x(y)$ için Bernoulli:** denklem $x$’e göre lineer değil ama $\\frac{dy}{dx}$’e göre lineerse veya $x^n$ içeriyorsa ($2y\\,dx + x(x^2\\ln y - 1)dy = 0$ gibi), $dy$’ye bölün ve $z = x^{1-n}$ dönüşümüyle $x(y)$ fonksiyonu için çözün!',
        ],
      },
    ],
    examples: bernoulliExamples,
  },
  {
    id: 'riccati',
    branchId: 'first-order',
    title: 'Riccati Denklemi',
    titleEn: 'Riccati Equation',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: riccatiExamples.length,
    generalFormLatex: "y' + p(x)y^2 + q(x)y + r(x) = 0",
    previewExampleLatex: "y' + y^2 + \\frac{1}{x}y - \\frac{4}{x^2} = 0",
    shortHint: 'Bilinen bir y₁ özel çözümüyle y = y₁ + 1/u dönüşümünü yapın',
    algorithm: [
      'Özel durumları kontrol edin: $p \\equiv 0$ — lineer, $r \\equiv 0$ — Bernoulli, tüm katsayılar sabit — değişkenlerine ayrılabilir.',
      'Genel durumda bir tane **özel çözüm** $y_1(x)$ bilmek gerekir (genelde soruda verilir).',
      "$y = y_1(x) + \\frac{1}{u(x)}$ dönüşümünü yapın; buradan $y' = y_1' - \\frac{u'}{u^2}$ elde edilir.",
      'Denklemde yerine yazın: $u$ içermeyen tüm terimler **sadeleşmek zorundadır** (çünkü $y_1$ bir çözümdür!).',
      "Her iki tarafı $-u^2$ ile çarpıp $u(x)$'e göre 1. mertebeden lineer DD elde edin, çözün ve $y = y_1 + \\frac{1}{u}$'ya geri dönün.",
    ],
    theory: [
      {
        heading: 'Bu nasıl bir denklemdir ve Bernoulli’den neden daha zordur?',
        body: "Riccati denklemi $y$'ye göre ikinci dereceden bir üç terimliye benzer: aynı anda hem $y^2$, hem $y$, hem de $y$ içermeyen \"serbest\" $r(x)$ fonksiyonu vardır. Genel biçimde **temel fonksiyonlarla integre edilemez** — \"yerine yaz ve integre et\" türü evrensel bir reçetesi yoktur.\n\nÖte yandan özel durumlar biliniyorsa, denklem hemen önceden işlenen konulara ayrılır:",
        table: {
          headers: ['Özel durum', 'Neye dönüşür?', 'Nasıl çözülür?'],
          rows: [
            ['$p(x) \\equiv 0$', '1. mertebeden lineer DD', '$\\lambda(x) = e^{\\int q\\,dx}$ çarpanı'],
            ['$r(x) \\equiv 0$', 'Bernoulli denklemi ($n=2$)', '$z = y^{-1}$ dönüşümü'],
            ['$p, q, r = \\text{const}$', 'Otonom (ayrılabilir)', '$\\frac{dy}{py^2 + qy + r} = -dx$'],
          ],
        },
      },
      {
        heading: '$y = y_1 + \\frac{1}{u}$ dönüşümü neden mucize yaratır (türetim)?',
        body: "En az bir tane $y_1(x)$ özel çözümünü bildiğimizi varsayalım (yani $y_1' + p y_1^2 + q y_1 + r = 0$). $y = y_1 + v$ ötelemesini yaparsak, $(y_1 + v)^2 = y_1^2 + 2y_1 v + v^2$ karesi açıldıktan sonra yalnızca $y_1$ içeren tüm terimler birbirini götürür ve geriye $n = 2$'li bir **Bernoulli** denklemi kalır: $v' + (2p y_1 + q)v = -p v^2$.\n\nArt arda iki dönüşüm yapmamak için $y = y_1 + v$ ötelemesini ve $v = \\frac{1}{u}$ Bernoulli dönüşümünü tek formülde birleştiririz:",
        formula: "y = y_1 + \\frac{1}{u}, \\quad y' = y_1' - \\frac{u'}{u^2} \\implies u' - (2p y_1 + q)u = p",
      },
      {
        heading: 'Soruda verilmediyse $y_1(x)$ nasıl tahmin edilir?',
        body: 'Bazen alıştırmalarda (Ders 4’teki 4. ve 5. örnekler gibi) özel çözüm açıkça verilmez. En basit \"adayları\" deneyin — ders sorularında neredeyse her zaman biri tutar:',
        bullets: [
          'Sabit: $y_1 = 0, \\pm 1, \\pm 2$ (katsayılar güzelce sıfıra toplanıyorsa).',
          'Kuvvet / lineer fonksiyon: $y_1 = x, -x, ax, \\frac{a}{x}$ (denklemdeki $x$ kuvvetlerine bakın).',
          'Üstel fonksiyon: $y_1 = e^x, e^{-x}, e^{ax}$ (denklemin içinde zaten $e^x$ ve $e^{2x}$ varsa).',
        ],
        callout: {
          kind: 'warning',
          text: "Zorunlu öz-denetim: $y = y_1 + \\frac{1}{u}$ yerine yazıldıktan sonra **$u$ içermeyen tüm terimler tam olarak sıfırlanmalıdır**. Tek bir \"$u$'suz kuyruk\" bile kaldıysa ya aritmetik/işaret hatası yapılmıştır ya da seçilen $y_1$ çözüm değildir! Ayrıca $-u^2$ ile çarparken dikkatli olun: $u'$ önündeki eksiyi kaybetmek çok kolaydır.",
        },
      },
    ],
    examples: riccatiExamples,
  },
  {
    id: 'applications-first-order',
    branchId: 'first-order',
    title: 'Uygulamalar: Soğuma ve Büyüme/Bozunma',
    titleEn: 'Cooling & Growth/Decay',
    sourcePdf: 'diff eq 26 27 4.pdf',
    totalLectureExamples: applicationsExamples.length,
    generalFormLatex: '\\frac{dT}{dt} = -k(T - T_m),\\; \\frac{dN}{dt} = kN',
    previewExampleLatex: 'T(0)=80,\\; T_m=50,\\; T(5)=70',
    shortHint: 'Newton’un soğuma yasası ve üstel büyüme / bozunma',
    algorithm: [
      'Modeli yazın: sıcaklık için $\\frac{dT}{dt} = -k(T - T_m)$, popülasyon/bozunma için $\\frac{dN}{dt} = kN$.',
      'Denklemi çözün (değişken ayırma veya lineer DD) — $T(t) = T_m + Ce^{-kt}$ veya $N(t) = N_0 e^{kt}$ elde edersiniz.',
      '**İlk** koşulu ($t = 0$ anında) yerine yazıp $C$ veya $N_0$ sabitini bulun.',
      '**İkinci** koşulu (verilen $t_1$ anında) yerine yazıp $k$ üssünü (veya doğrudan $e^{-k}$ çarpanını) bulun.',
      'Sorunun cevabını verin: yeni bir andaki değeri veya belirli bir değere ulaşma süresini hesaplayın.',
    ],
    theory: [
      {
        heading: 'Sözel bir problemi DD diline nasıl çeviririz?',
        body: 'Matematikte \"bir büyüklüğün değişim hızı … ile orantılıdır\" ifadeleri her zaman $k$ orantı sabiti olmak üzere zamana göre türev $\\frac{d(\\cdot)}{dt} = k \\cdot (\\dots)$ şeklinde çevrilir. Bu dersteki iki model de iki satırda çözülen sıradan değişkenlerine ayrılabilir denklemlerdir.',
        table: {
          headers: ['Fiziksel model', 'Denklem', 'Hazır çözüm', 'Parametrelerin anlamı'],
          rows: [
            ['Newton’un soğuma (ve ısınma) yasası', '$\\dfrac{dT}{dt} = -k(T - T_m)$', '$T(t) = T_m + C e^{-kt}$', '$T_m$ — ortam sıcaklığı; $C = T(0) - T_m$; $k > 0$.'],
            ['Üstel büyüme ve bozunma', '$\\dfrac{dN}{dt} = kN$', '$N(t) = N_0 e^{kt}$', '$N_0 = N(0)$; $k > 0$ (büyüme) veya $k < 0$ (bozunma).'],
          ],
        },
      },
      {
        heading: 'Newton yasasında neden eksi işareti vardır ($k > 0$)?',
        body: 'Bir cisim ortamdan **daha sıcaksa** ($T > T_m$) soğur — sıcaklığı düşer, yani $\\frac{dT}{dt} < 0$ türevi negatiftir. $k(T - T_m)$ önündeki eksi işareti, pozitif $k > 0$ için doğru yönü sağlar.\n\nŞaşırtıcı şekilde aynı formül **ısınma** için de geçerlidir: dondurucudan soğuk bir cisim çıkarırsanız ($T < T_m$), $T - T_m < 0$ olur ve eksi ile eksinin çarpımı $\\frac{dT}{dt} > 0$ verir — sıcaklık $T_m$’ye doğru yükselir!',
        formula: '\\int \\frac{dT}{T - T_m} = -k\\int dt \\implies \\ln|T - T_m| = -kt + C_1 \\implies T(t) = T_m + C e^{-kt}',
      },
      {
        heading: 'Yuvarlama hatası olmadan hassas çözüm numarası',
        body: 'Sorularda neredeyse her zaman **iki** sayısal koşul verilir: biri $C$’yi (veya $N_0$’ı), diğeri $k$ katsayısını bulmamızı sağlar. Ancak öğrenciler $\\ln(\\dots)$ taşımaktan üşenip $k$’yı $0.08$ diye yuvarlar ve sonda cevap birkaç derece ya da dakika sapar.\n\n**Pratik ipucu:** yaklaşık $k$ yerine **üstel ifadenin kendisi** için tam değeri koruyun!',
        bullets: [
          '$T(5) = 70$ koşulundan $e^{-5k} = \\frac{2}{3}$ çıktıysa, $T(10)$ için sadece karesini alın: $e^{-10k} = (e^{-5k})^2 = \\frac{4}{9}$ — tek bir logaritma bile yok!',
          'Popülasyon her $2$ yılda bir ikiye katlanıyorsa ($e^{2k} = 2$), doğrudan $N(t) = N_0 \\cdot 2^{t/2}$ yazın — işlemler zihinden yapılır.',
          'Cevabı sağduyuyla kontrol edin: sıcaklık $T_m$’nin altına düşemez ve bulunan süre bilinen ölçümler arasında mantıklı bir yere oturmalıdır.',
        ],
        callout: {
          kind: 'warning',
          text: '$N(0)$ bilinmiyorsa ama $t_1$ ve $t_2$ gibi iki zaman anı veriliyorsa ($1$ ve $4$ saat sonraki bakteri sayısı sorusu gibi), ikinci denklemi birinciye **bölün** — bilinmeyen $N_0$ hemen sadeleşir!',
        },
      },
    ],
    examples: applicationsExamples,
  },
];
