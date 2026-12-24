import type { WorkedExample } from '../../../../types/course';

export const separableExamples: WorkedExample[] = [
  {
    id: 'separable-ex-1',
    source: 'diff eq 26 27 2.pdf, стр. 1',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: "y' = x(1 + y^2)",
    steps: [
      {
        title: "Замена $y'$ и разделение переменных",
        math: '\\frac{dy}{dx} = x(1 + y^2) \\implies \\frac{dy}{1 + y^2} = x\\,dx',
        explanation:
          'Множитель $1 + y^2$ строго больше нуля при любом действительном $y$, поэтому делить на него безопасно — потерянных корней нет.',
      },
      {
        title: 'Интегрирование обеих частей',
        math: '\\int \\frac{dy}{1 + y^2} = \\int x\\,dx \\implies \\arctan y = \\frac{x^2}{2} + C',
        explanation:
          'Слева стоит табличный интеграл арктангенса, справа — степенная функция.',
      },
      {
        title: 'Выражение $y$',
        math: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
        explanation:
          'Применяем тангенс к обеим частям равенства (на области, где $-\\frac{\\pi}{2} < \\frac{x^2}{2}+C < \\frac{\\pi}{2}$).',
      },
    ],
    answerMath: 'y = \\tan\\!\\left(\\frac{x^2}{2} + C\\right)',
  },
  {
    id: 'separable-ex-2',
    source: 'diff eq 26 27 2.pdf, стр. 2 (Problem)',
    problem: 'Найдите все решения уравнения:',
    problemMath: "y' = 2xy^2",
    steps: [
      {
        title: 'Проверка особого решения',
        math: 'y^2 = 0 \\implies y = 0',
        explanation:
          'Прежде чем делить на $y^2$, проверяем $y \\equiv 0$: подстановка даёт $0 = 2x\\cdot 0 = 0$, значит $y = 0$ — решение.',
      },
      {
        title: 'Разделение переменных ($y \\neq 0$) и интегрирование',
        math: '\\frac{dy}{y^2} = 2x\\,dx \\implies -\\frac{1}{y} = x^2 + C \\implies y = -\\frac{1}{x^2 + C}',
        explanation: 'Интегрируем обе части и выражаем $y$.',
      },
    ],
    answerMath: 'y = -\\frac{1}{x^2 + C}, \\qquad y = 0',
    note: 'Решение $y = 0$ нельзя получить из основной формулы ни при каком конечном $C$ — это потерянное (особое) решение.',
  },
  {
    id: 'separable-ex-3',
    source: 'diff eq 26 27 2.pdf, стр. 2 (Example)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(x - 4)y^4\\,dx - x^3(y^2 - 3)\\,dy = 0',
    steps: [
      {
        title: 'Разделение переменных',
        math: '\\frac{x - 4}{x^3}\\,dx = \\frac{y^2 - 3}{y^4}\\,dy \\qquad (x \\neq 0,\\; y \\neq 0)',
        explanation: 'Делим на $x^3 y^4$. Отдельно отмечаем постоянное решение $y = 0$ (и $x = 0$).',
      },
      {
        title: 'Почленное деление и интегрирование',
        math: '\\int \\left(x^{-2} - 4x^{-3}\\right)dx = \\int \\left(y^{-2} - 3y^{-4}\\right)dy',
        explanation: 'Раскрываем дроби на простые степени.',
      },
      {
        title: 'Вычисление интегралов',
        math: '-\\frac{1}{x} + \\frac{2}{x^2} = -\\frac{1}{y} + \\frac{1}{y^3} + C',
        explanation: 'Собираем все слагаемые с $x$ и $y$ с одной стороны.',
      },
    ],
    answerMath: '-\\frac{1}{x} + \\frac{2}{x^2} + \\frac{1}{y} - \\frac{1}{y^3} = C \\quad (\\text{и } y = 0)',
  },
  {
    id: 'separable-ex-4',
    source: 'diff eq 26 27 2.pdf, стр. 3 (Example 1)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(1 + y^2)\\,dx + (1 + x^2)\\,dy = 0',
    steps: [
      {
        title: 'Разделение переменных',
        math: '\\frac{dx}{1 + x^2} + \\frac{dy}{1 + y^2} = 0',
        explanation: 'Делим обе части на $(1 + x^2)(1 + y^2) > 0$ — потерянных решений нет.',
      },
      {
        title: 'Интегрирование',
        math: '\\arctan x + \\arctan y = C',
        explanation: 'При желании можно взять $\\tan$ от обеих частей: $\\frac{x + y}{1 - xy} = \\tilde{C}$.',
      },
    ],
    answerMath: '\\arctan x + \\arctan y = C \\quad \\left(\\text{или } \\frac{x + y}{1 - xy} = c\\right)',
  },
  {
    id: 'separable-ex-5',
    source: 'diff eq 26 27 2.pdf, стр. 3 (Example 2)',
    problem: 'Решите дифференциальное уравнение ($x \\neq 3$):',
    problemMath: "y' = -\\frac{y}{x - 3} \\quad (x \\neq 3)",
    steps: [
      {
        title: 'Разделение переменных',
        math: '\\frac{dy}{y} = -\\frac{dx}{x - 3} \\quad (y \\neq 0)',
        explanation: 'Проверяем $y = 0$: является решением (войдёт в ответ при $C = 0$).',
      },
      {
        title: 'Интегрирование и потенцирование',
        math: '\\ln|y| = -\\ln|x - 3| + C_1 \\implies \\ln|y(x - 3)| = C_1 \\implies y = \\frac{C}{x - 3}',
        explanation: 'Объединяем логарифмы и переобозначаем $C = \\pm e^{C_1}$, допуская $C = 0$.',
      },
    ],
    answerMath: 'y = \\frac{C}{x - 3}',
  },
  {
    id: 'separable-ex-6',
    source: 'diff eq 26 27 2.pdf, стр. 4 (Example 1)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '\\frac{dy}{dx} = (x - 2)^2(y - 3)',
    steps: [
      {
        title: 'Разделение переменных',
        math: '\\frac{dy}{y - 3} = (x - 2)^2\\,dx \\quad (y \\neq 3)',
        explanation: 'Особый случай $y = 3$ удовлетворяет ДУ и позже войдёт при $C = 0$.',
      },
      {
        title: 'Интегрирование и выражение $y$',
        math: '\\ln|y - 3| = \\frac{(x - 2)^3}{3} + C_1 \\implies y = 3 + C e^{(x - 2)^3 / 3}',
        explanation: 'Потенцируем и обозначаем $C = \\pm e^{C_1}$ (включая $C = 0$ для $y = 3$).',
      },
    ],
    answerMath: 'y = 3 + C e^{(x - 2)^3 / 3}',
  },
  {
    id: 'separable-ex-7',
    source: 'diff eq 26 27 2.pdf, стр. 4 (Example 2 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: '\\cos x\\, e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0, \\qquad y(0) = 0',
    steps: [
      {
        title: 'Разделение переменных через свойство экспоненты',
        math: '\\cos x\\, e^{\\sin x}\\,dx = \\sin y\\, e^{\\cos y}\\,dy',
        explanation: 'Используем $e^{\\sin x - \\cos y} = e^{\\sin x} e^{-\\cos y}$ и умножаем на $e^{\\cos y}$.',
      },
      {
        title: 'Интегрирование заменами $u = \\sin x$ и $v = \\cos y$',
        math: '\\int e^{\\sin x}\\cos x\\,dx = \\int e^{\\cos y}\\sin y\\,dy \\implies e^{\\sin x} = -e^{\\cos y} + C',
        explanation: 'Так как $d(\\sin x) = \\cos x\\,dx$ и $d(\\cos y) = -\\sin y\\,dy$, получаем $e^{\\sin x} + e^{\\cos y} = C$.',
      },
      {
        title: 'Нахождение константы $C$ из $y(0) = 0$',
        math: 'e^{\\sin 0} + e^{\\cos 0} = C \\implies e^0 + e^1 = C \\implies C = 1 + e',
        explanation: 'Подставляем $x = 0, y = 0$ и записываем частное решение.',
      },
    ],
    answerMath: 'e^{\\sin x} + e^{\\cos y} = 1 + e',
    note: 'Проверка дифференцированием: $e^{\\sin x}\\cos x\\,dx - e^{\\cos y}\\sin y\\,dy = 0 \\iff \\cos x\\,e^{\\sin x - \\cos y}\\,dx - \\sin y\\,dy = 0$.',
  },
  {
    id: 'separable-ex-8',
    source: 'diff eq 26 27 2.pdf, стр. 5 (Example 1 и Exercise 2)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(1 + x)\\,dy - y\\,dx = 0',
    steps: [
      {
        title: 'Разделение переменных',
        math: '\\frac{dy}{y} = \\frac{dx}{1 + x} \\quad (x \\neq -1,\\; y \\neq 0)',
        explanation: 'Переносим $y\\,dx$ вправо и делим на $y(1+x)$. Решение $y = 0$ войдёт при $C = 0$.',
      },
      {
        title: 'Интегрирование и потенцирование',
        math: '\\ln|y| = \\ln|1 + x| + C_1 \\implies y = C(1 + x)',
        explanation: 'Обозначаем $C = \\pm e^{C_1}$ (включая $C = 0$).',
      },
    ],
    answerMath: 'y = C(1 + x)',
  },
  {
    id: 'separable-ex-9',
    source: 'diff eq 26 27 2.pdf, стр. 5 (Example 2 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: '\\frac{dy}{dx} = -\\frac{x}{y}, \\qquad y(4) = -3',
    steps: [
      {
        title: 'Разделение переменных и интегрирование',
        math: 'y\\,dy = -x\\,dx \\implies \\frac{y^2}{2} = -\\frac{x^2}{2} + C_1 \\implies x^2 + y^2 = C',
        explanation: 'Получили семейство окружностей с центром в начале координат.',
      },
      {
        title: 'Подстановка $y(4) = -3$ и выбор знака ветви',
        math: '4^2 + (-3)^2 = C \\implies C = 25 \\implies y = -\\sqrt{25 - x^2}',
        explanation: 'Так как $y(4) = -3 < 0$, выбираем нижнюю полуокружность (знак минус перед корнем) на интервале $(-5, 5)$.',
      },
    ],
    answerMath: 'y = -\\sqrt{25 - x^2} \\quad (-5 < x < 5)',
  },
  {
    id: 'separable-ex-10',
    source: 'diff eq 26 27 2.pdf, стр. 5 (Exercise 1)',
    problem: 'Решите упражнение:',
    problemMath: "y' = \\frac{1}{2}x(1 - y^2)",
    steps: [
      {
        title: 'Проверка постоянных решений и разделение переменных',
        math: '\\frac{dy}{1 - y^2} = \\frac{x}{2}\\,dx \\qquad (y \\neq \\pm 1)',
        explanation: 'При $y = 1$ и $y = -1$ обе части обращаются в $0$ — это постоянные решения.',
      },
      {
        title: 'Разложение дроби и интегрирование',
        math: '\\frac{1}{2}\\int \\left(\\frac{1}{1+y} + \\frac{1}{1-y}\\right)dy = \\frac{x^2}{4} + C_1 \\implies \\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C',
        explanation: 'Умножаем обе части на $2$ и объединяем логарифмы ($C = 2C_1$).',
      },
      {
        title: 'Явный вид (через экспоненту)',
        math: '\\frac{1+y}{1-y} = K e^{x^2/2} \\implies y = \\frac{K e^{x^2/2} - 1}{K e^{x^2/2} + 1}',
        explanation: 'При $K = 0$ получаем $y = -1$; дополнительно указываем $y = 1$.',
      },
    ],
    answerMath: '\\ln\\left|\\frac{1+y}{1-y}\\right| = \\frac{x^2}{2} + C, \\quad y = \\pm 1',
  },
];

