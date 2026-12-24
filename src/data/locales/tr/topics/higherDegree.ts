import type { Topic } from '../../../../types/course';
import {
  clairautExamples,
  lagrangeExamples,
  solvableForPExamples,
  solvableForXExamples,
  solvableForYExamples,
} from '../examples/lecture05_06';

export const higherDegreeTopics: Topic[] = [
  {
    id: 'solvable-for-p',
    branchId: 'higher-degree',
    title: 'p = y′’ye Göre Çözülebilir Denklemler',
    titleEn: 'Solvable for p',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForPExamples.length,
    generalFormLatex: '(p - R_1)(p - R_2)\\cdots(p - R_n) = 0',
    previewExampleLatex: "(y')^2 - xy' - 6x^2 = 0",
    shortHint: 'p = y′ diyelim, çarpanlara ayıralım ve her birini ayrı çözelim',
    algorithm: [
      "$p = y' = \\frac{dy}{dx}$ gösterimini yapın.",
      'Denklemi çarpanlara ayırın (veya $p$’ye göre ikinci dereceden denklem gibi çözün): $(p - R_1)(p - R_2)\\cdots(p - R_n) = 0$.',
      'Her çarpanı sıfıra eşitleyin ve $n$ tane ayrı birinci mertebe denklemi çözün: $\\phi_i(x, y, c_i) = 0$.',
      'Genel çözüm tek bir ortak $c$ sabitiyle çarpım biçiminde yazılabilir: $\\phi_1(x,y,c)\\phi_2(x,y,c)\\cdots\\phi_n(x,y,c) = 0$.',
    ],
    theory: [
      {
        heading: '\"1. mertebe yüksek dereceli denklem\" ne demektir?',
        body: "Bu dalın tamamı (Ders 5–6), en yüksek türevin hâlâ **birinci** ($y'$) olduğu ama karesi, küpü alındığı veya lineer olmayan bir fonksiyonun içinde durduğu denklemlere ayrılmıştır ($(y')^2 - xy' - 6x^2 = 0$ veya $y = y' + \\ln y'$ gibi). Çözüm boyunca sürekli üs işareti taşımamak için standart **$p = y' = \\frac{dy}{dx}$** kısaltması kullanılır.\n\nGeometrik olarak bu, düzlemin tek bir $(x, y)$ noktasından artık farklı teğet eğimlerine sahip $n$ tane integral eğrisinin geçebileceği anlamına gelir — her $p = R_i(x, y)$ kökü için bir eğim!",
      },
      {
        heading: '$p$’ye göre çözülebilir denklemler nasıl çözülür?',
        body: '$p$’ye göre $n$. dereceden polinom çarpanlara ayrılabiliyorsa (gruplandırma, diskriminant veya kök deneme yoluyla), bir çarpımın sıfır olması ancak ve ancak çarpanlardan en az birinin sıfır olması hâlinde mümkündür. Böylece korkutucu tek bir denklem, $n$ tane sıradan 1. mertebe denkleme ayrılır!',
        formula: 'p^n + P_1 p^{n-1} + \\dots + P_n = (p - R_1)(p - R_2)\\cdots(p - R_n) = 0',
        bullets: [
          'Her $p - R_i(x,y) = 0$ çarpanı bilinen herhangi bir yöntemle çözülür (çoğunlukla doğrudan integrasyon veya değişken ayırma).',
          'Sonuçta $n$ tane çözüm ailesi elde ederiz: $\\phi_1(x,y,c_1) = 0,\\; \\dots,\\; \\phi_n(x,y,c_n) = 0$.',
        ],
      },
      {
        heading: 'Çarpımda neden tek bir $c$ harfi yazılır?',
        body: 'Sınavda birçok öğrenci şaşırır: \"$c_1$ ve $c_2$ sabitli iki denklemim vardı, ikincisi nereye gitti?\" Unutmayın: **DD’nin mertebesi $1$’dir**, bu yüzden genel çözümde **tam olarak bir** keyfi sabit $c$ bulunmalıdır! $\\phi_1(x,y,c)\\phi_2(x,y,c)\\cdots\\phi_n(x,y,c) = 0$ yazdığımızda, tüm $c \\in \\mathbb{R}$ sayıları dolaşıldığında kâh bir çarpan kâh diğer çarpan sıfırlanır ve bu birleşim $c_1, c_2, \\dots, c_n$’li ayrı ailelerle **tam olarak aynı** tüm eğrileri verir.',
        formula: '\\phi_1(x, y, c)\\cdot\\phi_2(x, y, c)\\cdots\\phi_n(x, y, c) = 0',
        callout: {
          kind: 'tip',
          text: "Çarpanlardan birinde $y$'ye bağlı bir fonksiyona bölerken bir çözüm kayboluyorsa (örneğin $(y')^2 = 4y$ denkleminde $y = 0$ kaybolur), bu **tekil çözümü** mutlaka kontrol edip ayrıca yazın!",
        },
      },
    ],
    examples: solvableForPExamples,
  },
  {
    id: 'solvable-for-y',
    branchId: 'higher-degree',
    title: 'y’ye Göre Çözülebilir Denklemler',
    titleEn: 'Solvable for y',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForYExamples.length,
    generalFormLatex: "y = F(x, p),\\quad p = y'",
    previewExampleLatex: "y = y' + \\ln y'",
    shortHint: 'x’e göre türev alın, y′ yerine p yazın, p ve x için DD’yi çözün',
    algorithm: [
      '$y$’yi $p = \\frac{dy}{dx}$ olmak üzere $y = F(x, p)$ biçiminde çekin.',
      'Her iki tarafın **$x$’e göre** türevini alın: solda $p$, sağda $x$, $p$ ve $\\frac{dp}{dx}$ içeren bir ifade elde edersiniz.',
      'Elde edilen 1. mertebe DD’yi $p$ ve $x$ değişkenleri için çözün: $\\Psi(x, p, C) = 0$ (veya $x = \\varphi(p, C)$) bulun.',
      'Ya $y = F(x,p)$ ile bulunan eşitlik arasından $p$’yi yok edin ya da cevabı **parametrik biçimde** $(x(p), y(p))$ bırakın.',
    ],
    theory: [
      {
        heading: 'Bu yöntem ne zaman gerekir ve numara nedir?',
        body: "Bazen $p = y'$ ifadesini denklemden çekmek imkânsızdır (örneğin $y = y' + \\ln y'$ — aynı formülde hem $p$ hem $\\ln p$ yaşar ya da $(y')^3 + y' - y = 0$ — düzgün kökü olmayan kübik denklem). Buna karşılık **$y$** değişkenini sol tarafa tek başına almak kolaydır: $y = F(x, p)$.\n\n**Dâhiyane numara:** her iki tarafın **$x$'e göre** türevini alalım. Solda bilinmeyen $y$ fonksiyonu yerine sadece $\\frac{dy}{dx} = p$ belirir! $y$ değişkeni denklemden **tamamen kaybolur** ve $(x, p)$ ikilisi için sıradan bir 1. mertebe DD (artık $\\frac{dp}{dx}$ türevine göre birinci dereceden!) elde ederiz.",
        formula: "y = F(x, p) \\xrightarrow{\\;\\frac{d}{dx}\\;} p = \\frac{\\partial F}{\\partial x} + \\frac{\\partial F}{\\partial p}\\frac{dp}{dx}",
      },
      {
        heading: 'Cevap nasıl okunur ve yazılır (parametrik biçim)?',
        body: 'Yeni denklemi çözdüğünüzde $x$, $p$ ve $C$ sabiti arasında bir ilişki elde edersiniz: $\\Psi(x, p, C) = 0$ (sıklıkla açık olarak $x = \\varphi(p, C)$). Ardından iki seçenek vardır:',
        bullets: [
          '**$p$ kolayca yok edilebiliyorsa** (örneğin $p$’yi $x$ cinsinden çekip $y = F(x, p)$ içine yazabiliyorsanız) — açık cevap $y = y(x, C)$ yazın.',
          '**$p$ çekilemiyorsa** ($x = \\ln p - \\frac{1}{p} + C$ gibi) — $p$’yi eğrinin parametresi gibi görerek (tıpkı fizikteki $t$ gibi) cevabı **parametrik** bırakın:',
        ],
        formula: '\\begin{cases} x = \\varphi(p, C) \\\\ y = F\\bigl(\\varphi(p, C),\\, p\\bigr) \\end{cases}',
        callout: {
          kind: 'warning',
          text: "Çözüm sırasında $p$'ye veya $\\frac{dp}{dx}$'e bölüp bölmediğinizi kontrol edin: $\\frac{dp}{dx} = 0$ (yani $p = c$) veya $p = 0$ türevi alınmış denklemi özdeşliğe çeviriyorsa, bu değeri orijinal $y = F(x, p)$ denklemine yazın — orada sıkça bir **tekil çözüm** saklanır (örneğin $(y')^3 + y' - y = 0$ örneğinde $y = 0$)!",
        },
      },
    ],
    examples: solvableForYExamples,
  },
  {
    id: 'solvable-for-x',
    branchId: 'higher-degree',
    title: 'x’e Göre Çözülebilir Denklemler',
    titleEn: 'Solvable for x',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: solvableForXExamples.length,
    generalFormLatex: 'x = f(y, p),\\quad \\frac{dx}{dy} = \\frac{1}{p}',
    previewExampleLatex: "x = 1 + (y')^2",
    shortHint: 'y’ye göre türev alın, dx/dy yerine 1/p yazın, p ve y için DD’yi çözün',
    algorithm: [
      '$x$’i $p = \\frac{dy}{dx}$ olmak üzere $x = f(y, p)$ biçiminde çekin.',
      'Her iki tarafın **$y$’ye göre** türevini alın: solda $\\frac{dx}{dy} = \\frac{1}{p}$ elde edersiniz ($p = 0$ durumunu kontrol etmeyi unutmayın!).',
      'Elde edilen 1. mertebe DD’yi $p$ ve $y$ değişkenleri için çözün: $\\Psi(y, p, C) = 0$ bulun.',
      '$x = f(y,p)$ ile $\\Psi(y,p,C)=0$ arasından $p$ parametresini yok edin ya da cevabı parametrik biçimde bırakın.',
    ],
    theory: [
      {
        heading: 'Ayna fikri: $x$ ve $y$’nin rollerini değiştiriyoruz',
        body: 'Bu yöntem, $y$’ye göre çözülebilir denklemlerin tam ayna görüntüsüdür. $x$’i $y$ ve $p$ cinsinden çekmek kolaysa, $x = f(y, p)$ eşitliğinin türevini bu kez **$y$ değişkenine göre** alırız. Solda $\\frac{dx}{dy}$ türevi oluşur ve ters fonksiyon kuralına göre $\\frac{dx}{dy} = \\frac{1}{dy/dx} = \\frac{1}{p}$ olur! $x$ değişkeni tamamen kaybolur, geriye $(y, p)$ ikilisi için 1. mertebe DD kalır.',
        formula: 'x = f(y, p) \\xrightarrow{\\;\\frac{d}{dy}\\;} \\frac{1}{p} = \\frac{\\partial f}{\\partial y} + \\frac{\\partial f}{\\partial p}\\frac{dp}{dy}',
      },
      {
        heading: 'Kullanışlı özel durum: $y$ hiç yoktur ($x = f(p)$)',
        body: "Denklemde yalnızca $x$ ve $p$ varsa, $y$ hiç yoksa ($x = 1 + p^2$ veya $e^{p-x} = p^2 - 1$ gibi), daha da hızlı ilerleyebiliriz — **$p$**'ye göre türev alıp $dy = p\\,dx = p\\,f'(p)\\,dp$ bağlantısını kullanırız:",
        formula: "x = f(p), \\qquad y = \\int p\\,f'(p)\\,dp + C",
        callout: {
          kind: 'tip',
          text: 'Bir önceki türle farkı hatırlayın: **$y$** çektiğimizde **$x$’e göre** türev alırız (solda $p$); **$x$** çektiğimizde **$y$’ye göre** türev alırız (solda $\\frac{1}{p}$). $p = 0$ ($y = \\text{const}$ yatay doğrusu) kayıp bir çözüm mü diye her zaman takip edin!',
        },
      },
    ],
    examples: solvableForXExamples,
  },
  {
    id: 'clairaut',
    branchId: 'higher-degree',
    title: 'Clairaut Denklemi',
    titleEn: "Clairaut's Equation",
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: clairautExamples.length,
    generalFormLatex: 'y = px + f(p)',
    previewExampleLatex: 'y = (x - a)p - p^2',
    shortHint: 'Genel çözüm: sadece p yerine c yazın; tekil çözüm: x + f′(p) = 0 sistemi',
    algorithm: [
      "Denklemi $y = px + f(p)$ Clairaut biçimine getirin ($p = y'$).",
      '**Genel çözüm** $p \\to c$ değişimiyle anında bulunur: $y = cx + f(c)$.',
      "**Tekil çözümü** (zarfı) bulmak için orijinal denklem ile $x + f'(p) = 0$ koşulundan bir sistem kurun.",
      'Bu sistemden $p$’yi yok edin — tekil çözümü elde edersiniz.',
    ],
    theory: [
      {
        heading: 'Dersin en keyifli denklemi (ve neden bu kadar kolay çözülür)',
        body: "Clairaut denklemi (*Clairaut's equation*), $y$'ye göre çözülebilir denklemlerin özel ve son derece güzel bir durumudur: $y = px + f(p)$. Burada $f(p)$, yalnızca $p$'ye bağlı **herhangi** bir türevlenebilir fonksiyondur ($f$ içinde $x$ yoktur!).\n\nÇarpım kuralıyla $x$'e göre türev alalım:",
        formula: "p = \\bigl(p + x\\frac{dp}{dx}\\bigr) + f'(p)\\frac{dp}{dx} \\implies \\bigl(x + f'(p)\\bigr)\\frac{dp}{dx} = 0",
      },
      {
        heading: 'İki çözüm dalı ve güzel geometrik anlamı',
        body: 'İki çarpanın çarpımı sıfırdır — bu da bize aynı anda iki tamamen farklı çözüm türü verir:',
        bullets: [
          '**Dal 1: $\\frac{dp}{dx} = 0 \\implies p = c$ (sabit).** $p = c$ değerini doğrudan orijinal denklemde yerine yazarak **genel çözümü** elde ederiz: $y = cx + f(c)$. Geometrik olarak bu **sonsuz bir doğrular ailesidir**!',
          "**Dal 2: $x + f'(p) = 0$.** Orijinal $y = px + f(p)$ denklemiyle birlikte ($p$'yi yok ettikten sonra) **tekil çözümü** verir. Geometrik olarak bu bir **zarf eğrisidir** (*envelope*): genel çözümdeki her doğru ona tam olarak bir noktada teğettir (örneğin 1. soruda parabol veya 2. soruda astroid)!",
        ],
        callout: {
          kind: 'warning',
          text: 'Denklemi mutlaka tam olarak $y = px + f(p)$ biçimine getirin ($px$ önündeki katsayı kesinlikle $2$ veya $-1$ değil, $+1$ olmalıdır!). Eğer $y = 2px + f(p)$ yazıyorsa bu artık **Clairaut değil**, **Lagrange denklemidir** — onda basit $p \\to c$ değişimi çalışmaz!',
        },
      },
    ],
    examples: clairautExamples,
  },
  {
    id: 'lagrange',
    branchId: 'higher-degree',
    title: 'Lagrange Denklemi',
    titleEn: 'Lagrange Equation',
    sourcePdf: 'diff eq 26 27 5-6.pdf',
    totalLectureExamples: lagrangeExamples.length,
    generalFormLatex: 'y = x f(p) + g(p)',
    previewExampleLatex: 'y = 2xp + p^2',
    shortHint: 'Clairaut genellemesi: x’e göre türev → x(p) için lineer DD',
    algorithm: [
      'Denklemi $f(p) \\not\\equiv p$ olmak üzere $y = xf(p) + g(p)$ biçiminde yazın (aksi hâlde Clairaut denklemidir).',
      "$x$'e göre türev alın: $p = f(p) + \\bigl(xf'(p) + g'(p)\\bigr)\\frac{dp}{dx}$.",
      "Denklemi **$x(p)$'ye göre 1. mertebeden lineer DD** olarak yeniden yazın: $\\bigl(p - f(p)\\bigr)\\frac{dx}{dp} - f'(p)x = g'(p)$.",
      '$x(p, C)$ bulun ve cevabı $y = xf(p) + g(p)$ ile birlikte parametrik olarak yazın.',
      '$p - f(p) = 0$ denkleminin $p_0$ köklerini ayrıca kontrol edin: $y = x f(p_0) + g(p_0)$ doğruları tekil çözüm olabilir.',
    ],
    theory: [
      {
        heading: 'Lagrange’ın Clairaut’dan farkı nedir?',
        body: 'Lagrange denklemi (*Lagrange equation*), Clairaut’nun doğrudan genellemesidir: burada $y$ ve $x$ hâlâ lineer olarak yer alır, ancak $x$’in önünde sadece $p$ yerine keyfi bir $f(p)$ fonksiyonu vardır.\n\n$x$’e göre türev alındığında solda $p$, sağda ise $f(p)$ bulunur. $f(p) \\neq p$ olduğundan artık **sadeleşmezler**!',
        formula: "p - f(p) = \\bigl(x f'(p) + g'(p)\\bigr)\\frac{dp}{dx}",
      },
      {
        heading: '$x(p)$ fonksiyonu için lineer DD’ye geçiş (türetim)',
        body: "İlk bakışta ifade korkutucu görünür; çünkü $x$, $f'(p)\\frac{dp}{dx}$ ile çarpılmaktadır. Fakat $\\frac{dp}{dx}$ türevini sadece \"ters çevirip\" $\\frac{dx}{dp}$ yapınca denklem, bilinmeyen $x(p)$ fonksiyonu için sıradan bir **1. mertebeden lineer DD**'ye dönüşür!",
        formula: "\\frac{dx}{dp} - \\frac{f'(p)}{p - f(p)}\\,x = \\frac{g'(p)}{p - f(p)}",
        bullets: [
          "Her zaman standart integrasyon çarpanı $\\lambda(p) = \\exp\\!\\left(-\\int \\frac{f'(p)}{p - f(p)}\\,dp\\right)$ ile çözülür.",
          '$x = \\varphi(p, C)$ bulunduktan sonra orijinal denklemde yerine yazın — $\\bigl(x(p),\\, y(p)\\bigr)$ parametrik çözümünü elde edersiniz.',
        ],
        callout: {
          kind: 'warning',
          text: '$p - f(p)$’ye böldüğünüzde $p = p_0$ ($p_0 = f(p_0)$) kökleri kaybolabilir. Bu tür her $p_0$ sayısını orijinal denklemde yerine yazın: $y = x f(p_0) + g(p_0)$ doğrusu sıklıkla bir **tekil çözüm** çıkar ($y = 2xp + p^2$ örneğinde $p_0 = 0$ için $y = 0$ gibi)!',
        },
      },
    ],
    examples: lagrangeExamples,
  },
];
