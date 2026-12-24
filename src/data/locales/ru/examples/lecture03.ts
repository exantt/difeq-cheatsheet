import type { WorkedExample } from '../../../../types/course';

export const linearFirstOrderExamples: WorkedExample[] = [
  {
    id: 'linear-first-order-ex-1',
    source: 'diff eq 26 27 3.pdf, стр. 2 (Example 2)',
    problem: 'Найдите общее решение уравнения ($x \\neq 0$):',
    problemMath: "x\\frac{dy}{dx} + 2y = x^2",
    steps: [
      {
        title: 'Приведение к стандартному виду',
        math: "y' + \\frac{2}{x}y = x \\implies p(x) = \\frac{2}{x}, \\quad q(x) = x",
        explanation: 'Делим обе части уравнения на $x$.',
      },
      {
        title: 'Интегрирующий множитель',
        math: '\\lambda(x) = e^{\\int \\frac{2}{x}\\,dx} = e^{2\\ln|x|} = x^2',
        explanation: 'Вычисляем $\\lambda(x)$, используя свойство логарифма.',
      },
      {
        title: 'Сворачивание и интегрирование',
        math: "(x^2 y)' = x^2 \\cdot x = x^3 \\implies x^2 y = \\int x^3\\,dx + C = \\frac{x^4}{4} + C",
        explanation: 'Умножаем исходное стандартное уравнение на $x^2$ и интегрируем обе части.',
      },
      {
        title: 'Выражение $y$',
        math: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
        explanation: 'Делим обе части на $x^2$ (не забываем разделить и константу $C$!).',
      },
    ],
    answerMath: 'y = \\frac{x^2}{4} + \\frac{C}{x^2}',
  },
  {
    id: 'linear-first-order-ex-2',
    source: 'diff eq 26 27 3.pdf, стр. 2 (Example 1)',
    problem: 'Решите линейное дифференциальное уравнение:',
    problemMath: "y' + xy = x",
    steps: [
      {
        title: 'Интегрирующий множитель',
        math: '\\lambda(x) = e^{\\int x\\,dx} = e^{x^2 / 2}',
        explanation: 'Уравнение уже в стандартном виде с $p(x) = x$, $q(x) = x$.',
      },
      {
        title: 'Интегрирование',
        math: "\\left(e^{x^2/2} y\\right)' = x e^{x^2/2} \\implies e^{x^2/2} y = \\int x e^{x^2/2}\\,dx + C = e^{x^2/2} + C",
        explanation: 'Делаем замену $u = x^2/2 \\Rightarrow du = x\\,dx$.',
      },
      {
        title: 'Выражение $y$',
        math: 'y = 1 + C e^{-x^2/2}',
        explanation: 'Делим обе части на $e^{x^2/2}$.',
      },
    ],
    answerMath: 'y = 1 + C e^{-x^2/2}',
  },
  {
    id: 'linear-first-order-ex-3',
    source: 'diff eq 26 27 3.pdf, стр. 3 (Example 1 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: "xy' + 3y = 2x^5, \\qquad y(2) = 1",
    steps: [
      {
        title: 'Стандартный вид и множитель $\\lambda(x)$',
        math: "y' + \\frac{3}{x}y = 2x^4 \\implies \\lambda(x) = e^{\\int \\frac{3}{x}\\,dx} = x^3",
        explanation: 'Делим уравнение на $x$ ($x > 0$ в окрестности $x = 2$).',
      },
      {
        title: 'Интегрирование',
        math: "(x^3 y)' = 2x^7 \\implies x^3 y = \\frac{x^8}{4} + C \\implies y = \\frac{x^5}{4} + \\frac{C}{x^3}",
        explanation: 'Умножаем на $x^3$, интегрируем и делим обратно на $x^3$.',
      },
      {
        title: 'Нахождение $C$ из $y(2) = 1$',
        math: '1 = \\frac{2^5}{4} + \\frac{C}{2^3} = 8 + \\frac{C}{8} \\implies C = -56',
        explanation: 'Подставляем $x = 2, y = 1$.',
      },
    ],
    answerMath: 'y = \\frac{x^5}{4} - \\frac{56}{x^3}',
    note: 'Проверка: $y(2) = 8 - 7 = 1$.',
  },
  {
    id: 'linear-first-order-ex-4',
    source: 'diff eq 26 27 3.pdf, стр. 3 (Example 2)',
    problem: 'Решите дифференциальное уравнение ($x \\neq 0$):',
    problemMath: "\\frac{dy}{dx} + \\left(\\frac{2x + 1}{x}\\right)y = e^{-2x}",
    steps: [
      {
        title: 'Интегрирующий множитель',
        math: '\\lambda(x) = e^{\\int \\left(2 + \\frac{1}{x}\\right)dx} = e^{2x + \\ln|x|} = x e^{2x}',
        explanation: 'Разбиваем $\\frac{2x+1}{x} = 2 + \\frac{1}{x}$ и упрощаем экспоненту.',
      },
      {
        title: 'Интегрирование',
        math: "(x e^{2x} y)' = x e^{2x} \\cdot e^{-2x} = x \\implies x e^{2x} y = \\frac{x^2}{2} + C",
        explanation: 'Экспоненты $e^{2x}$ и $e^{-2x}$ красиво сокращаются!',
      },
      {
        title: 'Выражение $y$',
        math: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
        explanation: 'Делим обе части на $x e^{2x}$.',
      },
    ],
    answerMath: 'y = \\left(\\frac{x}{2} + \\frac{C}{x}\\right)e^{-2x}',
  },
  {
    id: 'linear-first-order-ex-5',
    source: 'diff eq 26 27 3.pdf, стр. 4',
    problem: 'Решите уравнение как линейное ДУ первого порядка:',
    problemMath: '(1 + x^2)\\,dy + (2xy - \\tan x)\\,dx = 0',
    steps: [
      {
        title: 'Приведение к стандартному виду',
        math: "y' + \\frac{2x}{1 + x^2}y = \\frac{\\tan x}{1 + x^2}",
        explanation: 'Делим на $(1+x^2)dx$ и переносим $\\frac{\\tan x}{1+x^2}$ вправо.',
      },
      {
        title: 'Интегрирующий множитель и интегрирование',
        math: "\\lambda = e^{\\int \\frac{2x}{1+x^2}\\,dx} = 1 + x^2 \\implies \\bigl((1+x^2)y\\bigr)' = \\tan x",
        explanation: 'Интегрируем: $(1+x^2)y = -\\ln|\\cos x| + C$.',
      },
    ],
    answerMath: 'y = \\frac{C - \\ln|\\cos x|}{1 + x^2}',
    note: 'Это же уравнение встречалось в Лекции 2 как точное (exact DE) — ответ тот же!',
  },
  {
    id: 'linear-first-order-ex-6',
    source: 'diff eq 26 27 3.pdf, стр. 5 (Example — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: "(1 + x^2)y' + 4xy = (1 + x^2)^{-2}, \\qquad y(0) = 1",
    steps: [
      {
        title: 'Стандартный вид и множитель $\\lambda(x)$',
        math: "y' + \\frac{4x}{1+x^2}y = (1+x^2)^{-3} \\implies \\lambda = e^{2\\ln(1+x^2)} = (1 + x^2)^2",
        explanation: 'Делим на $1 + x^2$ и вычисляем $\\lambda(x)$.',
      },
      {
        title: 'Интегрирование',
        math: "\\bigl((1+x^2)^2 y\\bigr)' = (1+x^2)^{-1} \\implies (1+x^2)^2 y = \\arctan x + C",
        explanation: 'Правая часть после умножения на $(1+x^2)^2$ даёт табличный интеграл арктангенса.',
      },
      {
        title: 'Нахождение $C$ из $y(0) = 1$',
        math: '1^2 \\cdot 1 = \\arctan 0 + C \\implies C = 1 \\implies y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
        explanation: 'Подставляем $x = 0, y = 1$ и выражаем $y$.',
      },
    ],
    answerMath: 'y = \\frac{\\arctan x + 1}{(1 + x^2)^2}',
  },
  {
    id: 'linear-first-order-ex-7',
    source: 'diff eq 26 27 3.pdf, стр. 5 (Exercise 1)',
    problem: 'Решите упражнение:',
    problemMath: "y' = \\csc x - y\\cot x",
    steps: [
      {
        title: 'Стандартный вид и множитель $\\lambda(x)$',
        math: "y' + (\\cot x)y = \\frac{1}{\\sin x} \\implies \\lambda = e^{\\int \\cot x\\,dx} = e^{\\ln|\\sin x|} = \\sin x",
        explanation: 'Переносим $y\\cot x$ влево и находим $\\lambda(x) = \\sin x$.',
      },
      {
        title: 'Интегрирование',
        math: "(y\\sin x)' = \\sin x \\cdot \\frac{1}{\\sin x} = 1 \\implies y\\sin x = x + C",
        explanation: 'Синусы сокращаются, остаётся единица.',
      },
    ],
    answerMath: 'y = \\frac{x + C}{\\sin x}',
  },
  {
    id: 'linear-first-order-ex-8',
    source: 'diff eq 26 27 3.pdf, стр. 5 (Exercise 2 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: "y' - 3y = -9x, \\qquad y(2) = 13",
    steps: [
      {
        title: 'Интегрирующий множитель',
        math: "\\lambda = e^{-3x} \\implies (e^{-3x} y)' = -9x e^{-3x}",
        explanation: 'Интегрируем правую часть по частям: $\\int (-9x)e^{-3x}\\,dx = 3x e^{-3x} + e^{-3x} + C$.',
      },
      {
        title: 'Общее решение',
        math: 'y = 3x + 1 + C e^{3x}',
        explanation: 'Умножаем обе части на $e^{3x}$.',
      },
      {
        title: 'Подстановка $y(2) = 13$',
        math: '13 = 3(2) + 1 + C e^6 \\implies C e^6 = 6 \\implies C = 6 e^{-6}',
        explanation: 'Подставляем $C$ в общее решение.',
      },
    ],
    answerMath: 'y = 3x + 1 + 6 e^{3(x - 2)}',
  },
  {
    id: 'linear-first-order-ex-9',
    source: 'diff eq 26 27 3.pdf, стр. 5 (Exercise 3)',
    problem: 'Решите упражнение:',
    problemMath: "y' + \\frac{1}{x}y = \\sin x",
    steps: [
      {
        title: 'Интегрирующий множитель',
        math: "\\lambda(x) = e^{\\int \\frac{1}{x}\\,dx} = x \\implies (xy)' = x\\sin x",
        explanation: 'Уравнение уже в стандартном виде.',
      },
      {
        title: 'Интегрирование по частям',
        math: 'xy = \\int x\\sin x\\,dx + C = -x\\cos x + \\sin x + C',
        explanation: 'Берём $u = x$, $dv = \\sin x\\,dx \\Rightarrow v = -\\cos x$.',
      },
    ],
    answerMath: 'y = -\\cos x + \\frac{\\sin x}{x} + \\frac{C}{x}',
  },
];

