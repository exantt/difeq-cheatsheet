import type { WorkedExample } from '../../../../types/course';

export const operatorFactorizationExamples: WorkedExample[] = [
  {
    id: 'operator-factorization-ex-1',
    source: 'diff eq 26 27 11 .pdf, стр. 2',
    problem: 'Решите методом факторизации операторов:',
    problemMath: "y'' - y = 2e^x",
    steps: [
      {
        title: 'Факторизация и замена',
        math: '(D^2 - 1)y = 2e^x \\implies (D - 1)(D + 1)y = 2e^x, \\qquad u = (D + 1)y',
        explanation: 'Получаем цепочку из двух ДУ 1-го порядка: сначала решаем $(D - 1)u = 2e^x$.',
      },
      {
        title: "Решение первого уравнения ($u' - u = 2e^x$)",
        math: "\\lambda = e^{-x} \\implies (e^{-x} u)' = 2 \\implies e^{-x} u = 2x + C_1 \\implies u = (2x + C_1)e^x",
        explanation: 'Нашли $u(x)$ с первой произвольной постоянной $C_1$.',
      },
      {
        title: "Второе уравнение ($y' + y = u$)",
        math: "y' + y = (2x + C_1)e^x, \\quad \\lambda = e^x \\implies (e^x y)' = (2x + C_1)e^{2x}",
        explanation: 'Интегрирующий множитель равен $e^x$.',
      },
      {
        title: 'Интегрирование по частям и выражение $y$',
        math: 'e^x y = (2x + C_1)\\frac{e^{2x}}{2} - \\frac{e^{2x}}{2} + C_2 \\implies y = \\left(\\frac{C_1 - 1}{2}\\right)e^x + C_2 e^{-x} + xe^x',
        explanation: 'Умножаем всё на $e^{-x}$ и переобозначаем константу $c_1 = \\frac{C_1 - 1}{2}$.',
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} + x e^x',
  },
  {
    id: 'operator-factorization-ex-2',
    source: 'diff eq 26 27 11 .pdf, стр. 3',
    problem: 'Найдите общее решение методом факторизации операторов:',
    problemMath: "y'' + y' - 6y = 1 - 6x",
    steps: [
      {
        title: 'Факторизация и замена $u = (D + 3)y$',
        math: '(D^2 + D - 6)y = (D - 2)(D + 3)y = 1 - 6x \\implies (D - 2)u = 1 - 6x',
        explanation: 'Постоянные коэффициенты позволяют разложить оператор как квадратный трёхчлен.',
      },
      {
        title: "Первое уравнение ($u' - 2u = 1 - 6x$)",
        math: "\\lambda = e^{-2x} \\implies (e^{-2x} u)' = (1 - 6x)e^{-2x} \\implies u = 3x + 1 + C_1 e^{2x}",
        explanation: 'Проверка: $u\' - 2u = 3 - 2(3x + 1) = 1 - 6x$.',
      },
      {
        title: "Второе уравнение ($y' + 3y = 3x + 1 + C_1 e^{2x}$)",
        math: "\\lambda = e^{3x} \\implies (e^{3x} y)' = (3x + 1)e^{3x} + C_1 e^{5x}",
        explanation: 'Интегрируем: $e^{3x} y = x e^{3x} + \\frac{C_1}{5} e^{5x} + c_2$ (проверка: $(xe^{3x})\' = (3x+1)e^{3x}$!).',
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{-3x} + x',
    note: 'Обозначили $c_1 = C_1/5$. Проверка: $0 + 1 - 6x = 1 - 6x$.',
  },
  {
    id: 'operator-factorization-ex-3',
    source: 'diff eq 26 27 11 .pdf, стр. 4',
    problem: 'Решите уравнение с переменными коэффициентами методом факторизации:',
    problemMath: "xy'' + (x - 1)y' - y = x^2",
    steps: [
      {
        title: 'Факторизация оператора (проверка обязательна!)',
        math: '(xD - 1)(D + 1)y = (xD - 1)(y\' + y) = x(y\'\' + y\') - (y\' + y) = xy\'\' + (x - 1)y\' - y',
        explanation: 'Оператор разложился точно! Вводим $u = (D + 1)y$.',
      },
      {
        title: "Первое уравнение ($xu' - u = x^2$)",
        math: "u' - \\frac{1}{x}u = x \\implies \\left(\\frac{u}{x}\\right)' = 1 \\implies u = x^2 + C_1 x",
        explanation: 'Делим на $x$ ($x \\neq 0$), множитель $\\lambda = \\frac{1}{x}$.',
      },
      {
        title: "Второе уравнение ($y' + y = x^2 + C_1 x$)",
        math: "\\lambda = e^x \\implies (e^x y)' = (x^2 + C_1 x)e^x",
        explanation: 'Интегрируем по частям: $e^x y = (x^2 - 2x + 2)e^x + C_1(x - 1)e^x + c_1$.',
      },
    ],
    answerMath: 'y = c_1 e^{-x} + C_1(x - 1) + x^2 - 2x + 2',
  },
  {
    id: 'operator-factorization-ex-4',
    source: 'diff eq 26 27 11 .pdf, стр. 5',
    problem: 'Решите однородное уравнение с переменными коэффициентами:',
    problemMath: "(x + 1)y'' + (x - 1)y' - 2y = 0",
    steps: [
      {
        title: 'Факторизация оператора',
        math: '\\bigl[(x + 1)D - 2\\bigr](D + 1)y = (x+1)(y\'\' + y\') - 2(y\' + y) = (x+1)y\'\' + (x-1)y\' - 2y',
        explanation: 'Проверка раскрытием сошлась идеально! Вводим $u = (D + 1)y$.',
      },
      {
        title: "Первое уравнение: $(x+1)u' - 2u = 0$",
        math: '\\frac{du}{u} = \\frac{2\\,dx}{x + 1} \\implies \\ln|u| = 2\\ln|x + 1| + C \\implies u = C_1(x + 1)^2',
        explanation: 'Разделяем переменные и находим $u(x)$.',
      },
      {
        title: "Второе уравнение: $y' + y = C_1(x^2 + 2x + 1)$",
        math: "\\lambda = e^x \\implies (e^x y)' = C_1(x^2 + 2x + 1)e^x \\implies e^x y = C_1(x^2 + 1)e^x + c_2",
        explanation: 'Проверка: $\\bigl[(x^2 + 1)e^x\\bigr]\' = (x^2 + 2x + 1)e^x$. Делим на $e^x$.',
      },
    ],
    answerMath: 'y = c_1(x^2 + 1) + c_2 e^{-x}',
  },
  {
    id: 'operator-factorization-ex-5',
    source: 'diff eq 26 27 11 .pdf, стр. 6',
    problem: 'Решите однородное уравнение с переменными коэффициентами:',
    problemMath: "xy'' - (1 + 3x)y' + 3y = 0",
    steps: [
      {
        title: 'Факторизация оператора',
        math: "(xD - 1)(D - 3)y = x(y'' - 3y') - (y' - 3y) = xy'' - (1 + 3x)y' + 3y",
        explanation: 'Вводим $u = (D - 3)y$.',
      },
      {
        title: "Первое уравнение: $xu' - u = 0$",
        math: '\\frac{du}{u} = \\frac{dx}{x} \\implies u = C_1 x',
        explanation: 'Нашли $u(x)$.',
      },
      {
        title: "Второе уравнение: $y' - 3y = C_1 x$",
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = C_1 x e^{-3x} \\implies e^{-3x} y = -\\frac{C_1}{9}(3x + 1)e^{-3x} + C_2",
        explanation: 'Умножаем всё на $e^{3x}$ (включая константу $C_2$!) и обозначаем $c_1 = -C_1/9$.',
      },
    ],
    answerMath: 'y = c_1(3x + 1) + C_2 e^{3x}',
  },
  {
    id: 'operator-factorization-ex-6',
    source: 'diff eq 26 27 11 .pdf, стр. 7',
    problem: 'Решите методом факторизации операторов:',
    problemMath: "y'' - y = 2\\cos x",
    steps: [
      {
        title: 'Факторизация и замена $u = (D + 1)y$',
        math: '(D - 1)(D + 1)y = 2\\cos x \\implies u\' - u = 2\\cos x',
        explanation: 'Интегрирующий множитель $\\lambda = e^{-x}$: $(e^{-x}u)\' = 2e^{-x}\\cos x$.',
      },
      {
        title: 'Поиск $u(x)$',
        math: 'u = \\sin x - \\cos x + C_1 e^x',
        explanation: 'Проверка: $u\' - u = (\\cos x + \\sin x) - (\\sin x - \\cos x) = 2\\cos x$!',
      },
      {
        title: "Второе уравнение: $y' + y = \\sin x - \\cos x + C_1 e^x$",
        math: "\\lambda = e^x \\implies (e^x y)' = e^x(\\sin x - \\cos x) + C_1 e^{2x} \\implies e^x y = -e^x\\cos x + \\frac{C_1}{2}e^{2x} + C_2",
        explanation: 'Проверка: $(-e^x\\cos x)\' = e^x(\\sin x - \\cos x)$! Умножаем всё на $e^{-x}$.',
      },
    ],
    answerMath: 'y = c_1 e^x + C_2 e^{-x} - \\cos x',
  },
];

export const reductionOfOrderExamples: WorkedExample[] = [
  {
    id: 'reduction-of-order-ex-1',
    source: 'diff eq 26 27 11 .pdf, стр. 8',
    problem:
      'Зная, что $y_1 = x$ — решение уравнения ниже, найдите общее решение методом понижения порядка:',
    problemMath: "x^2 y'' - 4xy' + 4y = 0, \\qquad y_1 = x",
    steps: [
      {
        title: 'Замена $y = xv$ и производные',
        math: "y = xv, \\qquad y' = xv' + v, \\qquad y'' = xv'' + 2v'",
        explanation: 'Дифференцируем произведение $xv$ дважды.',
      },
      {
        title: 'Подстановка в уравнение',
        math: "x^2(xv'' + 2v') - 4x(xv' + v) + 4xv = 0 \\implies x^3 v'' - 2x^2 v' = 0",
        explanation:
          "Слагаемые с $v$ ($-4xv + 4xv$) сократились — проверка пройдена! Делим на $x^2$ (при $x \\neq 0$): $xv'' - 2v' = 0$.",
      },
      {
        title: "Замена $w = v'$ и решение ДУ 1-го порядка",
        math: 'x\\frac{dw}{dx} = 2w \\implies \\frac{dw}{w} = \\frac{2}{x}\\,dx \\implies \\ln|w| = 2\\ln|x| + C \\implies w = C_1 x^2',
        explanation: 'Разделяем переменные и находим $w$.',
      },
      {
        title: "Интегрирование $v' = w$ и возврат к $y$",
        math: 'v = \\int C_1 x^2\\,dx + C_2 = c_1 x^3 + c_2 \\implies y = xv = c_1 x^4 + c_2 x',
        explanation: 'Обозначили $c_1 = C_1/3$, $c_2 = C_2$ и умножили $v$ на $x$.',
      },
    ],
    answerMath: 'y = c_1 x^4 + c_2 x',
  },
  {
    id: 'reduction-of-order-ex-2',
    source: 'diff eq 26 27 11 .pdf, стр. 9',
    problem:
      'Зная, что $y_1 = e^x$ — решение однородной части уравнения, найдите общее решение:',
    problemMath: "xy'' + 2(1 - x)y' + (x - 2)y = 2e^x, \\qquad y_1 = e^x",
    steps: [
      {
        title: 'Подстановка $y = e^x v$ и сокращение $v$',
        math: "x(v'' + 2v' + v) + 2(1 - x)(v' + v) + (x - 2)v = 2",
        explanation: 'Сократили на $e^x$. Коэффициент при $v$: $x + 2 - 2x + x - 2 = 0$! Коэффициент при $v\'$: $2x + 2 - 2x = 2$. Остаётся $xv\'\' + 2v\' = 2$.',
      },
      {
        title: "Линейное ДУ относительно $w = v'$",
        math: "w' + \\frac{2}{x}w = \\frac{2}{x} \\implies (x^2 w)' = 2x \\implies x^2 w = x^2 + C_1 \\implies w = 1 + \\frac{C_1}{x^2}",
        explanation: 'Интегрирующий множитель $\\lambda(x) = x^2$.',
      },
      {
        title: 'Интегрирование $v\' = w$ и возврат к $y = e^x v$',
        math: 'v = x - \\frac{C_1}{x} + C_2 \\implies y = x e^x + c_1 \\frac{e^x}{x} + C_2 e^x',
        explanation: 'Обозначили $c_1 = -C_1$.',
      },
    ],
    answerMath: 'y = c_1 \\frac{e^x}{x} + C_2 e^x + x e^x',
  },
  {
    id: 'reduction-of-order-ex-3',
    source: 'diff eq 26 27 11 .pdf, стр. 10',
    problem: 'Зная, что $y_1 = e^x$ — решение уравнения, найдите общее решение:',
    problemMath: "xy'' - (x + 2)y' + 2y = 0, \\qquad y_1 = e^x",
    steps: [
      {
        title: 'Подстановка $y = e^x v$ и сокращение на $e^x$',
        math: "x(v'' + 2v' + v) - (x + 2)(v' + v) + 2v = 0 \\implies xv'' + (x - 2)v' = 0",
        explanation: 'Слагаемые с $v$ обнулились: $x - x - 2 + 2 = 0$.',
      },
      {
        title: "Замена $w = v'$ и разделение переменных",
        math: '\\frac{dw}{w} = \\left(\\frac{2}{x} - 1\\right)dx \\implies \\ln|w| = 2\\ln|x| - x + C \\implies w = C_1 x^2 e^{-x}',
        explanation: 'Интегрируем для $w(x)$.',
      },
      {
        title: 'Интегрирование по частям и возврат к $y$',
        math: 'v = \\int C_1 x^2 e^{-x}\\,dx + C_2 = -C_1(x^2 + 2x + 2)e^{-x} + C_2',
        explanation: 'Умножаем $v$ на $e^x$: экспонента в первом слагаемом сокращается! Обозначаем $c_1 = -C_1$.',
      },
    ],
    answerMath: 'y = c_1(x^2 + 2x + 2) + C_2 e^x',
  },
  {
    id: 'reduction-of-order-ex-4',
    source: 'diff eq 26 27 11 .pdf, стр. 11',
    problem: 'Зная, что $y_1 = x$ — решение однородной части, найдите общее решение ($x > 0$):',
    problemMath: "x^2 y'' - xy' + y = x, \\qquad y_1 = x",
    steps: [
      {
        title: 'Подстановка $y = xv$',
        math: "x^2(xv'' + 2v') - x(xv' + v) + xv = x \\implies x^3 v'' + x^2 v' = x",
        explanation: 'Слагаемые с $v$ сократились. Делим на $x^2$: $xw\' + w = \\frac{1}{x}$.',
      },
      {
        title: "Интегрирование для $w = v'$",
        math: "(xw)' = \\frac{1}{x} \\implies xw = \\ln x + C_1 \\implies w = \\frac{\\ln x + C_1}{x}",
        explanation: 'Левая часть сразу является производной $(xw)\'$!',
      },
      {
        title: 'Интегрирование $v\' = w$ и возврат к $y$',
        math: 'v = \\frac{1}{2}(\\ln x)^2 + C_1 \\ln x + C_2 \\implies y = C_1 x\\ln x + C_2 x + \\frac{1}{2}x(\\ln x)^2',
        explanation: 'Сделали замену $t = \\ln x \\Rightarrow dt = dx/x$.',
      },
    ],
    answerMath: 'y = C_2 x + C_1 x\\ln x + \\frac{1}{2}x(\\ln x)^2',
  },
  {
    id: 'reduction-of-order-ex-5',
    source: 'diff eq 26 27 11 .pdf, стр. 12',
    problem: 'Зная, что $y_1 = x^2$ — решение однородной части, найдите общее решение:',
    problemMath: "x^2 y'' + xy' - 4y = -6x - 4, \\qquad y_1 = x^2",
    steps: [
      {
        title: 'Подстановка $y = x^2 v$',
        math: "y' = x^2 v' + 2xv, \\quad y'' = x^2 v'' + 4xv' + 2v \\implies x^4 v'' + 5x^3 v' = -6x - 4",
        explanation: 'Слагаемые с $v$ ($2 + 2 - 4 = 0$) сократились! Делим на $x^4$: $w\' + \\frac{5}{x}w = -6x^{-3} - 4x^{-4}$.',
      },
      {
        title: 'Интегрирующий множитель $\\lambda(x) = x^5$',
        math: "(x^5 w)' = -6x^2 - 4x \\implies x^5 w = -2x^3 - 2x^2 + C_1 \\implies w = -2x^{-2} - 2x^{-3} + C_1 x^{-5}",
        explanation: 'Нашли $w = v\'$.',
      },
      {
        title: 'Интегрирование $v\' = w$ и умножение на $x^2$',
        math: 'v = 2x^{-1} + x^{-2} - \\frac{C_1}{4}x^{-4} + C_2 \\implies y = x^2 v = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
        explanation: 'Обозначили $c_1 = -C_1/4$. Проверка частного решения: $x(2) - 4(2x + 1) = -6x - 4$!',
      },
    ],
    answerMath: 'y = C_2 x^2 + \\frac{c_1}{x^2} + 2x + 1',
  },
];
