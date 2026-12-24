import type { WorkedExample } from '../../../../types/course';

export const variationOfParametersExamples: WorkedExample[] = [
  {
    id: 'variation-of-parameters-ex-1',
    source: 'diff eq 26 27 12 .pdf, стр. 2',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' + y = \\frac{1}{\\cos x}",
    steps: [
      {
        title: 'ФСР и комплементарная функция',
        math: 'r^2 + 1 = 0 \\implies r = \\pm i \\implies y_1 = \\cos x,\\; y_2 = \\sin x, \\quad y_c = c_1\\cos x + c_2\\sin x',
        explanation: 'Здесь $a_0(x) = 1$, $F(x) = \\sec x = \\frac{1}{\\cos x}$.',
      },
      {
        title: 'Вронскиан',
        math: 'W[\\cos x, \\sin x] = \\begin{vmatrix} \\cos x & \\sin x \\\\ -\\sin x & \\cos x \\end{vmatrix} = \\cos^2 x + \\sin^2 x = 1',
        explanation: 'Очень удобно — знаменатель $a_0 W$ равен $1$.',
      },
      {
        title: "Вычисление $v_1'$ и $v_1$",
        math: "v_1' = -\\frac{\\sec x \\cdot \\sin x}{1} = -\\tan x \\implies v_1 = \\int (-\\tan x)\\,dx = \\ln|\\cos x|",
        explanation: 'Напоминание: $\\int \\tan x\\,dx = -\\ln|\\cos x|$.',
      },
      {
        title: "Вычисление $v_2'$ и $v_2$",
        math: "v_2' = \\frac{\\sec x \\cdot \\cos x}{1} = 1 \\implies v_2 = \\int 1\\,dx = x",
        explanation: 'Константы при поиске $v_1, v_2$ опускаем — они уже есть в $y_c$.',
      },
      {
        title: 'Общее решение $y = y_c + y_p$',
        math: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
        explanation: 'Подставляем $v_1, v_2$ в $y_p = v_1 y_1 + v_2 y_2$.',
      },
    ],
    answerMath: 'y = c_1\\cos x + c_2\\sin x + \\cos x\\ln|\\cos x| + x\\sin x',
  },
  {
    id: 'variation-of-parameters-ex-2',
    source: 'diff eq 26 27 12 .pdf, стр. 3',
    problem: 'Найдите общее решение методом вариации постоянных:',
    problemMath: "y'' - 2y' + y = \\frac{e^x}{x}",
    steps: [
      {
        title: 'ФСР и Вронскиан',
        math: '(r - 1)^2 = 0 \\implies y_1 = e^x,\\; y_2 = x e^x, \\quad W = \\begin{vmatrix} e^x & xe^x \\\\ e^x & (x+1)e^x \\end{vmatrix} = e^{2x}',
        explanation: 'Здесь $a_0 = 1$, $F(x) = e^x / x$.',
      },
      {
        title: "Поиск $v_1'$ и $v_2'$",
        math: "v_1' = -\\frac{(e^x/x)(xe^x)}{e^{2x}} = -1 \\implies v_1 = -x; \\qquad v_2' = \\frac{(e^x/x)e^x}{e^{2x}} = \\frac{1}{x} \\implies v_2 = \\ln|x|",
        explanation: 'Экспоненты полностью сокращаются!',
      },
      {
        title: 'Сборка $y_p$ и общего решения',
        math: 'y_p = -x e^x + x e^x \\ln|x| \\implies y = c_1 e^x + \\tilde{c}_2 x e^x + x e^x \\ln|x|',
        explanation: 'Слагаемое $-xe^x$ поглощается в произвольную постоянную $c_2 x e^x$.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^x + x e^x \\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-3',
    source: 'diff eq 26 27 12 .pdf, стр. 4',
    problem:
      'Найдите общее решение уравнения ($x > 0$), зная ФСР однородного уравнения $y_1 = x,\\; y_2 = x^2$:',
    problemMath: "x^2 y'' - 2xy' + 2y = x^{9/2}, \\qquad y_1 = x, \\quad y_2 = x^2",
    steps: [
      {
        title: 'Не забудьте $a_0(x) = x^2$ и Вронскиан!',
        math: 'W[x, x^2] = \\begin{vmatrix} x & x^2 \\\\ 1 & 2x \\end{vmatrix} = x^2, \\qquad a_0(x) W = x^2 \\cdot x^2 = x^4',
        explanation: 'Классическая ловушка — забыть разделить на $a_0(x) = x^2$!',
      },
      {
        title: 'Вычисление $v_1$ и $v_2$',
        math: "v_1' = -\\frac{x^{9/2}\\cdot x^2}{x^4} = -x^{5/2} \\implies v_1 = -\\frac{2}{7}x^{7/2}; \\qquad v_2' = \\frac{x^{9/2}\\cdot x}{x^4} = x^{3/2} \\implies v_2 = \\frac{2}{5}x^{5/2}",
        explanation: 'Интегрируем степенные функции.',
      },
      {
        title: 'Сборка $y_p$',
        math: 'y_p = \\left(-\\frac{2}{7} + \\frac{2}{5}\\right)x^{9/2} = \\frac{4}{35}x^{9/2}',
        explanation: 'Проверка: $\\left(\\frac{63}{4} - 9 + 2\\right)\\frac{4}{35} = \\frac{35}{4}\\cdot\\frac{4}{35} = 1$.',
      },
    ],
    answerMath: 'y = c_1 x + c_2 x^2 + \\frac{4}{35}x^{9/2}',
  },
  {
    id: 'variation-of-parameters-ex-4',
    source: 'diff eq 26 27 12 .pdf, стр. 5',
    problem: 'Найдите общее решение методом вариации постоянных:',
    problemMath: "y'' + 4y' + 4y = e^{-2x} x^{-2}",
    steps: [
      {
        title: 'ФСР и Вронскиан',
        math: '(r + 2)^2 = 0 \\implies y_1 = e^{-2x},\\; y_2 = xe^{-2x}, \\quad W = e^{-4x}',
        explanation: 'Здесь $a_0 = 1$, $F(x) = e^{-2x} x^{-2}$.',
      },
      {
        title: 'Вычисление $v_1$ и $v_2$',
        math: "v_1' = -\\frac{e^{-2x} x^{-2} \\cdot x e^{-2x}}{e^{-4x}} = -\\frac{1}{x} \\implies v_1 = -\\ln|x|; \\qquad v_2' = \\frac{1}{x^2} \\implies v_2 = -\\frac{1}{x}",
        explanation: 'Подставляем в $y_p = v_1 y_1 + v_2 y_2$.',
      },
      {
        title: 'Упрощение ответа',
        math: 'y_p = -e^{-2x}\\ln|x| - e^{-2x} \\implies y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
        explanation: 'Слагаемое $-e^{-2x}$ поглощается в $c_1 e^{-2x}$.',
      },
    ],
    answerMath: 'y = (c_1 + c_2 x)e^{-2x} - e^{-2x}\\ln|x|',
  },
  {
    id: 'variation-of-parameters-ex-5',
    source: 'diff eq 26 27 12 .pdf, стр. 6',
    problem: 'Найдите общее решение методом вариации постоянных:',
    problemMath: "y'' - 5y' + 6y = x^2 e^{3x}",
    steps: [
      {
        title: 'ФСР и Вронскиан',
        math: '(r - 2)(r - 3) = 0 \\implies y_1 = e^{2x},\\; y_2 = e^{3x}, \\quad W = e^{5x}',
        explanation: 'Здесь $a_0 = 1$, $F(x) = x^2 e^{3x}$.',
      },
      {
        title: 'Вычисление $v_1$ и $v_2$',
        math: "v_1' = -\\frac{x^2 e^{3x} \\cdot e^{3x}}{e^{5x}} = -x^2 e^x \\implies v_1 = -(x^2 - 2x + 2)e^x; \\qquad v_2' = \\frac{x^2 e^{3x} \\cdot e^{2x}}{e^{5x}} = x^2 \\implies v_2 = \\frac{1}{3}x^3",
        explanation: 'Для $v_1$ дважды интегрировали по частям.',
      },
      {
        title: 'Сборка $y_p$ и общего решения',
        math: 'y_p = \\left(\\frac{1}{3}x^3 - x^2 + 2x - 2\\right)e^{3x}',
        explanation: 'Слагаемое $-2e^{3x}$ поглощается в $c_2 e^{3x}$.',
      },
    ],
    answerMath: 'y = c_1 e^{2x} + c_2 e^{3x} + \\left(\\frac{1}{3}x^3 - x^2 + 2x\\right)e^{3x}',
  },
];

export const cauchyEulerExamples: WorkedExample[] = [
  {
    id: 'cauchy-euler-ex-1',
    source: 'diff eq 26 27 12 .pdf, стр. 10',
    problem: 'Решите уравнение Коши–Эйлера для $x > 0$:',
    problemMath: "x^2 y'' + xy' - y = x^3",
    steps: [
      {
        title: 'Замена $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t - 1\\bigr]y = e^{3t} \\implies (D_t^2 - 1)y = e^{3t}',
        explanation: 'Раскрываем $D_t^2 - D_t + D_t - 1 = D_t^2 - 1$: получили $\\frac{d^2y}{dt^2} - y = e^{3t}$.',
      },
      {
        title: 'Однородная часть $y_h(t)$',
        math: 'r^2 - 1 = 0 \\implies r = \\pm 1 \\implies y_h(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'Корни характеристического уравнения различны и действительны.',
      },
      {
        title: 'Частное решение $y_p(t)$',
        math: 'y_p(t) = A e^{3t} \\implies (9 - 1)A e^{3t} = e^{3t} \\implies A = \\frac{1}{8} \\implies y_p(t) = \\frac{1}{8}e^{3t}',
        explanation: 'Число $s = 3$ не является корнем ($r = \\pm 1$), резонанса нет.',
      },
      {
        title: 'Обратная замена $e^t = x$',
        math: 'y(t) = c_1 e^t + c_2 e^{-t} + \\frac{1}{8}e^{3t} \\implies y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
        explanation: 'Заменяем $e^t$ на $x$, $e^{-t}$ на $x^{-1}$ и $e^{3t}$ на $x^3$.',
      },
    ],
    answerMath: 'y(x) = c_1 x + \\frac{c_2}{x} + \\frac{1}{8}x^3',
  },
  {
    id: 'cauchy-euler-ex-2',
    source: 'diff eq 26 27 12 .pdf, стр. 8 (Example 1)',
    problem: 'Решите однородное уравнение Коши–Эйлера ($x > 0$):',
    problemMath: "x^2 y'' + xy' - 4y = 0",
    steps: [
      {
        title: 'Замена $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t - 4\\bigr]y = 0 \\implies (D_t^2 - 4)y = 0',
        explanation: 'Получаем характеристическое уравнение $r^2 - 4 = 0 \\implies r = \\pm 2$.',
      },
      {
        title: 'Обратная замена $e^t = x$',
        math: 'y(t) = c_1 e^{2t} + c_2 e^{-2t} \\implies y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
        explanation: 'Подставляем $e^{2t} = x^2$ и $e^{-2t} = x^{-2}$.',
      },
    ],
    answerMath: 'y(x) = c_1 x^2 + \\frac{c_2}{x^2}',
  },
  {
    id: 'cauchy-euler-ex-3',
    source: 'diff eq 26 27 12 .pdf, стр. 8 (Example 2)',
    problem: 'Решите однородное уравнение Коши–Эйлера ($x > 0$):',
    problemMath: "x^2 y'' + xy' + y = 0",
    steps: [
      {
        title: 'Замена $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t + 1\\bigr]y = 0 \\implies (D_t^2 + 1)y = 0',
        explanation: 'Комплексные корни $r = \\pm i$ дают $y(t) = c_1\\cos t + c_2\\sin t$.',
      },
      {
        title: 'Обратная замена $t = \\ln x$',
        math: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
        explanation: 'Не забываем подставлять $t = \\ln x$ внутрь тригонометрических функций!',
      },
    ],
    answerMath: 'y(x) = c_1 \\cos(\\ln x) + c_2 \\sin(\\ln x)',
  },
  {
    id: 'cauchy-euler-ex-4',
    source: 'diff eq 26 27 12 .pdf, стр. 9',
    problem: 'Решите неоднородное уравнение Коши–Эйлера ($x > 0$):',
    problemMath: "x^2 y'' + xy' = x + x^2",
    steps: [
      {
        title: 'Замена $x = e^t$',
        math: '\\bigl[D_t(D_t - 1) + D_t\\bigr]y = e^t + e^{2t} \\implies \\frac{d^2 y}{dt^2} = e^t + e^{2t}',
        explanation: 'Члены с $D_t$ сократились — осталось простое прямое интегрирование по $t$!',
      },
      {
        title: 'Двукратное интегрирование по $t$',
        math: "\\frac{dy}{dt} = e^t + \\frac{1}{2}e^{2t} + c_2 \\implies y(t) = e^t + \\frac{1}{4}e^{2t} + c_2 t + c_1",
        explanation: 'Возвращаемся к $x = e^t$ и $t = \\ln x$.',
      },
    ],
    answerMath: 'y(x) = c_1 + c_2 \\ln x + x + \\frac{1}{4}x^2',
    note: 'Проверка: $x^2(\\frac{1}{2}) + x(1 + \\frac{1}{2}x) = x + x^2$.',
  },
];
