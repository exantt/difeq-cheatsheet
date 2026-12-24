import type { WorkedExample } from '../../../../types/course';

export const solvableForPExamples: WorkedExample[] = [
  {
    id: 'solvable-for-p-ex-1',
    source: 'diff eq 26 27 5-6.pdf, стр. 3',
    problem: "Решите уравнение (разрешимое относительно $p = y'$):",
    problemMath: "(y')^2 - xy' - 6x^2 = 0",
    steps: [
      {
        title: "Замена $p = y'$ и разложение на множители",
        math: 'p^2 - xp - 6x^2 = 0 \\implies (p - 3x)(p + 2x) = 0',
        explanation: 'Находим корни квадратного уравнения относительно $p$: $p_1 = 3x$, $p_2 = -2x$.',
      },
      {
        title: 'Решение первого уравнения ($p = 3x$)',
        math: '\\frac{dy}{dx} = 3x \\implies y = \\frac{3}{2}x^2 + c \\implies y - \\frac{3}{2}x^2 - c = 0',
        explanation: 'Прямое интегрирование по $x$.',
      },
      {
        title: 'Решение второго уравнения ($p = -2x$)',
        math: '\\frac{dy}{dx} = -2x \\implies y = -x^2 + c \\implies y + x^2 - c = 0',
        explanation: 'Прямое интегрирование по $x$.',
      },
      {
        title: 'Объединение в общее решение',
        math: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
        explanation: 'Перемножаем оба полученных семейства решений.',
      },
    ],
    answerMath: '\\left(y - \\frac{3}{2}x^2 - c\\right)\\left(y + x^2 - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-2',
    source: 'diff eq 26 27 5-6.pdf, стр. 1',
    problem: "Решите уравнение ($p = y'$):",
    problemMath: 'p^2 - 5p + 6 = 0',
    steps: [
      {
        title: 'Разложение на множители',
        math: '(p - 2)(p - 3) = 0 \\implies p = 2 \\quad \\text{или} \\quad p = 3',
        explanation: 'Находим корни квадратного трёхчлена.',
      },
      {
        title: 'Интегрирование каждого множителя',
        math: 'y = 2x + c, \\qquad y = 3x + c',
        explanation: 'Заменяем постоянные интегрирования на одну общую $c$ и перемножаем.',
      },
    ],
    answerMath: '(y - 2x - c)(y - 3x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-3',
    source: 'diff eq 26 27 5-6.pdf, стр. 2',
    problem: "Решите уравнение ($p = y'$):",
    problemMath: 'p^2 - p - 6 = 0',
    steps: [
      {
        title: 'Разложение на множители',
        math: '(p - 3)(p + 2) = 0 \\implies p = 3 \\quad \\text{или} \\quad p = -2',
        explanation: 'Два линейных множителя относительно $p$.',
      },
      {
        title: 'Интегрирование и объединение',
        math: 'y - 3x - c = 0, \\qquad y + 2x - c = 0',
        explanation: 'Записываем общее решение как произведение.',
      },
    ],
    answerMath: '(y - 3x - c)(y + 2x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-4',
    source: 'diff eq 26 27 5-6.pdf, стр. 4 (Example)',
    problem: 'Решите дифференциальное уравнение 3-й степени по производной:',
    problemMath: "(y')^3 + y(y')^2 - x^2 y^2 y' - x^2 y^3 = 0",
    steps: [
      {
        title: 'Группировка и разложение на множители',
        math: 'p^2(p + y) - x^2 y^2(p + y) = 0 \\implies (p + y)(p^2 - x^2 y^2) = 0 \\implies (p + y)(p - xy)(p + xy) = 0',
        explanation: 'Выносим общие множители и применяем формулу разности квадратов.',
      },
      {
        title: 'Решение трёх уравнений с разделяющимися переменными',
        math: '\\begin{cases} y\' = -y \\implies y = c e^{-x} \\\\ y\' = xy \\implies y = c e^{x^2/2} \\\\ y\' = -xy \\implies y = c e^{-x^2/2} \\end{cases}',
        explanation: 'Тривиальное решение $y = 0$ входит в каждое семейство при $c = 0$.',
      },
    ],
    answerMath: '(y - c e^{-x})(y - c e^{x^2/2})(y - c e^{-x^2/2}) = 0',
  },
  {
    id: 'solvable-for-p-ex-5',
    source: 'diff eq 26 27 5-6.pdf, стр. 4 (Exercise 1)',
    problem: "Решите упражнение ($p = y'$):",
    problemMath: 'p^3 - 2p^2 - p + 2 = 0',
    steps: [
      {
        title: 'Разложение кубического многочлена',
        math: 'p^2(p - 2) - (p - 2) = 0 \\implies (p - 2)(p^2 - 1) = 0 \\implies (p - 2)(p - 1)(p + 1) = 0',
        explanation: 'Получаем три постоянных значения наклона: $p = 2, 1, -1$.',
      },
      {
        title: 'Интегрирование',
        math: 'y = 2x + c, \\qquad y = x + c, \\qquad y = -x + c',
        explanation: 'Перемножаем все три линейных семейства.',
      },
    ],
    answerMath: '(y - 2x - c)(y - x - c)(y + x - c) = 0',
  },
  {
    id: 'solvable-for-p-ex-6',
    source: 'diff eq 26 27 5-6.pdf, стр. 4 (Exercise 2)',
    problem: "Решите упражнение ($p = y'$, $|x| < |a|$):",
    problemMath: '(a^2 - x^2)p^3 + bx(a^2 - x^2)p^2 - p - bx = 0',
    steps: [
      {
        title: 'Группировка множителей',
        math: '(a^2 - x^2)p^2(p + bx) - (p + bx) = 0 \\implies (p + bx)\\bigl[(a^2 - x^2)p^2 - 1\\bigr] = 0',
        explanation: 'Отсюда $p = -bx$ или $p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}}$.',
      },
      {
        title: 'Интегрирование каждого случая',
        math: "p = -bx \\implies y = -\\frac{b}{2}x^2 + c; \\qquad p = \\pm\\frac{1}{\\sqrt{a^2 - x^2}} \\implies y = \\pm\\arcsin\\!\\left(\\frac{x}{a}\\right) + c",
        explanation: 'Используем табличный интеграл $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\frac{x}{a}$ (при $a > 0$).',
      },
    ],
    answerMath:
      '\\left(y + \\frac{b}{2}x^2 - c\\right)\\!\\left(y - \\arcsin\\frac{x}{a} - c\\right)\\!\\left(y + \\arcsin\\frac{x}{a} - c\\right) = 0',
  },
  {
    id: 'solvable-for-p-ex-7',
    source: 'diff eq 26 27 5-6.pdf, стр. 8',
    problem: "Решите уравнение (уже разложено на множители относительно $p = y'$):",
    problemMath: "(y' - 1)\\bigl((y')^2 - 4y\\bigr) = 0",
    steps: [
      {
        title: 'Первый множитель ($p = 1$)',
        math: '\\frac{dy}{dx} = 1 \\implies y = x + c \\implies y - x - c = 0',
        explanation: 'Семейство прямых с угловым коэффициентом $1$.',
      },
      {
        title: 'Второй множитель ($p^2 = 4y$, $y \\ge 0$)',
        math: '\\frac{dy}{dx} = \\pm 2\\sqrt{y} \\implies \\frac{dy}{\\sqrt{y}} = \\pm 2\\,dx \\implies 2\\sqrt{y} = \\pm 2(x + c) \\implies y = (x + c)^2',
        explanation: 'Также при $y = 0$ второй множитель обнуляется — это особое решение.',
      },
    ],
    answerMath: '\\bigl(y - x - c\\bigr)\\bigl(y - (x + c)^2\\bigr) = 0, \\qquad y = 0 \\text{ (особое)}',
  },
];