export const exactExamples: WorkedExample[] = [
  {
    id: 'exact-ex-1',
    source: 'diff eq 26 27 2.pdf, стр. 9',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(3x^2 + 4xy)\\,dx + (2x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Проверка условия точности',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 + 4xy) = 4x, \\quad N_x = \\frac{\\partial}{\\partial x}(2x^2 + 2y) = 4x',
        explanation: 'Имеем $M_y = N_x = 4x$, значит уравнение в полных дифференциалах.',
      },
      {
        title: 'Интегрирование $M$ по $x$',
        math: 'F(x,y) = \\int (3x^2 + 4xy)\\,dx + g(y) = x^3 + 2x^2y + g(y)',
        explanation:
          'Считаем $y$ постоянной величиной и добавляем произвольную функцию $g(y)$ вместо константы.',
      },
      {
        title: 'Поиск $g(y)$ через $F_y = N$',
        math: "F_y = 2x^2 + g'(y) = 2x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation:
          'Слагаемые $2x^2$ сокращаются, остаётся $g\'(y) = 2y$, откуда $g(y) = y^2$ (константу поглотит правая часть $C$).',
      },
    ],
    answerMath: 'x^3 + 2x^2y + y^2 = C',
  },
  {
    id: 'exact-ex-2',
    source: 'diff eq 26 27 2.pdf, стр. 7',
    problem: 'Покажите, что уравнение **не является** точным ни на каком открытом прямоугольнике:',
    problemMath: '3x^2 y\\,dx + 4x^3\\,dy = 0',
    steps: [
      {
        title: 'Вычисление частных производных $M_y$ и $N_x$',
        math: 'M_y = \\frac{\\partial}{\\partial y}(3x^2 y) = 3x^2, \\qquad N_x = \\frac{\\partial}{\\partial x}(4x^3) = 12x^2',
        explanation: 'Выписываем $M = 3x^2 y$ и $N = 4x^3$ и дифференцируем перекрёстно.',
      },
      {
        title: 'Сравнение',
        math: 'M_y = 3x^2 \\neq 12x^2 = N_x \\quad (\\text{при } x \\neq 0)',
        explanation:
          'На любом открытом прямоугольнике есть точки с $x \\neq 0$, где условие точности $M_y = N_x$ нарушается.',
      },
    ],
    answerMath: 'M_y = 3x^2 \\neq 12x^2 = N_x \\implies \\text{уравнение не является точным}',
    note: 'Заметьте, что это уравнение легко решается разделением переменных: $\\frac{3}{x}dx + \\frac{4}{y}dy = 0 \\implies x^3 y^4 = C$.',
  },
  {
    id: 'exact-ex-3',
    source: 'diff eq 26 27 2.pdf, стр. 10',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(3x^2 y + 2xy)\\,dx + (x^3 + x^2 + 2y)\\,dy = 0',
    steps: [
      {
        title: 'Проверка точности',
        math: 'M_y = 3x^2 + 2x, \\qquad N_x = 3x^2 + 2x',
        explanation: 'Условие $M_y = N_x$ выполнено всюду на $\\mathbb{R}^2$.',
      },
      {
        title: 'Интегрирование $M$ по $x$',
        math: 'F(x,y) = \\int (3x^2 y + 2xy)\\,dx + g(y) = x^3 y + x^2 y + g(y)',
        explanation: 'Интегрируем по $x$ при фиксированном $y$.',
      },
      {
        title: 'Поиск $g(y)$',
        math: "F_y = x^3 + x^2 + g'(y) = x^3 + x^2 + 2y \\implies g'(y) = 2y \\implies g(y) = y^2",
        explanation: 'Все слагаемые с $x$ взаимно уничтожаются.',
      },
    ],
    answerMath: 'x^3 y + x^2 y + y^2 = C',
  },
  {
    id: 'exact-ex-4',
    source: 'diff eq 26 27 2.pdf, стр. 11 (Example 1)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(2xy + 3y^3)\\,dx + (x^2 + 9xy^2)\\,dy = 0',
    steps: [
      {
        title: 'Проверка точности',
        math: 'M_y = 2x + 9y^2, \\qquad N_x = 2x + 9y^2',
        explanation: 'Частные производные совпадают — уравнение точное.',
      },
      {
        title: 'Восстановление потенциала $F(x,y)$',
        math: 'F(x,y) = \\int (2xy + 3y^3)\\,dx + g(y) = x^2 y + 3xy^3 + g(y)',
        explanation: 'Дифференцируем по $y$: $F_y = x^2 + 9xy^2 + g\'(y) = N(x,y) \\implies g\'(y) = 0$.',
      },
    ],
    answerMath: 'x^2 y + 3xy^3 = C',
  },
  {
    id: 'exact-ex-5',
    source: 'diff eq 26 27 2.pdf, стр. 11 (Example 2) и стр. 13',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Проверка точности (внимательно к порядку $dx$ и $dy$!)',
        math: 'M = 2xy - \\tan x,\\; N = 1 + x^2 \\implies M_y = 2x = N_x',
        explanation: 'Не путаем $M$ (при $dx$) и $N$ (при $dy$). Уравнение в полных дифференциалах.',
      },
      {
        title: 'Интегрирование $N$ по $y$',
        math: 'F(x,y) = \\int (1 + x^2)\\,dy + h(x) = y(1 + x^2) + h(x)',
        explanation: 'Здесь проще сначала проинтегрировать $N$ по $y$.',
      },
      {
        title: 'Поиск $h(x)$ из $F_x = M$',
        math: "F_x = 2xy + h'(x) = 2xy - \\tan x \\implies h'(x) = -\\tan x \\implies h(x) = \\ln|\\cos x|",
        explanation: 'Напоминание: $\\int (-\\tan x)\\,dx = \\int \\frac{-\\sin x}{\\cos x}\\,dx = \\ln|\\cos x|$.',
      },
    ],
    answerMath: 'y(1 + x^2) + \\ln|\\cos x| = C',
  },
  {
    id: 'exact-ex-6',
    source: 'diff eq 26 27 2.pdf, стр. 12',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(e^x \\sin y - 2y\\sin x)\\,dx + (e^x \\cos y + 2\\cos x)\\,dy = 0',
    steps: [
      {
        title: 'Проверка точности',
        math: 'M_y = e^x \\cos y - 2\\sin x, \\qquad N_x = e^x \\cos y - 2\\sin x',
        explanation: 'Имеем $M_y = N_x$, значит уравнение точное.',
      },
      {
        title: 'Интегрирование $M$ по $x$',
        math: 'F(x,y) = \\int (e^x \\sin y - 2y\\sin x)\\,dx + g(y) = e^x \\sin y + 2y\\cos x + g(y)',
        explanation: 'Интеграл от $-\\sin x$ равен $+\\cos x$.',
      },
      {
        title: 'Поиск $g(y)$',
        math: "F_y = e^x \\cos y + 2\\cos x + g'(y) = N(x,y) \\implies g'(y) = 0",
        explanation: 'Дополнительных слагаемых от $y$ нет.',
      },
    ],
    answerMath: 'e^x \\sin y + 2y\\cos x = C',
  },
];

