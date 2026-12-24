import type { WorkedExample } from '../../../../types/course';

export const systemsNormalMatrixExamples: WorkedExample[] = [
  {
    id: 'systems-normal-ex-1',
    source: 'diff eq 26 27 13sol .pdf, стр. 2 (Example 2)',
    problem:
      'Запишите линейное ДУ 4-го порядка в виде системы линейных ДУ первого порядка (вместе с начальными условиями):',
    problemMath: "y^{(4)} + 3y'' - \\sin(t)y' + 8y = t^2, \\quad y(0)=1,\\; y'(0)=2,\\; y''(0)=3,\\; y'''(0)=4",
    steps: [
      {
        title: 'Введение переменных состояния',
        math: "u = y, \\quad v = y', \\quad w = y'', \\quad \\theta = y'''",
        explanation: 'Порядок равен $4$, поэтому вводим ровно $4$ переменные (до 3-й производной включительно).',
      },
      {
        title: 'Связи между переменными',
        math: "u' = v, \\quad v' = w, \\quad w' = \\theta, \\quad \\theta' = y^{(4)}",
        explanation: 'Каждая следующая переменная является производной предыдущей.',
      },
      {
        title: 'Выражение старшей производной',
        math: "\\theta' = t^2 - 3w + \\sin(t)v - 8u",
        explanation: 'Подставляем $u, v, w$ в исходное уравнение и переносим всё, кроме $y^{(4)}$, в правую часть.',
      },
    ],
    answerMath:
      "\\begin{cases} u'=v,\\; v'=w,\\; w'=\\theta \\\\ \\theta' = t^2 - 3w + \\sin(t)v - 8u \\end{cases}, \\quad u(0)=1,\\; v(0)=2,\\; w(0)=3,\\; \\theta(0)=4",
  },
  {
    id: 'systems-normal-ex-2',
    source: 'diff eq 26 27 13sol .pdf, стр. 2 (Example 1)',
    problem: 'Запишите линейное ДУ 2-го порядка как систему первого порядка (вместе с начальными условиями):',
    problemMath: "2y'' - 5y' + y = 0, \\qquad y(3) = 6, \\quad y'(3) = -1",
    steps: [
      {
        title: 'Введение переменных $u = y$ и $v = y\'$',
        math: "u' = v, \\qquad v' = y'' = \\frac{5y' - y}{2} = -\\frac{1}{2}u + \\frac{5}{2}v",
        explanation: 'Выражаем старшую производную $y\'\'$ из уравнения, разделив на $2$.',
      },
      {
        title: 'Перенос начальных условий',
        math: 'u(3) = 6, \\qquad v(3) = -1',
        explanation: 'Начальные условия переносятся в той же точке $t = 3$.',
      },
    ],
    answerMath:
      "\\begin{cases} u' = v \\\\ v' = -\\frac{1}{2}u + \\frac{5}{2}v \\end{cases}, \\qquad u(3) = 6, \\quad v(3) = -1",
  },
  {
    id: 'systems-normal-ex-3',
    source: 'diff eq 26 27 13sol .pdf, стр. 3 (Example 3)',
    problem: 'Переведите систему линейных ДУ в матричную форму:',
    problemMath: "x_1' = 4x_1 + 7x_2, \\qquad x_2' = -2x_1 - 5x_2",
    steps: [
      {
        title: 'Выделение вектора неизвестных и матрицы коэффициентов',
        math: "\\mathbf{x} = \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}, \\qquad A = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix}",
        explanation: 'Система однородна ($\\mathbf{F}(t) = \\mathbf{0}$), поэтому она записывается как $\\mathbf{x}\' = A\\mathbf{x}$.',
      },
    ],
    answerMath:
      "\\begin{pmatrix} x_1' \\\\ x_2' \\end{pmatrix} = \\begin{pmatrix} 4 & 7 \\\\ -2 & -5 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix}",
  },
];