export const homogeneousExamples: WorkedExample[] = [
  {
    id: 'homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, стр. 9',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: "y' = e^{y/x} + \\frac{y}{x}",
    steps: [
      {
        title: 'Подстановка $y = vx$',
        math: "v + x\\frac{dv}{dx} = e^v + v",
        explanation:
          "Правая часть зависит только от $y/x$, значит уравнение однородное. Подставляем $y = vx$ и $y' = v + xv'$.",
      },
      {
        title: 'Разделение переменных',
        math: "x\\frac{dv}{dx} = e^v \\implies e^{-v}\\,dv = \\frac{dx}{x}",
        explanation: 'Слагаемые $v$ слева и справа взаимно уничтожаются, переменные разделяются.',
      },
      {
        title: 'Интегрирование',
        math: '\\int e^{-v}\\,dv = \\int \\frac{dx}{x} \\implies -e^{-v} = \\ln|x| + C_1 \\implies e^{-v} + \\ln|x| = C',
        explanation: 'Интегрируем обе части и переносим слагаемые в одну сторону (где $C = -C_1$).',
      },
      {
        title: 'Обратная замена $v = y/x$',
        math: 'e^{-y/x} + \\ln|x| = C',
        explanation: 'Возвращаемся к исходным переменным $x$ и $y$.',
      },
    ],
    answerMath: 'e^{-y/x} + \\ln|x| = C',
  },
  {
    id: 'homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, стр. 6',
    problem: 'Проверьте однородность функций и определите их степень:',
    problemMath: "f_1(x,y) = x^2 - 2xy, \\qquad f_2(x,y) = \\frac{2x + y}{x - 2y}",
    steps: [
      {
        title: 'Первая функция',
        math: "f_1(\\lambda x, \\lambda y) = (\\lambda x)^2 - 2(\\lambda x)(\\lambda y) = \\lambda^2(x^2 - 2xy) = \\lambda^2 f_1(x,y)",
        explanation: 'Выносится $\\lambda^2$ — функция однородная **степени 2**.',
      },
      {
        title: 'Вторая функция',
        math: "f_2(\\lambda x, \\lambda y) = \\frac{\\lambda(2x + y)}{\\lambda(x - 2y)} = \\lambda^0 f_2(x,y) = f_2(x,y)",
        explanation: 'Множитель $\\lambda$ полностью сокращается — функция однородная **степени 0**.',
      },
    ],
    answerMath: 'f_1 \\text{ — степень } 2; \\qquad f_2 \\text{ — степень } 0',
  },
  {
    id: 'homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, стр. 7',
    problem: 'Решите однородное уравнение:',
    problemMath: 'x\\,dy = \\left(y + x e^{-y/x}\\right)dx',
    steps: [
      {
        title: 'Подстановка $y = vx$',
        math: "y' = \\frac{y}{x} + e^{-y/x} \\implies v + x\\frac{dv}{dx} = v + e^{-v}",
        explanation: 'Делим на $x\\,dx$ ($x \\neq 0$) и подставляем $y = vx$.',
      },
      {
        title: 'Разделение переменных и интегрирование',
        math: "x\\frac{dv}{dx} = e^{-v} \\implies e^v\\,dv = \\frac{dx}{x} \\implies e^v = \\ln|x| + C",
        explanation: 'Сокращаем $v$ и интегрируем.',
      },
    ],
    answerMath: 'e^{y/x} = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, стр. 8',
    problem: 'Покажите, что уравнение однородное, и решите его:',
    problemMath: 'x\\cos\\!\\left(\\frac{y}{x}\\right)\\frac{dy}{dx} = y\\cos\\!\\left(\\frac{y}{x}\\right) + x',
    steps: [
      {
        title: 'Проверка однородности',
        math: "\\frac{dy}{dx} = \\frac{y}{x} + \\frac{1}{\\cos(y/x)} = g\\!\\left(\\frac{y}{x}\\right)",
        explanation: 'Правая часть зависит только от отношения $y/x$ — уравнение однородное.',
      },
      {
        title: 'Подстановка $y = vx$ и разделение переменных',
        math: "v + x\\frac{dv}{dx} = v + \\frac{1}{\\cos v} \\implies \\cos v\\,dv = \\frac{dx}{x}",
        explanation: 'Слагаемые $v$ сокращаются, переменные легко разделяются.',
      },
      {
        title: 'Интегрирование и обратная замена',
        math: '\\sin v = \\ln|x| + C \\implies \\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
        explanation: 'Возвращаемся к $v = y/x$.',
      },
    ],
    answerMath: '\\sin\\!\\left(\\frac{y}{x}\\right) = \\ln|x| + C',
  },
  {
    id: 'homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, стр. 10',
    problem: 'Решите однородное уравнение:',
    problemMath: '\\left(-x\\cot\\!\\left(\\frac{y}{x}\\right) + 2y\\right)dx - 2x\\,dy = 0',
    steps: [
      {
        title: 'Подстановка $y = vx$',
        math: '(-\\cot v + 2v)\\,dx - 2(v\\,dx + x\\,dv) = 0 \\implies -\\cot v\\,dx - 2x\\,dv = 0',
        explanation: 'Делим на $x$ ($x \\neq 0$), подставляем $y = vx$ и $dy = v\\,dx + x\\,dv$. Слагаемые $2v\\,dx$ сокращаются.',
      },
      {
        title: 'Разделение переменных и интегрирование',
        math: '2\\tan v\\,dv = -\\frac{dx}{x} \\implies -2\\ln|\\cos v| = -\\ln|x| + C_1 \\implies \\ln\\!\\left(\\cos^2 v\\right) = \\ln|x| - C_1',
        explanation: 'Напоминание: $\\int \\tan v\\,dv = -\\ln|\\cos v|$.',
      },
      {
        title: 'Потенцирование и обратная замена',
        math: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x \\qquad (\\text{при } \\cos(y/x)=0 \\text{ также решение})',
        explanation: 'Обозначили $C = \\pm e^{-C_1}$ (включая $C = 0$).',
      },
    ],
    answerMath: '\\cos^2\\!\\left(\\frac{y}{x}\\right) = C x',
  },
  {
    id: 'homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, стр. 11',
    problem: 'Решите однородное уравнение:',
    problemMath: "x^2 y' = y^2 + xy - x^2",
    steps: [
      {
        title: 'Подстановка $y = vx$',
        math: "v + x\\frac{dv}{dx} = v^2 + v - 1 \\implies x\\frac{dv}{dx} = v^2 - 1",
        explanation: 'Делим уравнение на $x^2$ ($x \\neq 0$) и подставляем $y/x = v$. Особые прямые: $v = \\pm 1 \\Rightarrow y = \\pm x$.',
      },
      {
        title: 'Разложение на простейшие дроби и интегрирование',
        math: '\\frac{dv}{v^2 - 1} = \\frac{dx}{x} \\implies \\frac{1}{2}\\ln\\left|\\frac{v - 1}{v + 1}\\right| = \\ln|x| + C_1',
        explanation: 'Умножаем обе части на $2$ и потенцируем: $\\frac{v - 1}{v + 1} = C x^2$.',
      },
      {
        title: 'Обратная замена $v = y/x$',
        math: '\\frac{y - x}{y + x} = C x^2',
        explanation: 'Умножили числитель и знаменатель дроби на $x$.',
      },
    ],
    answerMath: '\\frac{y - x}{y + x} = C x^2, \\qquad y = \\pm x',
  },
  {
    id: 'homogeneous-ex-7',
    source: 'diff eq 26 27 3.pdf, стр. 12',
    problem: 'Решите однородное уравнение:',
    problemMath: '2x^3 y\\,dx + (x^4 + y^4)\\,dy = 0',
    steps: [
      {
        title: 'Выбор удобной замены $x = uy$',
        math: '2u^3 y^4 (u\\,dy + y\\,du) + (u^4 + 1)y^4\\,dy = 0',
        explanation: 'Обе скобки однородны степени $4$. Так как при $dx$ всего одно слагаемое, замена $x = uy$ ($dx = u\\,dy + y\\,du$) заметно проще!',
      },
      {
        title: 'Разделение переменных',
        math: '2u^3 y\\,du + (3u^4 + 1)\\,dy = 0 \\implies \\frac{2u^3}{3u^4 + 1}\\,du = -\\frac{dy}{y}',
        explanation: 'Сокращаем на $y^4$ и группируем слагаемые с $dy$: $2u^4 + u^4 + 1 = 3u^4 + 1$.',
      },
      {
        title: 'Интегрирование заменой $w = 3u^4 + 1$',
        math: '\\frac{1}{6}\\ln|3u^4 + 1| = -\\ln|y| + C_1 \\implies (3u^4 + 1)y^6 = C',
        explanation: 'Умножаем на $6$, потенцируем и подставляем $u = x/y$: $(3x^4/y^4 + 1)y^6 = 3x^4 y^2 + y^6$.',
      },
    ],
    answerMath: '3x^4 y^2 + y^6 = C',
    note: 'Проверка дифференцированием: $(12x^3 y^2)dx + (6x^4 y + 6y^5)dy = 6y[2x^3 y\\,dx + (x^4 + y^4)dy] = 0$.',
  },
];