export const integratingFactorExamples: WorkedExample[] = [
  {
    id: 'integrating-factor-ex-1',
    source: 'diff eq 26 27 2.pdf, стр. 15–16',
    problem: 'Найдите интегрирующий множитель и решите уравнение:',
    problemMath: '(x^2 + y^2 + x)\\,dx + xy\\,dy = 0',
    steps: [
      {
        title: 'Проверка точности',
        math: 'M_y = 2y, \\quad N_x = y \\implies M_y \\neq N_x',
        explanation: 'Уравнение не является точным, ищем интегрирующий множитель.',
      },
      {
        title: 'Поиск $\\lambda(x)$',
        math: '\\frac{M_y - N_x}{N} = \\frac{2y - y}{xy} = \\frac{1}{x} \\implies \\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = e^{\\ln|x|} = x',
        explanation: 'Отношение зависит только от $x$, берём множитель $\\lambda(x) = x$.',
      },
      {
        title: 'Умножение и проверка',
        math: '(x^3 + xy^2 + x^2)\\,dx + x^2y\\,dy = 0',
        explanation:
          'Проверяем: $(\\lambda M)_y = 2xy$ и $(\\lambda N)_x = 2xy$ — теперь уравнение точное!',
      },
      {
        title: 'Восстановление потенциала $F(x,y)$',
        math: 'F(x,y) = \\int (x^3 + xy^2 + x^2)\\,dx + g(y) = \\frac{x^4}{4} + \\frac{x^2y^2}{2} + \\frac{x^3}{3} + g(y)',
        explanation:
          'Дифференцируем по $y$: $F_y = x^2y + g\'(y) = x^2y \\implies g\'(y) = 0 \\implies g(y) = \\text{const}$.',
      },
    ],
    answerMath: '\\frac{x^4}{4} + \\frac{x^3}{3} + \\frac{x^2y^2}{2} = C',
  },
  {
    id: 'integrating-factor-ex-2',
    source: 'diff eq 26 27 2.pdf, стр. 14',
    problem: 'Покажите, что $\\lambda = xy^2$ является интегрирующим множителем для уравнения ($y \\neq 0$), и решите его:',
    problemMath: '(2y - 6x)\\,dx + (3x - 4x^2 y^{-1})\\,dy = 0',
    steps: [
      {
        title: 'Умножение на $\\lambda = xy^2$',
        math: '(2xy^3 - 6x^2 y^2)\\,dx + (3x^2 y^2 - 4x^3 y)\\,dy = 0',
        explanation: 'Заметим, что исходное уравнение неточное: $M_y = 2 \\neq 3 - 8xy^{-1} = N_x$.',
      },
      {
        title: 'Проверка точности нового уравнения',
        math: '(\\lambda M)_y = 6xy^2 - 12x^2 y, \\qquad (\\lambda N)_x = 6xy^2 - 12x^2 y',
        explanation: 'Производные совпали — $\\lambda = xy^2$ действительно интегрирующий множитель.',
      },
      {
        title: 'Нахождение потенциала $F(x,y)$',
        math: 'F(x,y) = \\int (2xy^3 - 6x^2 y^2)\\,dx + g(y) = x^2 y^3 - 2x^3 y^2 + g(y)',
        explanation: 'Проверка по $y$: $F_y = 3x^2 y^2 - 4x^3 y + g\'(y) = \\lambda N \\implies g\'(y) = 0$.',
      },
    ],
    answerMath: 'x^2 y^3 - 2x^3 y^2 = C',
  },
  {
    id: 'integrating-factor-ex-3',
    source: 'diff eq 26 27 2.pdf, стр. 15 (Örnek 2)',
    problem: 'Найдите интегрирующий множитель и решите уравнение:',
    problemMath: '(2x - 3)y\\,dx + (y^2 - x^2 + 3x)\\,dy = 0',
    steps: [
      {
        title: 'Поиск $\\lambda(y)$',
        math: 'M_y = 2x - 3, \\quad N_x = -2x + 3 \\implies \\frac{M_y - N_x}{-M} = \\frac{2(2x - 3)}{-(2x - 3)y} = -\\frac{2}{y}',
        explanation: 'Отношение зависит только от $y$, значит $\\lambda(y) = e^{\\int -\\frac{2}{y}\\,dy} = y^{-2}$.',
      },
      {
        title: 'Умножение на $y^{-2}$ и проверка',
        math: '\\frac{2x - 3}{y}\\,dx + \\left(1 + \\frac{-x^2 + 3x}{y^2}\\right)dy = 0',
        explanation: 'Проверяем точность: $(\\lambda M)_y = -\\frac{2x-3}{y^2} = (\\lambda N)_x$.',
      },
      {
        title: 'Восстановление потенциала',
        math: 'F(x,y) = \\int \\frac{2x - 3}{y}\\,dx + g(y) = \\frac{x^2 - 3x}{y} + g(y)',
        explanation: 'Из $F_y = -\\frac{x^2-3x}{y^2} + g\'(y) = 1 + \\frac{-x^2+3x}{y^2}$ находим $g\'(y) = 1 \\implies g(y) = y$.',
      },
    ],
    answerMath: '\\frac{x^2 - 3x}{y} + y = C',
  },
  {
    id: 'integrating-factor-ex-4',
    source: 'diff eq 26 27 2.pdf, стр. 17 и стр. 20 (Exercise 2)',
    problem: 'Найдите интегрирующий множитель и решите уравнение:',
    problemMath: '(2xy^3 - 2x^3 y^3 - 4xy^2 + 2x)\\,dx + (3x^2 y^2 + 4y)\\,dy = 0',
    steps: [
      {
        title: 'Проверка точности и вычисление $\\lambda(x)$',
        math: 'M_y = 6xy^2 - 6x^3 y^2 - 8xy, \\qquad N_x = 6xy^2',
        explanation: 'Находим разность: $M_y - N_x = -6x^3 y^2 - 8xy = -2x(3x^2 y^2 + 4y) = -2xN$.',
      },
      {
        title: 'Интегрирующий множитель',
        math: '\\frac{M_y - N_x}{N} = -2x \\implies \\lambda(x) = e^{\\int -2x\\,dx} = e^{-x^2}',
        explanation: 'Множитель зависит только от $x$.',
      },
      {
        title: 'Интегрирование $(\\lambda N)$ по $y$',
        math: 'F(x,y) = \\int e^{-x^2}(3x^2 y^2 + 4y)\\,dy + h(x) = e^{-x^2}(x^2 y^3 + 2y^2) + h(x)',
        explanation: 'Здесь гораздо проще интегрировать по $y$!',
      },
      {
        title: 'Поиск $h(x)$ из $F_x = \\lambda M$',
        math: "F_x = e^{-x^2}(2xy^3 - 2x^3 y^3 - 4xy^2) + h'(x) = \\lambda M \\implies h'(x) = 2x e^{-x^2} \\implies h(x) = -e^{-x^2}",
        explanation: 'Подставляем $h(x) = -e^{-x^2}$ в $F(x,y) = C$.',
      },
    ],
    answerMath: 'e^{-x^2}(x^2 y^3 + 2y^2 - 1) = C',
  },
  {
    id: 'integrating-factor-ex-5',
    source: 'diff eq 26 27 2.pdf, стр. 18',
    problem: 'Найдите интегрирующий множитель и решите уравнение:',
    problemMath: '2xy^3\\,dx + (3x^2 y^2 + x^2 y^3 + 1)\\,dy = 0',
    steps: [
      {
        title: 'Вычисление $\\lambda(y)$',
        math: 'M_y = 6xy^2, \\quad N_x = 6xy^2 + 2xy^3 \\implies \\frac{M_y - N_x}{-M} = \\frac{-2xy^3}{-2xy^3} = 1',
        explanation: 'Отношение равно константе $1$ (зависит только от $y$), значит $\\lambda(y) = e^{\\int 1\\,dy} = e^y$.',
      },
      {
        title: 'Интегрирование $(\\lambda M)$ по $x$',
        math: 'F(x,y) = \\int 2xy^3 e^y\\,dx + g(y) = x^2 y^3 e^y + g(y)',
        explanation: 'Уравнение $e^y(2xy^3)dx + e^y(3x^2y^2 + x^2y^3 + 1)dy = 0$ точное.',
      },
      {
        title: 'Поиск $g(y)$ из $F_y = \\lambda N$',
        math: "F_y = e^y(3x^2 y^2 + x^2 y^3) + g'(y) = e^y(3x^2 y^2 + x^2 y^3 + 1) \\implies g'(y) = e^y \\implies g(y) = e^y",
        explanation: 'Получаем $g(y) = e^y$ и собираем $F(x,y) = C$.',
      },
    ],
    answerMath: 'e^y(x^2 y^3 + 1) = C',
  },
  {
    id: 'integrating-factor-ex-6',
    source: 'diff eq 26 27 2.pdf, стр. 19 (Örnek) и стр. 20 (Exercise 1)',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '(2xy^2 - 3y^3)\\,dx + (7 - 3xy^2)\\,dy = 0',
    steps: [
      {
        title: 'Вычисление $\\lambda(y)$',
        math: 'M_y = 4xy - 9y^2, \\quad N_x = -3y^2 \\implies M_y - N_x = 4xy - 6y^2 = 2y(2x - 3y)',
        explanation: 'Делим на $-M = -y^2(2x - 3y)$: $\\frac{M_y - N_x}{-M} = -\\frac{2}{y} \\implies \\lambda(y) = y^{-2}$.',
      },
      {
        title: 'Умножение на $y^{-2}$',
        math: '(2x - 3y)\\,dx + \\left(\\frac{7}{y^2} - 3x\\right)dy = 0',
        explanation: 'Проверка: $(\\lambda M)_y = -3 = (\\lambda N)_x$ — теперь точное!',
      },
      {
        title: 'Восстановление потенциала',
        math: 'F(x,y) = \\int (2x - 3y)\\,dx + g(y) = x^2 - 3xy + g(y)',
        explanation: 'Из $F_y = -3x + g\'(y) = \\frac{7}{y^2} - 3x$ находим $g\'(y) = \\frac{7}{y^2} \\implies g(y) = -\\frac{7}{y}$.',
      },
    ],
    answerMath: 'x^2 - 3xy - \\frac{7}{y} = C',
  },
];
