import type { WorkedExample } from '../../../../types/course';

export const bernoulliExamples: WorkedExample[] = [
  {
    id: 'bernoulli-ex-1',
    source: 'diff eq 26 27 4.pdf, стр. 1',
    problem: 'Решите дифференциальное уравнение Бернулли:',
    problemMath: '\\frac{dy}{dx} + y = xy^3',
    steps: [
      {
        title: 'Деление на $y^3$ и замена',
        math: "y^{-3}y' + y^{-2} = x, \\qquad z = y^{1-3} = y^{-2}, \\quad z' = -2y^{-3}y'",
        explanation:
          'Здесь $n = 3$. Замечаем, что $y = 0$ — отдельное решение. Делим на $y^3$ и вводим $z = y^{-2}$.',
      },
      {
        title: 'Линейное уравнение относительно $z$',
        math: "-\\frac{1}{2}z' + z = x \\implies z' - 2z = -2x",
        explanation: "Умножаем уравнение на $-2$, чтобы получить стандартный вид $z' + p(x)z = q(x)$.",
      },
      {
        title: 'Интегрирующий множитель и интегрирование',
        math: "\\lambda = e^{\\int -2\\,dx} = e^{-2x} \\implies (z e^{-2x})' = -2x e^{-2x}",
        explanation: 'Интегрируем правую часть по частям: $\\int (-2x)e^{-2x}\\,dx = xe^{-2x} + \\frac{1}{2}e^{-2x} + C$.',
      },
      {
        title: 'Выражение $z$ и обратная замена',
        math: 'z e^{-2x} = \\left(x + \\frac{1}{2}\\right)e^{-2x} + C \\implies y^{-2} = x + \\frac{1}{2} + Ce^{2x}',
        explanation: 'Умножаем обе части на $e^{2x}$ и подставляем $z = y^{-2}$.',
      },
    ],
    answerMath: '\\frac{1}{y^2} = x + \\frac{1}{2} + Ce^{2x}, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-2',
    source: 'diff eq 26 27 4.pdf, стр. 2 (Example 1)',
    problem: 'Решите уравнение Бернулли:',
    problemMath: "3y^2 y' + y^3 = e^{-x}",
    steps: [
      {
        title: 'Прямая замена $z = y^3$',
        math: "z = y^3 \\implies z' = 3y^2 y' \\implies z' + z = e^{-x}",
        explanation: 'Здесь даже не нужно делить на $y^2$ — $3y^2 y\'$ сразу является производной $y^3$!',
      },
      {
        title: 'Интегрирующий множитель и интегрирование',
        math: "\\lambda = e^x \\implies (e^x z)' = 1 \\implies e^x z = x + C",
        explanation: 'Умножаем на $e^x$: правая часть $e^x e^{-x} = 1$.',
      },
      {
        title: 'Обратная замена',
        math: 'y^3 = (x + C)e^{-x}',
        explanation: 'Делим на $e^x$ и возвращаем $z = y^3$.',
      },
    ],
    answerMath: 'y^3 = (x + C)e^{-x}',
  },
  {
    id: 'bernoulli-ex-3',
    source: 'diff eq 26 27 4.pdf, стр. 2 (Example 2)',
    problem: 'Решите уравнение Бернулли:',
    problemMath: "x\\frac{dy}{dx} + y = -2x^6 y^4",
    steps: [
      {
        title: 'Деление на $xy^4$ и замена $z = y^{-3}$',
        math: "y^{-4}y' + \\frac{1}{x}y^{-3} = -2x^5, \\qquad z = y^{-3}, \\quad z' = -3y^{-4}y'",
        explanation: 'Отдельно отмечаем тривиальное решение $y = 0$. Умножаем на $-3$: $z\' - \\frac{3}{x}z = 6x^5$.',
      },
      {
        title: 'Интегрирующий множитель $\\lambda(x)$',
        math: "\\lambda = e^{\\int -\\frac{3}{x}\\,dx} = x^{-3} \\implies (x^{-3} z)' = 6x^2 \\implies x^{-3} z = 2x^3 + C",
        explanation: 'Умножаем уравнение на $x^{-3}$ и интегрируем.',
      },
      {
        title: 'Обратная замена',
        math: 'z = 2x^6 + C x^3 \\implies \\frac{1}{y^3} = 2x^6 + C x^3',
        explanation: 'Возвращаемся к $y$.',
      },
    ],
    answerMath: '\\frac{1}{y^3} = 2x^6 + C x^3, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-4',
    source: 'diff eq 26 27 4.pdf, стр. 3 (Example)',
    problem: 'Решите уравнение Бернулли ($a \\in \\mathbb{R}$):',
    problemMath: "(1 - x^2)y' - xy = axy^2 \\quad (a \\in \\mathbb{R})",
    steps: [
      {
        title: 'Деление на $(1 - x^2)y^2$ и замена $z = y^{-1}$',
        math: "y^{-2}y' - \\frac{x}{1 - x^2}y^{-1} = \\frac{ax}{1 - x^2}, \\qquad z = \\frac{1}{y}, \\quad z' = -y^{-2}y'",
        explanation: 'Отмечаем $y = 0$. Получаем линейное ДУ: $z\' + \\frac{x}{1 - x^2}z = -\\frac{ax}{1 - x^2}$.',
      },
      {
        title: 'Интегрирующий множитель $\\lambda(x)$',
        math: "\\lambda = e^{\\int \\frac{x}{1-x^2}\\,dx} = e^{-\\frac{1}{2}\\ln|1-x^2|} = \\frac{1}{\\sqrt{|1 - x^2|}}",
        explanation: 'Уравнение сворачивается в $(\\lambda z)\' = -\\frac{ax}{(1-x^2)\\sqrt{|1-x^2|}}$.',
      },
      {
        title: 'Интегрирование (удобнее для $|x| < 1$)',
        math: "\\left(\\frac{z}{\\sqrt{1-x^2}}\\right)' = \\frac{-ax}{(1-x^2)^{3/2}} \\implies \\frac{z}{\\sqrt{1-x^2}} = -\\frac{a}{\\sqrt{1-x^2}} + C",
        explanation: 'Проверка: $\\frac{d}{dx}\\left(-a(1-x^2)^{-1/2}\\right) = -ax(1-x^2)^{-3/2}$. Умножаем на $\\sqrt{1-x^2}$.',
      },
    ],
    answerMath: '\\frac{1}{y} = -a + C\\sqrt{1 - x^2}, \\qquad y = 0 \\quad (|x| < 1)',
    note: 'При $|x| > 1$ аналогично получается $\\frac{1}{y} = -a + C\\sqrt{x^2 - 1}$.',
  },
  {
    id: 'bernoulli-ex-5',
    source: 'diff eq 26 27 4.pdf, стр. 3 (Exercise 1)',
    problem: 'Решите упражнение:',
    problemMath: "xy' = 2(y - \\sqrt{xy})",
    steps: [
      {
        title: 'Приведение к форме Бернулли ($x > 0, y \\ge 0$)',
        math: "y' - \\frac{2}{x}y = -\\frac{2}{\\sqrt{x}}y^{1/2}",
        explanation: 'Здесь $n = \\frac{1}{2}$. Тривиальное решение $y = 0$ тоже подходит.',
      },
      {
        title: 'Замена $z = y^{1 - 1/2} = \\sqrt{y}$',
        math: "z' = \\frac{1}{2}y^{-1/2}y' \\implies z' - \\frac{1}{x}z = -\\frac{1}{\\sqrt{x}}",
        explanation: 'Умножаем обе части на $\\frac{1}{2}y^{-1/2}$.',
      },
      {
        title: 'Интегрирующий множитель и интегрирование',
        math: "\\lambda = \\frac{1}{x} \\implies \\left(\\frac{z}{x}\\right)' = -x^{-3/2} \\implies \\frac{z}{x} = 2x^{-1/2} + C",
        explanation: 'Умножаем на $x$ и возвращаем $z = \\sqrt{y}$.',
      },
    ],
    answerMath: '\\sqrt{y} = 2\\sqrt{x} + C x, \\qquad y = 0',
  },
  {
    id: 'bernoulli-ex-6',
    source: 'diff eq 26 27 4.pdf, стр. 3 (Exercise 2)',
    problem: 'Решите упражнение (Бернулли относительно $x(y)$):',
    problemMath: '2y\\,dx + x(x^2 \\ln y - 1)\\,dy = 0',
    steps: [
      {
        title: 'Переход к производной $\\frac{dx}{dy}$',
        math: '2y\\frac{dx}{dy} - x = -x^3 \\ln y \\implies \\frac{dx}{dy} - \\frac{1}{2y}x = -\\frac{\\ln y}{2y}x^3',
        explanation: 'Уравнение является уравнением Бернулли относительно функции $x(y)$ с $n = 3$! (Также $x = 0$ — решение.)',
      },
      {
        title: 'Замена $z = x^{-2}$',
        math: "z' = -2x^{-3}\\frac{dx}{dy} \\implies \\frac{dz}{dy} + \\frac{1}{y}z = \\frac{\\ln y}{y}",
        explanation: 'Умножили на $-2x^{-3}$ и получили линейное ДУ для $z(y)$.',
      },
      {
        title: 'Интегрирующий множитель $\\lambda(y) = y$',
        math: "(yz)' = \\ln y \\implies yz = y\\ln y - y + C \\implies \\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}",
        explanation: 'Напоминание: $\\int \\ln y\\,dy = y\\ln y - y$.',
      },
    ],
    answerMath: '\\frac{1}{x^2} = \\ln y - 1 + \\frac{C}{y}, \\qquad x = 0',
  },
];