export const reducibleHomogeneousExamples: WorkedExample[] = [
  {
    id: 'reducible-homogeneous-ex-1',
    source: 'diff eq 26 27 3.pdf, стр. 14',
    problem: 'Решите дифференциальное уравнение:',
    problemMath: '\\frac{dy}{dx} = \\frac{2x + y}{4x + 2y - 1}',
    steps: [
      {
        title: 'Определение случая',
        math: '\\Delta = 2 \\cdot 2 - 4 \\cdot 1 = 0',
        explanation:
          'Коэффициенты пропорциональны ($4x + 2y = 2(2x+y)$) — это случай параллельных прямых.',
      },
      {
        title: 'Замена $z = 2x + y$',
        math: '\\frac{dz}{dx} = 2 + \\frac{dy}{dx} \\implies \\frac{dy}{dx} = \\frac{dz}{dx} - 2',
        explanation: "Вводим новую функцию $z(x)$ и выражаем производную $y'$.",
      },
      {
        title: 'Разделение переменных',
        math: '\\frac{dz}{dx} - 2 = \\frac{z}{2z - 1} \\implies \\frac{dz}{dx} = \\frac{5z - 2}{2z - 1} \\implies \\frac{2z - 1}{5z - 2}\\,dz = dx',
        explanation: 'Приводим правую часть к общему знаменателю и отделяем $z$ от $x$.',
      },
      {
        title: 'Интегрирование',
        math: '\\frac{2z-1}{5z-2} = \\frac{2}{5} - \\frac{1}{5(5z-2)} \\implies \\frac{2}{5}z - \\frac{1}{25}\\ln|5z-2| = x + C',
        explanation: 'Делим числитель на знаменатель (выделяем целую часть) и интегрируем оба слагаемых.',
      },
      {
        title: 'Обратная замена $z = 2x + y$ и упрощение',
        math: '10(2x+y) - \\ln|10x+5y-2| = 25x + 25C \\implies 10y - 5x - \\ln|10x+5y-2| = C_1',
        explanation: 'Умножаем обе части на $25$, подставляем $z = 2x+y$ и обозначаем $C_1 = 25C$.',
      },
    ],
    answerMath: '10y - 5x - \\ln|10x + 5y - 2| = C_1',
  },
  {
    id: 'reducible-homogeneous-ex-2',
    source: 'diff eq 26 27 3.pdf, стр. 13',
    problem: 'Решите уравнение (случай параллельных прямых):',
    problemMath: '(2x + 3y + 1)\\,dx + (4x + 6y + 1)\\,dy = 0',
    steps: [
      {
        title: 'Определение случая и замена $z = 2x + 3y$',
        math: '\\Delta = 2\\cdot 6 - 4\\cdot 3 = 0, \\qquad dz = 2\\,dx + 3\\,dy \\implies dy = \\frac{dz - 2\\,dx}{3}',
        explanation: 'Замечаем пропорциональность: $4x + 6y = 2(2x + 3y) = 2z$.',
      },
      {
        title: 'Подстановка и разделение переменных',
        math: '3(z + 1)\\,dx + (2z + 1)(dz - 2\\,dx) = 0 \\implies (-z + 1)\\,dx + (2z + 1)\\,dz = 0',
        explanation: 'Приводим подобные при $dx$: $3z + 3 - 4z - 2 = 1 - z$. Отсюда $\\frac{2z + 1}{z - 1}\\,dz = dx$.',
      },
      {
        title: 'Интегрирование',
        math: '\\int \\left(2 + \\frac{3}{z - 1}\\right)dz = \\int dx \\implies 2z + 3\\ln|z - 1| = x + C',
        explanation: 'Выделяем целую часть $\\frac{2z+1}{z-1} = 2 + \\frac{3}{z-1}$ и интегрируем.',
      },
      {
        title: 'Обратная замена $z = 2x + 3y$',
        math: '2(2x + 3y) + 3\\ln|2x + 3y - 1| = x + C \\implies 3x + 6y + 3\\ln|2x + 3y - 1| = C',
        explanation: 'Делим на $3$ и обозначаем $C_1 = C/3$.',
      },
    ],
    answerMath: 'x + 2y + \\ln|2x + 3y - 1| = C_1',
    note: 'Проверка: $dx + 2dy + \\frac{2dx + 3dy}{2x+3y-1} = \\frac{(2x+3y+1)dx + (4x+6y+1)dy}{2x+3y-1} = 0$.',
  },
  {
    id: 'reducible-homogeneous-ex-3',
    source: 'diff eq 26 27 3.pdf, стр. 15',
    problem: 'Решите уравнение (случай пересекающихся прямых):',
    problemMath: '(x - 2y + 1)\\,dx + (4x - 3y - 6)\\,dy = 0',
    steps: [
      {
        title: 'Поиск точки пересечения $(h, k)$',
        math: '\\begin{cases} h - 2k + 1 = 0 \\\\ 4h - 3k - 6 = 0 \\end{cases} \\implies h = 3, \\quad k = 2',
        explanation: 'Сдвиг $x = X + 3$, $y = Y + 2$ ($dx = dX$, $dy = dY$) убирает свободные члены: $(X - 2Y)dX + (4X - 3Y)dY = 0$.',
      },
      {
        title: 'Однородная замена $Y = vX$',
        math: '(1 - 2v)\\,dX + (4 - 3v)(v\\,dX + X\\,dv) = 0 \\implies (1 + 2v - 3v^2)\\,dX + X(4 - 3v)\\,dv = 0',
        explanation: 'Приводим к виду $\\frac{3v - 4}{3v^2 - 2v - 1}\\,dv = \\frac{dX}{X}$.',
      },
      {
        title: 'Разложение на простейшие дроби',
        math: '3v^2 - 2v - 1 = (3v + 1)(v - 1) \\implies \\frac{3v - 4}{(3v+1)(v-1)} = \\frac{15/4}{3v + 1} - \\frac{1/4}{v - 1}',
        explanation: 'Проверка: $\\frac{15(v-1) - (3v+1)}{4} = \\frac{12v - 16}{4} = 3v - 4$. Верно!',
      },
      {
        title: 'Интегрирование и обратная замена',
        math: '\\frac{5}{4}\\ln|3v + 1| - \\frac{1}{4}\\ln|v - 1| = \\ln|X| + C_1 \\implies \\frac{(3Y + X)^5}{Y - X} = C',
        explanation: 'Умножаем на $4$, потенцируем (степень $X$: $X^{4-5+1} = X^0$ сокращается!) и подставляем $X = x - 3$, $Y = y - 2$: $3Y + X = x + 3y - 9$, $Y - X = y - x + 1$.',
      },
    ],
    answerMath: '(x + 3y - 9)^5 = C(y - x + 1)',
    note: 'Проверка корней: при $v=1$, $Y-X=0 \\Rightarrow y=x-1$ тоже удовлетворяет исходному ДУ.',
  },
  {
    id: 'reducible-homogeneous-ex-4',
    source: 'diff eq 26 27 3.pdf, стр. 16',
    problem: 'Решите уравнение (случай пересекающихся прямых):',
    problemMath: "y' = \\frac{2x - y + 9}{x - 3y + 2}",
    steps: [
      {
        title: 'Поиск точки пересечения $(h, k)$',
        math: '\\begin{cases} 2h - k + 9 = 0 \\\\ h - 3k + 2 = 0 \\end{cases} \\implies h = -5, \\quad k = -1',
        explanation: 'Делаем сдвиг $X = x + 5$, $Y = y + 1$: получаем однородное ДУ $\\frac{dY}{dX} = \\frac{2X - Y}{X - 3Y}$.',
      },
      {
        title: 'Замена $Y = vX$',
        math: "v + X\\frac{dv}{dX} = \\frac{2 - v}{1 - 3v} \\implies X\\frac{dv}{dX} = \\frac{3v^2 - 2v + 2}{1 - 3v}",
        explanation: 'Разделяем переменные: $\\frac{3v - 1}{3v^2 - 2v + 2}\\,dv = -\\frac{dX}{X}$.',
      },
      {
        title: 'Интегрирование',
        math: '\\frac{1}{2}\\int \\frac{6v - 2}{3v^2 - 2v + 2}\\,dv = -\\ln|X| + C_1 \\implies \\frac{1}{2}\\ln(3v^2 - 2v + 2) + \\ln|X| = C_1',
        explanation: 'Числитель $6v - 2$ — точная производная знаменателя $3v^2 - 2v + 2$! Умножаем на $2$ и потенцируем.',
      },
      {
        title: 'Обратная замена $v = Y/X$',
        math: '3Y^2 - 2XY + 2X^2 = C \\implies 3(y+1)^2 - 2(x+5)(y+1) + 2(x+5)^2 = C',
        explanation: 'Множитель $X^2$ вносим внутрь скобки.',
      },
    ],
    answerMath: '3(y + 1)^2 - 2(x + 5)(y + 1) + 2(x + 5)^2 = C',
  },
  {
    id: 'reducible-homogeneous-ex-5',
    source: 'diff eq 26 27 3.pdf, стр. 17 (Exercise 1)',
    problem: 'Решите упражнение:',
    problemMath: '(x - y + 3)\\,dx + (2x + 4y - 1)\\,dy = 0',
    steps: [
      {
        title: 'Сдвиг начала координат',
        math: '\\begin{cases} h - k + 3 = 0 \\\\ 2h + 4k - 1 = 0 \\end{cases} \\implies h = -\\frac{11}{6}, \\quad k = \\frac{7}{6}',
        explanation: 'Вводим $X = x + \\frac{11}{6}$, $Y = y - \\frac{7}{6}$. Получаем $(X - Y)dX + (2X + 4Y)dY = 0$.',
      },
      {
        title: 'Замена $Y = vX$ и разделение переменных',
        math: '(1 - v + 2v + 4v^2)\\,dX + X(2 + 4v)\\,dv = 0 \\implies \\frac{4v + 2}{4v^2 + v + 1}\\,dv = -\\frac{dX}{X}',
        explanation: 'Выделяем в числителе производную знаменателя $8v + 1$: $4v + 2 = \\frac{1}{2}(8v + 1) + \\frac{3}{2}$.',
      },
      {
        title: 'Интегрирование',
        math: '\\frac{1}{2}\\ln(4v^2 + v + 1) + \\frac{3}{2}\\int \\frac{dv}{(2v + \\frac{1}{4})^2 + \\frac{15}{16}} = -\\ln|X| + C',
        explanation: 'Второй интеграл даёт $\\frac{3}{2}\\cdot\\frac{1}{2}\\cdot\\frac{4}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}} = \\frac{3}{\\sqrt{15}}\\arctan\\frac{8v+1}{\\sqrt{15}}$.',
      },
    ],
    answerMath:
      '\\ln(4Y^2 + XY + X^2) + \\frac{6}{\\sqrt{15}}\\arctan\\!\\left(\\frac{8Y + X}{\\sqrt{15}\\,X}\\right) = C_1, \\quad X = x+\\frac{11}{6},\\; Y = y-\\frac{7}{6}',
  },
  {
    id: 'reducible-homogeneous-ex-6',
    source: 'diff eq 26 27 3.pdf, стр. 17 (Exercise 2)',
    problem: 'Решите упражнение:',
    problemMath: "y' = \\frac{x - y + 1}{x + y + 3}",
    steps: [
      {
        title: 'Сдвиг начала координат',
        math: '\\begin{cases} h - k + 1 = 0 \\\\ h + k + 3 = 0 \\end{cases} \\implies h = -2, \\quad k = -1',
        explanation: 'Вводим $X = x + 2$, $Y = y + 1$. Получаем $(X - Y)dX - (X + Y)dY = 0$.',
      },
      {
        title: 'Уравнение сразу становится точным!',
        math: 'M_Y = -1 = N_X \\implies X\\,dX - (Y\\,dX + X\\,dY) - Y\\,dY = 0',
        explanation: 'После сдвига можно даже не делать $Y = vX$: замечаем $d\\left(\\frac{X^2}{2} - XY - \\frac{Y^2}{2}\\right) = 0$!',
      },
      {
        title: 'Обратная замена',
        math: 'X^2 - 2XY - Y^2 = C \\implies (x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
        explanation: 'Умножили на $2$ и вернулись к исходным переменным $x, y$.',
      },
    ],
    answerMath: '(x + 2)^2 - 2(x + 2)(y + 1) - (y + 1)^2 = C',
  },
];