export const systemsEliminationExamples: WorkedExample[] = [
  {
    id: 'systems-elimination-ex-1',
    source: 'diff eq 26 27 13sol .pdf, стр. 5',
    problem: 'Решите систему методом исключения:',
    problemMath: '\\begin{cases} \\dfrac{dx}{dt} = y \\\\[6pt] \\dfrac{dy}{dt} = x \\end{cases}',
    steps: [
      {
        title: 'Операторная форма',
        math: '\\begin{cases} Dx - y = 0 \\\\ x - Dy = 0 \\end{cases}',
        explanation: 'Переносим все неизвестные влево и вводим оператор $D = \\frac{d}{dt}$.',
      },
      {
        title: 'Исключение $y$',
        math: 'D(Dx - y) - (x - Dy) = 0 \\implies (D^2 - 1)x = 0',
        explanation: 'Действуем оператором $D$ на первое уравнение и вычитаем второе — члены с $Dy$ сокращаются.',
      },
      {
        title: 'Поиск $x(t)$',
        math: '\\lambda^2 - 1 = 0 \\implies \\lambda = \\pm 1 \\implies x(t) = c_1 e^t + c_2 e^{-t}',
        explanation: 'Порядок оператора равен $2$, поэтому в решении ровно две константы $c_1, c_2$.',
      },
      {
        title: 'Поиск $y(t)$',
        math: 'y(t) = \\frac{dx}{dt} = c_1 e^t - c_2 e^{-t}',
        explanation: 'Подставляем $x(t)$ в первое уравнение системы — интегрировать не нужно, лишних констант нет.',
      },
    ],
    answerMath: 'x(t) = c_1 e^t + c_2 e^{-t}, \\qquad y(t) = c_1 e^t - c_2 e^{-t}',
  },
  {
    id: 'systems-elimination-ex-2',
    source: 'diff eq 26 27 13sol .pdf, стр. 6',
    problem: 'Решите систему методом исключения:',
    problemMath: "\\begin{cases} x' = 5x + 2y \\\\ y' = -x + 3y \\end{cases}",
    steps: [
      {
        title: 'Операторная форма и исключение $y$',
        math: '\\begin{cases} (D - 5)x - 2y = 0 \\\\ x + (D - 3)y = 0 \\end{cases} \\implies \\bigl[(D-5)(D-3) + 2\\bigr]x = 0',
        explanation: 'Раскрываем скобки: $(D^2 - 8D + 17)x = 0$.',
      },
      {
        title: 'Решение для $x(t)$',
        math: '\\lambda^2 - 8\\lambda + 17 = 0 \\implies \\lambda = 4 \\pm i \\implies x(t) = e^{4t}(c_1 \\cos t + c_2 \\sin t)',
        explanation: 'Комплексные корни с $a = 4, b = 1$.',
      },
      {
        title: 'Алгебраический поиск $y(t)$ из 1-го уравнения',
        math: "2y = x' - 5x = e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]",
        explanation: 'Делим на $2$ (лишних констант не возникает).',
      },
    ],
    answerMath:
      'x(t) = e^{4t}(c_1\\cos t + c_2\\sin t), \\qquad y(t) = \\frac{1}{2}e^{4t}\\bigl[(c_2 - c_1)\\cos t - (c_1 + c_2)\\sin t\\bigr]',
  },
  {
    id: 'systems-elimination-ex-3',
    source: 'diff eq 26 27 13sol .pdf, стр. 7 (IVP)',
    problem: 'Решите задачу Коши для системы:',
    problemMath: "\\begin{cases} x' = 4x + 6y \\\\ y' = -3x - 5y \\end{cases}, \\qquad x(0) = 1, \\quad y(0) = 0",
    steps: [
      {
        title: 'Исключение $y$',
        math: '\\bigl[(D - 4)(D + 5) + 18\\bigr]x = 0 \\implies (D^2 + D - 2)x = 0 \\implies (D - 1)(D + 2)x = 0',
        explanation: 'Отсюда $x(t) = c_1 e^t + c_2 e^{-2t}$.',
      },
      {
        title: 'Поиск $y(t)$ из 1-го уравнения',
        math: "6y = x' - 4x = -3c_1 e^t - 6c_2 e^{-2t} \\implies y(t) = -\\frac{c_1}{2}e^t - c_2 e^{-2t}",
        explanation: 'Подставили $x$ и $x\'$ и разделили на $6$.',
      },
      {
        title: 'Применение начальных условий $x(0)=1,\\; y(0)=0$',
        math: '\\begin{cases} c_1 + c_2 = 1 \\\\ -\\frac{c_1}{2} - c_2 = 0 \\end{cases} \\implies c_1 = 2, \\quad c_2 = -1',
        explanation: 'Сложили два уравнения: $\\frac{c_1}{2} = 1 \\implies c_1 = 2, c_2 = -1$.',
      },
    ],
    answerMath: 'x(t) = 2e^t - e^{-2t}, \\qquad y(t) = -e^t + e^{-2t}',
  },
  {
    id: 'systems-elimination-ex-4',
    source: 'diff eq 26 27 13sol .pdf, стр. 8 (IVP)',
    problem: 'Решите задачу Коши для системы:',
    problemMath: "\\begin{cases} x' = 4x - 3y \\\\ y' = 6x - 7y \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = -1",
    steps: [
      {
        title: 'Исключение $y$',
        math: '\\bigl[(D - 4)(D + 7) + 18\\bigr]x = 0 \\implies (D^2 + 3D - 10)x = 0 \\implies (D - 2)(D + 5)x = 0',
        explanation: 'Получаем $x(t) = c_1 e^{2t} + c_2 e^{-5t}$.',
      },
      {
        title: 'Поиск $y(t)$ из 1-го уравнения',
        math: "3y = 4x - x' = 2c_1 e^{2t} + 9c_2 e^{-5t} \\implies y(t) = \\frac{2}{3}c_1 e^{2t} + 3c_2 e^{-5t}",
        explanation: 'Делим на $3$.',
      },
      {
        title: 'Подстановка начальных условий',
        math: '\\begin{cases} c_1 + c_2 = 2 \\\\ \\frac{2}{3}c_1 + 3c_2 = -1 \\end{cases} \\implies c_1 = 3, \\quad c_2 = -1',
        explanation: 'Проверка: $x(0) = 3 - 1 = 2$, $y(0) = 2 - 3 = -1$.',
      },
    ],
    answerMath: 'x(t) = 3e^{2t} - e^{-5t}, \\qquad y(t) = 2e^{2t} - 3e^{-5t}',
  },
  {
    id: 'systems-elimination-ex-5',
    source: 'diff eq 26 27 13sol .pdf, стр. 9 (система 2-го порядка)',
    problem: 'Решите систему дифференциальных уравнений 2-го порядка:',
    problemMath: '\\begin{cases} (D^2 + 3)x - y = 0 \\\\ -2x + (D^2 + 2)y = 0 \\end{cases}',
    steps: [
      {
        title: 'Исключение $x$',
        math: '2\\bigl[(D^2+3)x - y\\bigr] + (D^2+3)\\bigl[-2x + (D^2+2)y\\bigr] = 0 \\implies (D^4 + 5D^2 + 4)y = 0',
        explanation: 'Оператор 4-го порядка раскладывается: $(\\lambda^2 + 4)(\\lambda^2 + 1) = 0 \\implies \\lambda = \\pm 2i, \\pm i$.',
      },
      {
        title: 'Общее решение для $y(t)$',
        math: 'y(t) = c_1 \\cos 2t + c_2 \\sin 2t + c_3 \\cos t + c_4 \\sin t',
        explanation: 'Четыре независимые константы (порядок определителя системы равен $4$).',
      },
      {
        title: 'Поиск $x(t)$ из второго уравнения ($2x = y\'\' + 2y$)',
        math: "y'' = -4c_1\\cos 2t - 4c_2\\sin 2t - c_3\\cos t - c_4\\sin t \\implies 2x = -2c_1\\cos 2t - 2c_2\\sin 2t + c_3\\cos t + c_4\\sin t",
        explanation: 'Делим на $2$ и записываем ответ.',
      },
    ],
    answerMath:
      'y(t) = c_1\\cos 2t + c_2\\sin 2t + c_3\\cos t + c_4\\sin t, \\quad x(t) = -c_1\\cos 2t - c_2\\sin 2t + \\frac{c_3}{2}\\cos t + \\frac{c_4}{2}\\sin t',
  },
  {
    id: 'systems-elimination-ex-6',
    source: 'diff eq 26 27 13sol .pdf, стр. 10 (неоднородная система)',
    problem: 'Решите неоднородную систему методом исключения:',
    problemMath: "\\begin{cases} 2x' - 2y' - 3x = t \\\\ 2x' + 2y' + 3x + 8y = 2 \\end{cases}",
    steps: [
      {
        title: 'Сложение уравнений для мгновенного выражения $y$',
        math: "4x' + 8y = t + 2 \\implies y = \\frac{t + 2 - 4x'}{8} = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x'",
        explanation: 'Слагаемые $2y\'$ и $3x$ сразу сократились при сложении!',
      },
      {
        title: 'Подстановка $y\' = \\frac{1}{8} - \\frac{1}{2}x\'\'$ в первое уравнение',
        math: "2x' - 2\\left(\\frac{1}{8} - \\frac{1}{2}x''\\right) - 3x = t \\implies x'' + 2x' - 3x = t + \\frac{1}{4}",
        explanation: 'Получаем обычное неоднородное ДУ 2-го порядка с постоянными коэффициентами!',
      },
      {
        title: 'Решение для $x(t)$',
        math: '\\lambda^2 + 2\\lambda - 3 = 0 \\implies x_h = c_1 e^t + c_2 e^{-3t}, \\qquad x_p = -\\frac{1}{3}t - \\frac{11}{36}',
        explanation: 'Проверка $x_p = At + B$: $2A - 3(At + B) = t + \\frac{1}{4} \\implies A = -\\frac{1}{3}$, $-\\frac{2}{3} - 3B = \\frac{1}{4} \\implies B = -\\frac{11}{36}$.',
      },
      {
        title: 'Вычисление $y(t) = \\frac{1}{8}t + \\frac{1}{4} - \\frac{1}{2}x\'$',
        math: "x' = c_1 e^t - 3c_2 e^{-3t} - \\frac{1}{3} \\implies y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}",
        explanation: 'Проверка свободного члена: $\\frac{1}{4} + \\frac{1}{6} = \\frac{5}{12}$.',
      },
    ],
    answerMath:
      'x(t) = c_1 e^t + c_2 e^{-3t} - \\frac{1}{3}t - \\frac{11}{36}, \\qquad y(t) = -\\frac{1}{2}c_1 e^t + \\frac{3}{2}c_2 e^{-3t} + \\frac{1}{8}t + \\frac{5}{12}',
  },
];