export const solvableForYExamples: WorkedExample[] = [
  {
    id: 'solvable-for-y-ex-1',
    source: 'diff eq 26 27 5-6.pdf, стр. 6',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: "y = y' + \\ln y' \\quad (y' > 0)",
    steps: [
      {
        title: "Запись с $p = y'$ и дифференцирование по $x$",
        math: 'y = p + \\ln p \\implies p = \\frac{dp}{dx} + \\frac{1}{p}\\frac{dp}{dx} = \\left(1 + \\frac{1}{p}\\right)\\frac{dp}{dx}',
        explanation: 'Слева $\\frac{dy}{dx} = p$, справа дифференцируем по $x$ по правилу сложной функции.',
      },
      {
        title: 'Разделение переменных $x$ и $p$',
        math: 'dx = \\left(\\frac{1}{p} + \\frac{1}{p^2}\\right)dp',
        explanation: 'Делим обе части на $p > 0$ и умножаем на $dx$.',
      },
      {
        title: 'Интегрирование по $p$',
        math: 'x = \\ln p - \\frac{1}{p} + C',
        explanation: 'Получили явное выражение $x$ через параметр $p$.',
      },
      {
        title: 'Параметрическое решение',
        math: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\quad (p > 0)',
        explanation: 'Выразить $p$ через $x$ в элементарных функциях нельзя, поэтому записываем ответ в параметрической форме.',
      },
    ],
    answerMath: '\\begin{cases} x = \\ln p - \\frac{1}{p} + C \\\\ y = p + \\ln p \\end{cases} \\; (p > 0)',
  },
  {
    id: 'solvable-for-y-ex-2',
    source: 'diff eq 26 27 5-6.pdf, стр. 5',
    problem: 'Решите уравнение (разрешимое относительно $y$):',
    problemMath: "(y')^3 + y' - y = 0",
    steps: [
      {
        title: 'Выражение $y$ и дифференцирование по $x$',
        math: 'y = p^3 + p \\implies p = (3p^2 + 1)\\frac{dp}{dx}',
        explanation: 'При $p = 0$ получаем постоянное (особое) решение $y = 0$.',
      },
      {
        title: 'Разделение переменных и интегрирование',
        math: 'dx = \\left(3p + \\frac{1}{p}\\right)dp \\implies x = \\frac{3}{2}p^2 + \\ln|p| + C',
        explanation: 'Делим на $p \\neq 0$ и интегрируем по $p$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = \\frac{3}{2}p^2 + \\ln|p| + C \\\\ y = p^3 + p \\end{cases} \\; (p \\neq 0), \\qquad y = 0',
  },
  {
    id: 'solvable-for-y-ex-3',
    source: 'diff eq 26 27 5-6.pdf, стр. 7',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: "y = x^2 y' + 1",
    steps: [
      {
        title: 'Способ 1 — дифференцирование по $x$ ($y = x^2 p + 1$)',
        math: "p = 2xp + x^2\\frac{dp}{dx} \\implies \\frac{dp}{p} = \\frac{1 - 2x}{x^2}\\,dx = \\left(\\frac{1}{x^2} - \\frac{2}{x}\\right)dx",
        explanation: 'При $p = 0$ получаем $y = 1$. При $p \\neq 0$ интегрируем: $\\ln|p| = -\\frac{1}{x} - 2\\ln|x| + C_1 \\implies p = \\frac{C}{x^2} e^{-1/x}$.',
      },
      {
        title: 'Подстановка $p$ обратно в $y = x^2 p + 1$',
        math: 'y = x^2 \\cdot \\frac{C}{x^2} e^{-1/x} + 1 = 1 + C e^{-1/x}',
        explanation: 'Случай $y = 1$ включается при $C = 0$.',
      },
    ],
    answerMath: 'y = 1 + C e^{-1/x}',
    note: 'Быстрая проверка: это уравнение также решается прямым разделением переменных $\\frac{dy}{y - 1} = \\frac{dx}{x^2}$.',
  },
];

export const solvableForXExamples: WorkedExample[] = [
  {
    id: 'solvable-for-x-ex-1',
    source: 'diff eq 26 27 5-6.pdf, стр. 11',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: 'x = 1 + p^2, \\qquad p = \\frac{dy}{dx}',
    steps: [
      {
        title: 'Дифференцирование по $y$',
        math: '\\frac{dx}{dy} = 2p\\frac{dp}{dy} \\implies \\frac{1}{p} = 2p\\frac{dp}{dy}',
        explanation: 'Заменяем $\\frac{dx}{dy}$ на $\\frac{1}{p}$.',
      },
      {
        title: 'Разделение переменных и интегрирование',
        math: 'dy = 2p^2\\,dp \\implies y = \\frac{2}{3}p^3 + C',
        explanation: 'Умножаем обе части на $p\\,dy$ и интегрируем.',
      },
      {
        title: 'Исключение параметра $p$',
        math: 'p^2 = x - 1 \\implies (y - C)^2 = \\frac{4}{9}p^6 = \\frac{4}{9}(x - 1)^3',
        explanation:
          "Возводим $y - C = \\frac{2}{3}p^3$ в квадрат и подставляем $p^2 = x - 1$.",
      },
    ],
    answerMath: '(y - C)^2 = \\frac{4}{9}(x - 1)^3',
  },
  {
    id: 'solvable-for-x-ex-2',
    source: 'diff eq 26 27 5-6.pdf, стр. 9',
    problem: 'Решите уравнение (разрешимое относительно $x$):',
    problemMath: 'y = 2px + y^2 p^3',
    steps: [
      {
        title: 'Выражение $x$ и дифференцирование по $y$',
        math: 'x = \\frac{y}{2p} - \\frac{y^2 p^2}{2} \\implies \\frac{1}{p} = \\frac{1}{2p} - \\frac{y}{2p^2}\\frac{dp}{dy} - yp^2 - y^2 p\\frac{dp}{dy}',
        explanation: 'Собираем слагаемые: $\\frac{1}{2p} + yp^2 + \\left(\\frac{y}{2p^2} + y^2 p\\right)\\frac{dp}{dy} = 0$.',
      },
      {
        title: 'Вынесение общего множителя',
        math: '\\left(\\frac{1}{2p} + yp^2\\right)\\!\\left(1 + \\frac{y}{p}\\frac{dp}{dy}\\right) = 0',
        explanation: 'Замечаем красивый общий множитель $\\left(\\frac{1}{2p} + yp^2\\right)$!',
      },
      {
        title: 'Общее решение ($p + y\\,dp/dy = 0$)',
        math: '\\frac{dp}{p} + \\frac{dy}{y} = 0 \\implies py = c \\implies p = \\frac{c}{y}',
        explanation: 'Подставляем $p = c/y$ в исходное уравнение: $y = 2\\frac{c}{y}x + y^2\\frac{c^3}{y^3} \\implies y^2 = 2cx + c^3$.',
      },
      {
        title: 'Особое решение (первая скобка $= 0$)',
        math: 'yp^3 = -\\frac{1}{2} \\implies 2x = \\frac{y}{p} - y^2 p^2 = \\frac{3y}{2p} \\implies \\frac{27}{4}y^2 = -8x^3',
        explanation: 'Исключаем $p$ из $yp^3 = -1/2$ и $y = 2px - x \\implies y = \\frac{4}{3}px$? Проверим: $y = 2px + y^2 p^3 = 2px - \\frac{1}{2}y \\implies \\frac{3}{2}y = 2px \\implies p = \\frac{3y}{4x}$; подставляем в $yp^3 = -\\frac{1}{2}$: $y\\cdot\\frac{27y^3}{64x^3} = -\\frac{1}{2} \\implies 27y^4 + 32x^3 = 0$! Проверка верна.',
      },
    ],
    answerMath: 'y^2 = 2cx + c^3 \\text{ (общее)}, \\qquad 27y^4 + 32x^3 = 0 \\text{ (особое)}',
  },
  {
    id: 'solvable-for-x-ex-3',
    source: 'diff eq 26 27 5-6.pdf, стр. 10',
    problem: 'Решите дифференциальное уравнение ($|p| > 1$):',
    problemMath: 'e^{p - x} = p^2 - 1',
    steps: [
      {
        title: 'Выражение $x$ через $p$',
        math: 'p - x = \\ln(p^2 - 1) \\implies x = p - \\ln(p^2 - 1)',
        explanation: 'Логарифмируем обе части и выражаем $x$.',
      },
      {
        title: 'Дифференцирование по $p$ и использование $dy = p\\,dx$',
        math: '\\frac{dx}{dp} = 1 - \\frac{2p}{p^2 - 1} \\implies dy = p\\left(1 - \\frac{2p}{p^2 - 1}\\right)dp = \\left(p - 2 - \\frac{2}{p^2 - 1}\\right)dp',
        explanation: 'Уравнение не содержит $y$, поэтому находим $y(p)$ прямым интегрированием!',
      },
      {
        title: 'Интегрирование по $p$',
        math: 'y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p - 1}{p + 1}\\right| + C',
        explanation: 'Напоминание: $\\int \\frac{2}{p^2 - 1}\\,dp = \\int\\left(\\frac{1}{p-1} - \\frac{1}{p+1}\\right)dp = \\ln\\left|\\frac{p-1}{p+1}\\right|$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = p - \\ln(p^2 - 1) \\\\ y = \\frac{p^2}{2} - 2p - \\ln\\left|\\frac{p-1}{p+1}\\right| + C \\end{cases} \\; (|p| > 1)',
  },
];

export const clairautExamples: WorkedExample[] = [
  {
    id: 'clairaut-ex-1',
    source: 'diff eq 26 27 5-6.pdf, стр. 12 (Problem 1)',
    problem: 'Найдите общее и особое решения уравнения Клеро:',
    problemMath: 'y = (x - a)p - p^2',
    steps: [
      {
        title: 'Дифференцирование по $x$',
        math: 'p = p + (x - a - 2p)\\frac{dp}{dx} \\implies (x - a - 2p)\\frac{dp}{dx} = 0',
        explanation: 'Раскрываем скобки и приводим к произведению двух множителей.',
      },
      {
        title: 'Общее решение ($dp/dx = 0$)',
        math: 'p = c \\implies y = (x - a)c - c^2',
        explanation: 'Подставляем произвольную постоянную $c$ вместо $p$ в исходное уравнение.',
      },
      {
        title: 'Особое решение ($x - a - 2p = 0$)',
        math: 'p = \\frac{x - a}{2} \\implies y = (x - a)\\frac{x-a}{2} - \\left(\\frac{x-a}{2}\\right)^2 = \\frac{(x - a)^2}{4}',
        explanation: 'Выражаем $p$ из второго множителя и подставляем в исходное уравнение. Это парабола-огибающая семейства прямых.',
      },
    ],
    answerMath: 'y = (x - a)c - c^2 \\text{ (общее)}, \\qquad y = \\frac{(x - a)^2}{4} \\text{ (особое)}',
  },
  {
    id: 'clairaut-ex-2',
    source: 'diff eq 26 27 5-6.pdf, стр. 12 (Problem 2)',
    problem: 'Найдите общее и особое решения уравнения Клеро:',
    problemMath: 'y = px + \\frac{ap}{(1 + p^2)^{1/2}}',
    steps: [
      {
        title: 'Общее решение',
        math: 'p = c \\implies y = cx + \\frac{ac}{\\sqrt{1 + c^2}}',
        explanation: 'Уравнение имеет вид Клеро $y = px + f(p)$ с $f(p) = \\frac{ap}{\\sqrt{1+p^2}}$, поэтому сразу заменяем $p$ на $c$.',
      },
      {
        title: 'Условие особого решения $x + f\'(p) = 0$',
        math: "f'(p) = \\frac{a}{(1 + p^2)^{3/2}} \\implies x = -\\frac{a}{(1 + p^2)^{3/2}}",
        explanation: 'Подставляем $x$ обратно в исходное уравнение для $y$:',
      },
      {
        title: 'Вычисление $y$ и исключение $p$ (астроида)',
        math: 'y = \\frac{-ap}{(1+p^2)^{3/2}} + \\frac{ap(1+p^2)}{(1+p^2)^{3/2}} = \\frac{ap^3}{(1 + p^2)^{3/2}}',
        explanation: 'Возводим $x$ и $y$ в степень $2/3$ и складываем: $x^{2/3} + y^{2/3} = a^{2/3}\\frac{1 + p^2}{1 + p^2} = a^{2/3}$!',
      },
    ],
    answerMath:
      'y = cx + \\frac{ac}{\\sqrt{1 + c^2}} \\text{ (общее)}, \\qquad x^{2/3} + y^{2/3} = a^{2/3} \\text{ (особое)}',
  },
];

export const lagrangeExamples: WorkedExample[] = [
  {
    id: 'lagrange-ex-1',
    source: 'Иллюстративный пример к формуле из diff eq 26 27 5-6.pdf, стр. 12',
    problem: 'Решите уравнение Лагранжа:',
    problemMath: 'y = 2xp + p^2',
    steps: [
      {
        title: 'Дифференцирование по $x$',
        math: 'p = 2p + (2x + 2p)\\frac{dp}{dx} \\implies -p = (2x + 2p)\\frac{dp}{dx}',
        explanation: 'Здесь $f(p) = 2p$, $g(p) = p^2$. Особый корень $p - 2p = 0 \\implies p = 0$ даёт прямую $y = 0$.',
      },
      {
        title: 'Переход к линейному ДУ для $x(p)$',
        math: '\\frac{dx}{dp} + \\frac{2}{p}x = -2',
        explanation: 'Делим на $-p\\frac{dp}{dx}$ (при $p \\neq 0$) и переносим слагаемое с $x$ влево.',
      },
      {
        title: 'Интегрирующий множитель $\\lambda(p)$',
        math: "\\lambda(p) = e^{\\int \\frac{2}{p}\\,dp} = p^2 \\implies (p^2 x)' = -2p^2 \\implies p^2 x = -\\frac{2}{3}p^3 + C",
        explanation: 'Умножаем на $p^2$ и интегрируем по $p$.',
      },
      {
        title: 'Выражение $x(p)$ и $y(p)$',
        math: 'x = -\\frac{2}{3}p + \\frac{C}{p^2}, \\qquad y = 2p\\left(-\\frac{2}{3}p + \\frac{C}{p^2}\\right) + p^2 = -\\frac{1}{3}p^2 + \\frac{2C}{p}',
        explanation: 'Подставляем найденный $x(p)$ в исходное уравнение $y = 2xp + p^2$.',
      },
    ],
    answerMath:
      '\\begin{cases} x = -\\frac{2}{3}p + \\frac{C}{p^2} \\\\ y = -\\frac{1}{3}p^2 + \\frac{2C}{p} \\end{cases} \\quad \\text{и } y = 0',
  },
];