export const riccatiExamples: WorkedExample[] = [
  {
    id: 'riccati-ex-1',
    source: 'diff eq 26 27 4.pdf, стр. 5',
    problem: 'Решите уравнение Риккати, зная частное решение $y_1 = \\frac{2}{x}$:',
    problemMath: "y' + y^2 + \\frac{1}{x}y - \\frac{4}{x^2} = 0, \\qquad y_1 = \\frac{2}{x}",
    steps: [
      {
        title: 'Замена и производная',
        math: "y = \\frac{2}{x} + \\frac{1}{u}, \\qquad y' = -\\frac{2}{x^2} - \\frac{u'}{u^2}",
        explanation: 'Подставляем выражение для $y$ и его производной в уравнение.',
      },
      {
        title: 'Подстановка и сокращение слагаемых без $u$',
        math: "\\left(-\\frac{2}{x^2} - \\frac{u'}{u^2}\\right) + \\left(\\frac{4}{x^2} + \\frac{4}{xu} + \\frac{1}{u^2}\\right) + \\left(\\frac{2}{x^2} + \\frac{1}{xu}\\right) - \\frac{4}{x^2} = 0",
        explanation:
          "Проверяем слагаемые с $x^{-2}$: $-2 + 4 + 2 - 4 = 0$ — сократились! Остаётся $-\\frac{u'}{u^2} + \\frac{5}{xu} + \\frac{1}{u^2} = 0$.",
      },
      {
        title: 'Приведение к линейному ДУ по $u$',
        math: "u' - \\frac{5}{x}u = 1",
        explanation: 'Умножаем обе части уравнения на $-u^2$.',
      },
      {
        title: 'Решение линейного уравнения',
        math: "\\lambda = e^{\\int -\\frac{5}{x}\\,dx} = x^{-5} \\implies (x^{-5}u)' = x^{-5} \\implies x^{-5}u = -\\frac{x^{-4}}{4} + C",
        explanation: 'Отсюда $u = Cx^5 - \\frac{x}{4} = \\frac{C_1 x^5 - x}{4}$ (где $C_1 = 4C$).',
      },
      {
        title: 'Обратная замена',
        math: 'y = \\frac{2}{x} + \\frac{1}{u} = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
        explanation: 'Подставляем найденное $u(x)$ обратно в формулу $y = y_1 + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = \\frac{2}{x} + \\frac{4}{C_1 x^5 - x}',
  },
  {
    id: 'riccati-ex-2',
    source: 'diff eq 26 27 4.pdf, стр. 4',
    problem: 'Решите уравнение Риккати, зная частное решение $y_1 = 1$:',
    problemMath: "\\frac{dy}{dx} = (1 - x)y^2 + (2x - 1)y - x, \\qquad y_1 = 1",
    steps: [
      {
        title: 'Подстановка $y = 1 + \\frac{1}{u}$',
        math: "y' = -\\frac{u'}{u^2}, \\qquad -\\frac{u'}{u^2} = (1-x)\\!\\left(1 + \\frac{2}{u} + \\frac{1}{u^2}\\right) + (2x-1)\\!\\left(1 + \\frac{1}{u}\\right) - x",
        explanation: 'Свободные слагаемые: $(1-x) + (2x-1) - x = 0$ — сократились!',
      },
      {
        title: 'Приведение к линейному ДУ для $u$',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u} + \\frac{1 - x}{u^2} \\implies u' + u = x - 1",
        explanation: 'Умножаем обе части на $-u^2$ (проверка коэффициента при $1/u$: $2 - 2x + 2x - 1 = 1$).',
      },
      {
        title: 'Решение линейного ДУ',
        math: "\\lambda = e^x \\implies (e^x u)' = (x - 1)e^x \\implies e^x u = (x - 2)e^x + C \\implies u = x - 2 + Ce^{-x}",
        explanation: 'Интегрировали по частям: $\\int (x-1)e^x\\,dx = (x-1)e^x - e^x = (x-2)e^x$.',
      },
    ],
    answerMath: 'y = 1 + \\frac{1}{x - 2 + C e^{-x}}',
  },
  {
    id: 'riccati-ex-3',
    source: 'diff eq 26 27 4.pdf, стр. 6 (Example)',
    problem: 'Решите уравнение Риккати, зная частное решение $y_1 = x$:',
    problemMath: "y' + 2xy = 1 + x^2 + y^2, \\qquad y_1 = x",
    steps: [
      {
        title: 'Подстановка $y = x + \\frac{1}{u}$',
        math: "\\left(1 - \\frac{u'}{u^2}\\right) + 2x\\!\\left(x + \\frac{1}{u}\\right) = 1 + x^2 + \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right)",
        explanation: 'Все слагаемые без $u$ ($1 + 2x^2 = 1 + 2x^2$) и даже с $\\frac{2x}{u}$ взаимно уничтожаются!',
      },
      {
        title: 'Уравнение для $u$',
        math: "-\\frac{u'}{u^2} = \\frac{1}{u^2} \\implies u' = -1 \\implies u = C - x",
        explanation: 'Умножаем на $-u^2$ и сразу интегрируем.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{C - x}',
  },
  {
    id: 'riccati-ex-4',
    source: 'diff eq 26 27 4.pdf, стр. 6 (Exercise 1)',
    problem: 'Решите упражнение (подберите простое частное решение $y_1$):',
    problemMath: "xy' - y^2 + (2x + 1)y = x^2 + 2x",
    steps: [
      {
        title: 'Подбор частного решения $y_1 = x$',
        math: 'x(1) - x^2 + (2x + 1)x = x - x^2 + 2x^2 + x = x^2 + 2x',
        explanation: 'Линейная функция $y_1 = x$ идеально подходит!',
      },
      {
        title: 'Подстановка $y = x + \\frac{1}{u}$',
        math: "x\\!\\left(1 - \\frac{u'}{u^2}\\right) - \\left(x^2 + \\frac{2x}{u} + \\frac{1}{u^2}\\right) + (2x+1)\\!\\left(x + \\frac{1}{u}\\right) = x^2 + 2x",
        explanation: "После сокращения получаем $-\\frac{xu'}{u^2} + \\frac{1}{u} - \\frac{1}{u^2} = 0$, откуда $xu' - u = -1$.",
      },
      {
        title: 'Решение линейного ДУ для $u$',
        math: "u' - \\frac{1}{x}u = -\\frac{1}{x} \\implies \\left(\\frac{u}{x}\\right)' = -\\frac{1}{x^2} \\implies \\frac{u}{x} = \\frac{1}{x} + C \\implies u = 1 + Cx",
        explanation: 'Множитель $\\lambda = \\frac{1}{x}$. Подставляем обратно в $y = x + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = x + \\frac{1}{1 + Cx}',
  },
  {
    id: 'riccati-ex-5',
    source: 'diff eq 26 27 4.pdf, стр. 6 (Exercise 2)',
    problem: 'Решите упражнение (подберите частное решение $y_1$):',
    problemMath: "e^{-x}\\frac{dy}{dx} + y^2 - 2ye^x = 1 - e^{2x}",
    steps: [
      {
        title: 'Подбор частного решения $y_1 = e^x$',
        math: 'e^{-x}(e^x) + e^{2x} - 2e^{2x} = 1 - e^{2x}',
        explanation: 'Функция $y_1 = e^x$ удовлетворяет уравнению.',
      },
      {
        title: 'Подстановка $y = e^x + \\frac{1}{u}$',
        math: "e^{-x}\\!\\left(e^x - \\frac{u'}{u^2}\\right) + \\left(e^{2x} + \\frac{2e^x}{u} + \\frac{1}{u^2}\\right) - 2e^x\\!\\left(e^x + \\frac{1}{u}\\right) = 1 - e^{2x}",
        explanation: "И слагаемые без $u$, и слагаемые с $\\frac{2e^x}{u}$ сокращаются! Остаётся $-\\frac{e^{-x}u'}{u^2} + \\frac{1}{u^2} = 0$.",
      },
      {
        title: 'Интегрирование по $u$',
        math: "u' = e^x \\implies u = e^x + C",
        explanation: 'Подставляем $u(x)$ в $y = e^x + \\frac{1}{u}$.',
      },
    ],
    answerMath: 'y = e^x + \\frac{1}{e^x + C}',
  },
];

export const applicationsExamples: WorkedExample[] = [
  {
    id: 'applications-ex-1',
    source: 'diff eq 26 27 4.pdf, стр. 9 (Example 1)',
    problem:
      'Тело температуры $80^\\circ F$ помещают при $t = 0$ в среду с постоянной температурой $50^\\circ F$. Через $5$ минут температура тела упала до $70^\\circ F$. Найдите: (a) температуру через $10$ минут; (b) время, когда температура станет $60^\\circ F$.',
    problemMath: '\\frac{dT}{dt} = -k(T - 50), \\quad T(0)=80, \\quad T(5)=70',
    steps: [
      {
        title: 'Общее решение закона охлаждения',
        math: '\\frac{dT}{T - 50} = -k\\,dt \\implies T(t) = 50 + C e^{-kt}',
        explanation: 'Разделяем переменные и интегрируем. Здесь $T_m = 50^\\circ F$.',
      },
      {
        title: 'Нахождение $C$ из начального условия $T(0) = 80$',
        math: '80 = 50 + C e^0 \\implies C = 30 \\implies T(t) = 50 + 30 e^{-kt}',
        explanation: 'Подставляем $t = 0$, получаем $C = 30$.',
      },
      {
        title: 'Нахождение $e^{-5k}$ и $k$ из $T(5) = 70$',
        math: '70 = 50 + 30 e^{-5k} \\implies e^{-5k} = \\frac{2}{3} \\implies k = \\frac{1}{5}\\ln\\frac{3}{2}',
        explanation: 'Из второго условия сразу выражаем точное значение $e^{-5k} = \\frac{2}{3}$.',
      },
      {
        title: 'Ответ на пункт (a): $T(10)$',
        math: 'T(10) = 50 + 30\\left(e^{-5k}\\right)^2 = 50 + 30\\cdot\\frac{4}{9} = 50 + \\frac{40}{3} = 63.\\overline{3}^\\circ F',
        explanation: 'Используем $(e^{-5k})^2 = e^{-10k}$ без потери точности на округлении.',
      },
      {
        title: 'Ответ на пункт (b): время при $T = 60^\\circ F$',
        math: '60 = 50 + 30 e^{-kt} \\implies e^{-kt} = \\frac{1}{3} \\implies t = \\frac{\\ln 3}{k} = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ мин}',
        explanation: 'Логарифмируем обе части и подставляем $k$.',
      },
    ],
    answerMath:
      '\\text{(a) } T(10) = \\frac{190}{3}^\\circ F \\approx 63.3^\\circ F, \\qquad \\text{(b) } t = 5\\frac{\\ln 3}{\\ln(3/2)} \\approx 13.55\\text{ мин}',
  },
  {
    id: 'applications-ex-2',
    source: 'diff eq 26 27 4.pdf, стр. 10 (Example 2)',
    problem:
      'Чашка кофе имеет начальную температуру $150^\\circ F$. Через $1$ минуту её температура равна $135^\\circ F$. Температура комнаты $70^\\circ F$. Найдите: (a) температуру кофе через $t$ минут; (b) через сколько минут кофе остынет до $75^\\circ F$.',
    problemMath: '\\frac{dT}{dt} = -k(T - 70), \\quad T(0)=150, \\quad T(1)=135',
    steps: [
      {
        title: 'Модель и константа $C$',
        math: 'T(t) = 70 + C e^{-kt}, \\qquad T(0) = 150 \\implies C = 80',
        explanation: 'Здесь $T_m = 70^\\circ F$, значит $T(t) = 70 + 80 e^{-kt}$.',
      },
      {
        title: 'Нахождение $e^{-k}$ из $T(1) = 135$',
        math: '135 = 70 + 80 e^{-k} \\implies e^{-k} = \\frac{65}{80} = \\frac{13}{16} \\implies k = \\ln\\frac{16}{13} \\approx 0.2076',
        explanation: 'Отсюда получаем точную формулу пункта (a).',
      },
      {
        title: 'Время остывания до $75^\\circ F$ (пункт b)',
        math: '75 = 70 + 80\\left(\\frac{13}{16}\\right)^t \\implies \\left(\\frac{13}{16}\\right)^t = \\frac{1}{16} \\implies t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ мин}',
        explanation: 'Логарифмируем обе части.',
      },
    ],
    answerMath:
      '\\text{(a) } T(t) = 70 + 80\\left(\\frac{13}{16}\\right)^t, \\qquad \\text{(b) } t = \\frac{\\ln 16}{\\ln(16/13)} \\approx 13.35\\text{ мин}',
  },
  {
    id: 'applications-ex-3',
    source: 'diff eq 26 27 4.pdf, стр. 11 (Growth & Decay — Example 1)',
    problem:
      'Культура бактерий растёт со скоростью, пропорциональной текущему количеству. Через $1$ час наблюдается $1000$ бактерий, через $4$ часа — $3000$. Найдите: (a) количество бактерий в момент $t$; (b) начальное количество при $t = 0$.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(1) = 1000, \\quad N(4) = 3000',
    steps: [
      {
        title: 'Общее решение',
        math: 'N(t) = N_0 e^{kt}',
        explanation: 'Записываем уравнения для $t = 1$ и $t = 4$: $N_0 e^k = 1000$, $N_0 e^{4k} = 3000$.',
      },
      {
        title: 'Деление уравнений для поиска $k$',
        math: '\\frac{N_0 e^{4k}}{N_0 e^k} = e^{3k} = 3 \\implies e^k = 3^{1/3}, \\quad k = \\frac{\\ln 3}{3} \\approx 0.3662',
        explanation: 'Удобно использовать $e^{kt} = 3^{t/3}$.',
      },
      {
        title: 'Нахождение $N_0$ и формула $N(t)$',
        math: 'N_0 \\cdot 3^{1/3} = 1000 \\implies N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
        explanation: 'Подставляем $N_0$ в $N(t) = N_0 \\cdot 3^{t/3}$.',
      },
    ],
    answerMath:
      '\\text{(a) } N(t) = 1000\\cdot 3^{(t-1)/3} \\approx 693\\, e^{0.3662 t}, \\qquad \\text{(b) } N_0 = \\frac{1000}{\\sqrt[3]{3}} \\approx 693',
  },
  {
    id: 'applications-ex-4',
    source: 'diff eq 26 27 4.pdf, стр. 12 (Growth & Decay — Example 2)',
    problem:
      'Население страны растёт пропорционально своей численности. За $2$ года оно удвоилось, а через $3$ года составило $20\\,000$ человек. Оцените начальную численность населения.',
    problemMath: '\\frac{dN}{dt} = kN, \\quad N(2) = 2N_0, \\quad N(3) = 20\\,000',
    steps: [
      {
        title: 'Нахождение $e^k$ из условия удвоения',
        math: 'N_0 e^{2k} = 2N_0 \\implies e^{2k} = 2 \\implies e^k = \\sqrt{2} = 2^{1/2}',
        explanation: 'Сокращаем на $N_0 > 0$. Получаем $N(t) = N_0 \\cdot 2^{t/2}$.',
      },
      {
        title: 'Нахождение $N_0$ из $N(3) = 20\\,000$',
        math: 'N_0 \\cdot 2^{3/2} = 20\\,000 \\implies N_0 = \\frac{20\\,000}{2\\sqrt{2}} = 5000\\sqrt{2} \\approx 7071',
        explanation: 'Выражаем $N_0$ и оцениваем численно.',
      },
    ],
    answerMath: 'N_0 = 5000\\sqrt{2} \\approx 7071 \\text{ человек}',
  },
];
