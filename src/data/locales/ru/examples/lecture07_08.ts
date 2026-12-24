import type { WorkedExample } from '../../../../types/course';

export const higherOrderTheoryExamples: WorkedExample[] = [
  {
    id: 'higher-order-theory-ex-1',
    source: 'diff eq 26 27 7.pdf, стр. 7 (Example 2)',
    problem:
      "Зная, что $y_p = x^2 - 2$ — частное решение уравнения $y'' + y = x^2$, а $\\sin x$ и $\\cos x$ — решения однородного уравнения $y'' + y = 0$, найдите общее решение.",
    problemMath: "y'' + y = x^2",
    steps: [
      {
        title: 'Проверка частного решения $y_p$',
        math: "y_p = x^2 - 2 \\implies y_p'' = 2 \\implies y_p'' + y_p = 2 + (x^2 - 2) = x^2",
        explanation: 'Убеждаемся, что $y_p = x^2 - 2$ действительно удовлетворяет неоднородному уравнению.',
      },
      {
        title: 'Вычисление Вронскиана для $\\sin x$ и $\\cos x$',
        math: 'W(\\sin x, \\cos x) = \\begin{vmatrix} \\sin x & \\cos x \\\\ \\cos x & -\\sin x \\end{vmatrix} = -\\sin^2 x - \\cos^2 x = -1 \\neq 0',
        explanation: "Определитель отличен от нуля всюду, значит $\\{\\sin x, \\cos x\\}$ — ФСР уравнения $y'' + y = 0$.",
      },
      {
        title: 'Сборка общего решения $y = y_h + y_p$',
        math: 'y_h = c_1 \\sin x + c_2 \\cos x \\implies y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
        explanation: 'Складываем общее решение однородного уравнения с найденным частным решением.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x + x^2 - 2',
  },
  {
    id: 'higher-order-theory-ex-2',
    source: 'diff eq 26 27 7.pdf, стр. 1',
    problem: 'Классифицируйте два линейных дифференциальных уравнения 3-го порядка:',
    problemMath:
      '\\frac{d^3 y}{dx^3} + 2x\\frac{d^2 y}{dx^2} + y = \\sin x \\qquad \\text{и} \\qquad \\frac{d^3 y}{dx^3} + 3\\frac{dy}{dx} - 2y = 0',
    steps: [
      {
        title: 'Первое уравнение',
        explanation:
          'Старшая производная — 3-я; коэффициент при $y\'\'$ равен $2x$ (**переменные коэффициенты**); правая часть $\\sin x \\not\\equiv 0$ (**неоднородное**).',
      },
      {
        title: 'Второе уравнение',
        explanation:
          'Старшая производная — 3-я; все коэффициенты числа $1, 3, -2$ (**постоянные коэффициенты**); правая часть $0$ (**однородное**).',
      },
    ],
    answerMath:
      '\\text{(1) 3-й пор., лин., перем. коэфф., неодн.;} \\quad \\text{(2) 3-й пор., лин., пост. коэфф., одн.}',
  },
  {
    id: 'higher-order-theory-ex-3',
    source: 'diff eq 26 27 7.pdf, стр. 2 (Example 1)',
    problem: 'Проверьте, что любая линейная комбинация $\\sin x$ и $\\cos x$ решает уравнение:',
    problemMath: "y'' + y = 0, \\qquad y = c_1 \\sin x + c_2 \\cos x",
    steps: [
      {
        title: 'Двукратное дифференцирование',
        math: "y' = c_1 \\cos x - c_2 \\sin x, \\qquad y'' = -c_1 \\sin x - c_2 \\cos x = -y",
        explanation: 'Каждая из функций $\\sin x$ и $\\cos x$ решает однородное уравнение.',
      },
      {
        title: 'Принцип суперпозиции (Теорема 2)',
        math: "y'' + y = (-c_1 \\sin x - c_2 \\cos x) + (c_1 \\sin x + c_2 \\cos x) = 0",
        explanation: 'Линейная комбинация решений однородного линейного ДУ также является его решением.',
      },
    ],
    answerMath: 'y = c_1 \\sin x + c_2 \\cos x \\text{ — решение при любых } c_1, c_2',
  },
  {
    id: 'higher-order-theory-ex-4',
    source: 'diff eq 26 27 7.pdf, стр. 2 (Examples 2 и 3)',
    problem: 'Покажите линейную зависимость двух наборов функций:',
    problemMath: '\\{x,\\; 2x\\} \\text{ на } [0, 1] \\qquad \\text{и} \\qquad \\{\\sin x,\\; 3\\sin x,\\; -\\sin x\\} \\text{ на } [-1, 2]',
    steps: [
      {
        title: 'Набор $\\{x, 2x\\}$',
        math: 'c_1 x + c_2(2x) = 0 \\quad \\text{при } c_1 = 2,\\; c_2 = -1',
        explanation: 'Существуют ненулевые константы, дающие тождественный ноль — функции линейно зависимы.',
      },
      {
        title: 'Набор $\\{\\sin x, 3\\sin x, -\\sin x\\}$',
        math: 'c_1 \\sin x + c_2(3\\sin x) + c_3(-\\sin x) = 0 \\quad \\text{при } c_1 = 1,\\; c_2 = 1,\\; c_3 = 4',
        explanation: 'Проверка: $1 + 3 - 4 = 0$. Найдены ненулевые коэффициенты — набор линейно зависим.',
      },
    ],
    answerMath: '\\text{Оба набора линейно зависимы}',
  },
  {
    id: 'higher-order-theory-ex-5',
    source: 'diff eq 26 27 7.pdf, стр. 3',
    problem: 'Исследуйте линейную независимость наборов $\\{1, x, x^2\\}$ и $\\{e^x, -2e^x\\}$:',
    problemMath: 'c_1 + c_2 x + c_3 x^2 = 0 \\qquad \\text{и} \\qquad c_1 e^x + c_2(-2e^x) = 0',
    steps: [
      {
        title: 'Степенные функции $\\{1, x, x^2\\}$',
        math: 'c_1 + c_2 x + c_3 x^2 \\equiv 0 \\implies c_1 = c_2 = c_3 = 0',
        explanation: 'Ненулевой многочлен степени $\\le 2$ имеет не более двух корней, поэтому тождественно нулевой многочлен имеет только нулевые коэффициенты — функции **линейно независимы**.',
      },
      {
        title: 'Экспоненты $\\{e^x, -2e^x\\}$',
        math: '2\\cdot e^x + 1\\cdot (-2e^x) = 0 \\qquad (c_1 = 2,\\; c_2 = 1)',
        explanation: 'Существуют ненулевые константы — функции **линейно зависимы**.',
      },
    ],
    answerMath: '\\{1, x, x^2\\} \\text{ — независимы}; \\qquad \\{e^x, -2e^x\\} \\text{ — зависимы}',
  },
  {
    id: 'higher-order-theory-ex-6',
    source: 'diff eq 26 27 7.pdf, стр. 4 (Examples 1 и 2)',
    problem: 'Запишите общее решение по известной ФСР для двух однородных уравнений:',
    problemMath: "y'' + y = 0 \\quad (\\sin x, \\cos x) \\qquad \\text{и} \\qquad y''' - 2y'' - y' + 2y = 0 \\quad (e^x, e^{-x}, e^{2x})",
    steps: [
      {
        title: 'Уравнение 2-го порядка',
        math: 'y = c_1 \\sin x + c_2 \\cos x',
        explanation: 'ФСР состоит из $2$ линейно независимых решений на $(-\\infty, \\infty)$.',
      },
      {
        title: 'Уравнение 3-го порядка',
        math: 'y = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
        explanation: 'ФСР состоит из $3$ линейно независимых решений $\\{e^x, e^{-x}, e^{2x}\\}$.',
      },
    ],
    answerMath: 'y_1 = c_1\\sin x + c_2\\cos x, \\qquad y_2 = c_1 e^x + c_2 e^{-x} + c_3 e^{2x}',
  },
  {
    id: 'higher-order-theory-ex-7',
    source: 'diff eq 26 27 7.pdf, стр. 5',
    problem: 'Вычислите Вронскиан решений $e^x, e^{2x}, e^{3x}$ и запишите общее решение уравнения:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 0",
    steps: [
      {
        title: 'Составление определителя Вронского $3\\times 3$',
        math: 'W(e^x, e^{2x}, e^{3x}) = \\begin{vmatrix} e^x & e^{2x} & e^{3x} \\\\ e^x & 2e^{2x} & 3e^{3x} \\\\ e^x & 4e^{2x} & 9e^{3x} \\end{vmatrix} = e^{6x}\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{vmatrix}',
        explanation: 'Выносим $e^x$, $e^{2x}$, $e^{3x}$ из столбцов — остаётся определитель Вандермонда.',
      },
      {
        title: 'Вычисление определителя',
        math: 'W = e^{6x}(2 - 1)(3 - 1)(3 - 2) = 2e^{6x} \\neq 0',
        explanation: 'Так как $W \\neq 0$ всюду, набор $\\{e^x, e^{2x}, e^{3x}\\}$ образует ФСР.',
      },
    ],
    answerMath: 'W = 2e^{6x} \\neq 0, \\qquad y = c_1 e^x + c_2 e^{2x} + c_3 e^{3x}',
  },
  {
    id: 'higher-order-theory-ex-8',
    source: 'diff eq 26 27 7.pdf, стр. 6',
    problem: 'Докажите с помощью Вронскиана, что $y_1 = e^{2x}$ и $y_2 = e^{-2x}$ образуют ФСР уравнения:',
    problemMath: "y'' - 4y = 0",
    steps: [
      {
        title: 'Вычисление Вронскиана',
        math: 'W(e^{2x}, e^{-2x}) = \\begin{vmatrix} e^{2x} & e^{-2x} \\\\ 2e^{2x} & -2e^{-2x} \\end{vmatrix} = -2 - 2 = -4 \\neq 0',
        explanation: 'Функции линейно независимы на $(-\\infty, \\infty)$, значит это ФСР.',
      },
    ],
    answerMath: 'W = -4 \\neq 0, \\qquad y = C_1 e^{2x} + C_2 e^{-2x}',
  },
  {
    id: 'higher-order-theory-ex-9',
    source: 'diff eq 26 27 7.pdf, стр. 7 (Example 1)',
    problem: 'Выпишите комплементарную функцию $y_c$ для неоднородного уравнения:',
    problemMath: "y'' - y = \\cos x",
    steps: [
      {
        title: 'Связанное однородное уравнение',
        math: "y'' - y = 0 \\implies y_1 = e^x, \\quad y_2 = e^{-x}",
        explanation: 'В лекции в тексте есть опечатка $y\'\'+y=0$; для уравнения $y\'\'-y=\\cos x$ правильное однородное — $y\'\'-y=0$.',
      },
      {
        title: 'Комплементарная функция $y_c$',
        math: 'W(e^x, e^{-x}) = -2 \\neq 0 \\implies y_c = c_1 e^x + c_2 e^{-x}',
        explanation: 'К $y_c$ нужно прибавить частное решение $y_p = -\\frac{1}{2}\\cos x$, чтобы получить $y = c_1 e^x + c_2 e^{-x} - \\frac{1}{2}\\cos x$.',
      },
    ],
    answerMath: 'y_c = c_1 e^x + c_2 e^{-x}',
  },
];

export const differentialOperatorsExamples: WorkedExample[] = [
  {
    id: 'differential-operators-ex-1',
    source: 'diff eq 26 27 8 .pdf, стр. 7 (Property vii)',
    problem:
      'Сравните произведение операторов с переменными коэффициентами ($L_1 = D,\\; L_2 = x$) и с постоянными коэффициентами ($L_1 = D + 2,\\; L_2 = D - 3$).',
    problemMath: 'L_1 L_2 \\stackrel{?}{=} L_2 L_1',
    steps: [
      {
        title: 'Переменные коэффициенты: $L_1 L_2$',
        math: "(L_1 L_2)y = D(xy) = xy' + y = (xD + 1)y \\implies L_1 L_2 = xD + 1",
        explanation: 'Сначала умножаем $y$ на $x$, потом дифференцируем по правилу произведения.',
      },
      {
        title: 'Переменные коэффициенты: $L_2 L_1$',
        math: "(L_2 L_1)y = x(Dy) = xy' = (xD)y \\implies L_2 L_1 = xD",
        explanation: 'Сначала дифференцируем $y$, потом умножаем на $x$. Видим, что $xD + 1 \\neq xD$!',
      },
      {
        title: 'Постоянные коэффициенты',
        math: '(D+2)(D-3) = D^2 - D - 6 = (D-3)(D+2)',
        explanation:
          'Для операторов с постоянными коэффициентами порядок не важен — они коммутируют как многочлены.',
      },
    ],
    answerMath: 'D\\cdot x = xD + 1 \\neq xD = x\\cdot D, \\qquad (D+2)(D-3) = (D-3)(D+2)',
  },
  {
    id: 'differential-operators-ex-2',
    source: 'diff eq 26 27 8 .pdf, стр. 1',
    problem: 'Примените оператор дифференцирования $D = \\frac{d}{dx}$ к трём функциям:',
    problemMath: 'D(e^{-3x}), \\qquad D(6x^5 - 4x), \\qquad D(\\tan 3x)',
    steps: [
      {
        title: 'Вычисление производных',
        math: 'D(e^{-3x}) = -3e^{-3x}, \\quad D(6x^5 - 4x) = 30x^4 - 4, \\quad D(\\tan 3x) = 3\\sec^2(3x)',
        explanation: 'Запись $Df$ означает обычную первую производную $f\'(x)$ по $x$.',
      },
    ],
    answerMath: '-3e^{-3x}; \\quad 30x^4 - 4; \\quad 3\\sec^2(3x)',
  },
  {
    id: 'differential-operators-ex-3',
    source: 'diff eq 26 27 8 .pdf, стр. 2 (Example 1)',
    problem: 'Примените оператор $L = D^2 + 2D - 4$ к функции $y = e^{2x}$:',
    problemMath: '(D^2 + 2D - 4)e^{2x}',
    steps: [
      {
        title: 'Вычисление производных',
        math: 'D(e^{2x}) = 2e^{2x}, \\qquad D^2(e^{2x}) = 4e^{2x}',
        explanation: 'Каждое применение $D$ к $e^{2x}$ умножает её на $2$.',
      },
      {
        title: 'Сложение',
        math: '(D^2 + 2D - 4)e^{2x} = 4e^{2x} + 2(2e^{2x}) - 4e^{2x} = 4e^{2x}',
        explanation: 'Собираем коэффициенты: $4 + 4 - 4 = 4$.',
      },
    ],
    answerMath: '4e^{2x}',
  },
  {
    id: 'differential-operators-ex-4',
    source: 'diff eq 26 27 8 .pdf, стр. 2 (Example 2)',
    problem: 'Примените оператор $L = D^2 - 3D + 2$ к функции $y = \\sin x$:',
    problemMath: '(D^2 - 3D + 2)\\sin x',
    steps: [
      {
        title: 'Вычисление производных',
        math: 'D(\\sin x) = \\cos x, \\qquad D^2(\\sin x) = -\\sin x',
        explanation: 'Подставляем производные в выражение оператора.',
      },
      {
        title: 'Упрощение',
        math: '-\\sin x - 3\\cos x + 2\\sin x = \\sin x - 3\\cos x',
        explanation: 'Приводим подобные слагаемые с $\\sin x$.',
      },
    ],
    answerMath: '\\sin x - 3\\cos x',
  },
  {
    id: 'differential-operators-ex-5',
    source: 'diff eq 26 27 8 .pdf, стр. 3 (Example 1)',
    problem: 'Найдите произведение операторов с постоянными коэффициентами $L_1 = D + 1$ и $L_2 = D - 1$:',
    problemMath: '(L_1 L_2)y = L_1(L_2 y)',
    steps: [
      {
        title: 'Последовательное действие справа налево',
        math: "(D + 1)\\bigl[(D - 1)y\\bigr] = (D + 1)(y' - y) = (y'' - y') + (y' - y) = y'' - y = (D^2 - 1)y",
        explanation: 'Поскольку коэффициенты постоянные, это совпадает с обычным раскрытием скобок $(D+1)(D-1) = D^2 - 1$.',
      },
    ],
    answerMath: 'L_1 L_2 = D^2 - 1',
  },
  {
    id: 'differential-operators-ex-6',
    source: 'diff eq 26 27 8 .pdf, стр. 3 (Example 2)',
    problem: 'Найдите произведение операторов с переменными коэффициентами $L_1 = xD + 1$ и $L_2 = xD - 1$:',
    problemMath: '(xD + 1)(xD - 1)y',
    steps: [
      {
        title: 'Действие внутреннего оператора $L_2$',
        math: "(L_2)y = (xD - 1)y = xy' - y",
        explanation: 'Раскрываем скобку на тестовой функции $y(x)$.',
      },
      {
        title: 'Действие внешнего оператора $L_1 = xD + 1$',
        math: "xD(xy' - y) + (xy' - y) = x(y' + xy'' - y') + xy' - y = x^2 y'' + xy' - y",
        explanation: 'Обязательно используем правило произведения при дифференцировании $xy\'$! Слагаемые $y\'$ и $-y\'$ сокращаются, остаётся $x^2D^2 + xD - 1$.',
      },
    ],
    answerMath: '(xD + 1)(xD - 1) = x^2 D^2 + xD - 1',
    note: 'Не путайте с $x^2 D^2 - 1$ — лишнее $+xD$ появилось из-за некоммутативности $D$ и $x$!',
  },
  {
    id: 'differential-operators-ex-7',
    source: 'diff eq 26 27 8 .pdf, стр. 4',
    problem: 'Для $L_1 = D$ и $L_2 = xD$ найдите $L_1 L_2$ и $L_2 L_1$ и проверьте коммутативность:',
    problemMath: 'L_1 = D, \\qquad L_2 = xD',
    steps: [
      {
        title: 'Произведение $L_1 L_2$',
        math: "(L_1 L_2)y = D(xy') = y' + xy'' = (xD^2 + D)y \\implies L_1 L_2 = xD^2 + D",
        explanation: 'При дифференцировании $xy\'$ возникает дополнительный член $y\'$.',
      },
      {
        title: 'Произведение $L_2 L_1$',
        math: "(L_2 L_1)y = xD(y') = xy'' = (xD^2)y \\implies L_2 L_1 = xD^2",
        explanation: 'Операторы дают разные результаты.',
      },
    ],
    answerMath: 'L_1 L_2 = xD^2 + D \\neq xD^2 = L_2 L_1 \\quad (\\text{не коммутируют})',
  },
  {
    id: 'differential-operators-ex-8',
    source: 'diff eq 26 27 8 .pdf, стр. 5 (Properties i и ii)',
    problem: 'Проверьте коммутативность и ассоциативность сложения операторов:',
    problemMath: '\\text{(i) } L_1 = D^2 + 2D,\\; L_2 = 3D - 1; \\qquad \\text{(ii) } L_1 = D^2,\\; L_2 = 2D,\\; L_3 = 4',
    steps: [
      {
        title: 'Свойство (i): коммутативность сложения',
        math: 'L_1 + L_2 = (D^2 + 2D) + (3D - 1) = D^2 + 5D - 1 = (3D - 1) + (D^2 + 2D) = L_2 + L_1',
        explanation: 'Оба порядка дают одинаковый оператор.',
      },
      {
        title: 'Свойство (ii): ассоциативность сложения',
        math: 'D^2 + (2D + 4) = D^2 + 2D + 4 = (D^2 + 2D) + 4',
        explanation: 'Расстановка скобок при сложении не влияет на результат.',
      },
    ],
    answerMath: 'L_1 + L_2 = D^2 + 5D - 1; \\qquad L_1 + L_2 + L_3 = D^2 + 2D + 4',
  },
  {
    id: 'differential-operators-ex-9',
    source: 'diff eq 26 27 8 .pdf, стр. 6 (Properties iii, iv, v)',
    problem: 'Проверьте свойства дистрибутивности (iii, iv) и ассоциативности умножения (v):',
    problemMath:
      '\\text{(iii) } x(D+2); \\qquad \\text{(iv) } 3(D^2 - D); \\qquad \\text{(v) } D\\bigl((D+1)(D-2)\\bigr)',
    steps: [
      {
        title: 'Свойство (iii): умножение слева на функцию $g(x) = x$',
        math: "[x(D + 2)]y = x(y' + 2y) = xy' + 2xy = (xD + 2x)y",
        explanation: 'Дистрибутивность при умножении **слева** на функцию выполняется всегда.',
      },
      {
        title: 'Свойство (iv): умножение на константу $k = 3$',
        math: '3(D^2 - D) = 3D^2 - 3D',
        explanation: 'Константа свободно раскрывается на все слагаемые.',
      },
      {
        title: 'Свойство (v): ассоциативность умножения',
        math: 'D\\bigl((D+1)(D-2)\\bigr) = D(D^2 - D - 2) = D^3 - D^2 - 2D = (D^2 + D)(D - 2) = \\bigl(D(D+1)\\bigr)(D-2)',
        explanation: 'Порядок группировки скобок не меняет оператор (при неизменном порядке множителей!).',
      },
    ],
    answerMath: 'xD + 2x; \\qquad 3D^2 - 3D; \\qquad D^3 - D^2 - 2D',
  },
  {
    id: 'differential-operators-ex-10',
    source: 'diff eq 26 27 8 .pdf, стр. 7 (Property vi)',
    problem: 'Проверьте дистрибутивность умножения относительно сложения для $L_1 = D,\\; L_2 = D^2,\\; L_3 = 3x$:',
    problemMath: 'L_1(L_2 + L_3)y \\stackrel{?}{=} (L_1 L_2 + L_1 L_3)y',
    steps: [
      {
        title: 'Левая часть: $D(D^2 + 3x)y$',
        math: "D(y'' + 3xy) = y''' + 3y + 3xy' = (D^3 + 3xD + 3)y",
        explanation: 'Применяем правило произведения к $D(3xy) = 3y + 3xy\'$.',
      },
      {
        title: 'Правая часть: $(L_1 L_2 + L_1 L_3)y$',
        math: "(D^3)y + D(3xy) = y''' + (3xy' + 3y) = (D^3 + 3xD + 3)y",
        explanation: 'Левая и правая части совпадают тождественно.',
      },
    ],
    answerMath: 'L_1(L_2 + L_3) = L_1 L_2 + L_1 L_3 = D^3 + 3xD + 3',
  },
];
