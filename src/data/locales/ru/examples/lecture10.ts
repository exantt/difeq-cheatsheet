import type { WorkedExample } from '../../../../types/course';

export const undeterminedCoeffExamples: WorkedExample[] = [
  {
    id: 'undetermined-coeff-ex-1',
    source: 'diff eq 26 27 10sol .pdf, стр. 6 (Example 2)',
    problem: 'Найдите общее решение уравнения (случай резонанса $r = 1$):',
    problemMath: "y'' - y' - 2y = 2e^{-x}",
    steps: [
      {
        title: 'Однородное уравнение и $y_h$',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = -1',
        explanation: 'Значит, $y_h(x) = C_1 e^{2x} + C_2 e^{-x}$.',
      },
      {
        title: 'Выбор вида $y_p$ (проверка резонанса!)',
        math: 's = -1 \\text{ совпадает с } \\lambda_2 \\text{ (кратность } r = 1) \\implies y_p = A x e^{-x}',
        explanation: 'Если взять просто $Ae^{-x}$, оно занулится в левой части — поэтому умножаем на $x^1$.',
      },
      {
        title: 'Производные и подстановка',
        math: "y_p' = A(1 - x)e^{-x}, \\qquad y_p'' = A(x - 2)e^{-x}",
        explanation:
          'Подставляем в ДУ: $A(x-2)e^{-x} - A(1-x)e^{-x} - 2Axe^{-x} = 2e^{-x}$. Члены с $xe^{-x}$ сокращаются: $-3Ae^{-x} = 2e^{-x}$.',
      },
      {
        title: 'Поиск $A$ и общее решение',
        math: 'A = -\\frac{2}{3} \\implies y_p = -\\frac{2}{3}xe^{-x}',
        explanation: 'Складываем $y_h$ и $y_p$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} - \\frac{2}{3}xe^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-2',
    source: 'diff eq 26 27 10sol .pdf, стр. 2–3 (Case i)',
    problem: 'Найдите общее решение (правая часть — многочлен):',
    problemMath: "y'' + 2y' - 3y = 3x^2 - x + 5",
    steps: [
      {
        title: 'Однородное уравнение и $y_h$',
        math: '\\lambda^2 + 2\\lambda - 3 = (\\lambda + 3)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-3x} + C_2 e^x',
        explanation: 'Число $0$ не является корнем ($r = 0$).',
      },
      {
        title: 'Пробное решение и производные',
        math: "y_p = Ax^2 + Bx + C, \\quad y_p' = 2Ax + B, \\quad y_p'' = 2A",
        explanation: 'Подставляем в ДУ: $2A + 2(2Ax + B) - 3(Ax^2 + Bx + C) = 3x^2 - x + 5$.',
      },
      {
        title: 'Приравнивание коэффициентов',
        math: '\\begin{cases} x^2:\\; -3A = 3 \\implies A = -1 \\\\ x:\\; 4A - 3B = -1 \\implies B = -1 \\\\ 1:\\; 2A + 2B - 3C = 5 \\implies C = -3 \\end{cases}',
        explanation: 'Значит, $y_p = -x^2 - x - 3$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{-3x} + C_2 e^x - x^2 - x - 3',
  },
  {
    id: 'undetermined-coeff-ex-3',
    source: 'diff eq 26 27 10sol .pdf, стр. 4 (Example 1 — Case i с резонансом)',
    problem: 'Найдите общее решение:',
    problemMath: "y''' + 2y'' = 4x + 6",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^3 + 2\\lambda^2 = \\lambda^2(\\lambda + 2) = 0 \\implies \\lambda_{1,2} = 0,\\; \\lambda_3 = -2',
        explanation: 'Итак, $y_h = c_1 + c_2 x + c_3 e^{-2x}$. Корень $0$ имеет кратность $r = 2$!',
      },
      {
        title: 'Пробное решение и подстановка',
        math: "y_p = x^2(Ax + B) = Ax^3 + Bx^2 \\implies y_p'' = 6Ax + 2B, \\quad y_p''' = 6A",
        explanation: 'Подставляем: $6A + 2(6Ax + 2B) = 12Ax + (6A + 4B) = 4x + 6$.',
      },
      {
        title: 'Поиск $A$ и $B$',
        math: '12A = 4 \\implies A = \\frac{1}{3}; \\qquad 6\\cdot\\frac{1}{3} + 4B = 6 \\implies B = 1',
        explanation: 'Получаем $y_p = x^2\\left(\\frac{1}{3}x + 1\\right)$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 e^{-2x} + x^2\\left(\\frac{x}{3} + 1\\right)',
  },
  {
    id: 'undetermined-coeff-ex-4',
    source: 'diff eq 26 27 10sol .pdf, стр. 4 (Example 2 — Case i)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' + 3y' + 4y = (3x + 2)e^{0\\cdot x}",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^2 + 3\\lambda + 4 = 0 \\implies \\lambda_{1,2} = -\\frac{3}{2} \\pm \\frac{\\sqrt{7}}{2}i',
        explanation: 'Получаем $y_h = e^{-3x/2}\\left(C_1\\cos\\frac{\\sqrt{7}}{2}x + C_2\\sin\\frac{\\sqrt{7}}{2}x\\right)$. Число $0$ не корень ($r=0$).',
      },
      {
        title: 'Поиск $y_p = Ax + B$',
        math: "y_p' = A,\\; y_p'' = 0 \\implies 3A + 4(Ax + B) = 3x + 2",
        explanation: 'Отсюда $4A = 3 \\implies A = \\frac{3}{4}$, и $3\\cdot\\frac{3}{4} + 4B = 2 \\implies 4B = -\\frac{1}{4} \\implies B = -\\frac{1}{16}$.',
      },
    ],
    answerMath:
      'y_g = e^{-3x/2}\\left(C_1 \\cos\\frac{\\sqrt{7}}{2}x + C_2 \\sin\\frac{\\sqrt{7}}{2}x\\right) + \\frac{3}{4}x - \\frac{1}{16}',
  },
  {
    id: 'undetermined-coeff-ex-5',
    source: 'diff eq 26 27 10sol .pdf, стр. 6 (Example 1 — Case ii)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' - 4y = 2e^{3x}",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^2 - 4 = 0 \\implies \\lambda_{1,2} = \\pm 2 \\implies y_h = C_1 e^{2x} + C_2 e^{-2x}',
        explanation: 'Число $s = 3$ не является корнем ($r = 0$).',
      },
      {
        title: 'Пробное решение $y_p = Ae^{3x}$',
        math: '(9A - 4A)e^{3x} = 2e^{3x} \\implies 5A = 2 \\implies A = \\frac{2}{5}',
        explanation: 'Подставили $y_p\'\' = 9Ae^{3x}$ и нашли $y_p = \\frac{2}{5}e^{3x}$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-2x} + \\frac{2}{5}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-6',
    source: 'diff eq 26 27 10sol .pdf, стр. 7 (Example 1 — Case ii)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' - y' - 2y = e^{3x}",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^2 - \\lambda - 2 = (\\lambda - 2)(\\lambda + 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^{-x}',
        explanation: 'Число $s = 3$ не корень ($r = 0$).',
      },
      {
        title: 'Пробное решение $y_p = Ae^{3x}$',
        math: '(9 - 3 - 2)A e^{3x} = e^{3x} \\implies 4A = 1 \\implies A = \\frac{1}{4}',
        explanation: 'Значит, $y_p = \\frac{1}{4}e^{3x}$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^{-x} + \\frac{1}{4}e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-7',
    source: 'diff eq 26 27 10sol .pdf, стр. 7 (Example 2 — Case ii)',
    problem: 'Решите дифференциальное уравнение (независимая переменная $t$):',
    problemMath: "y'' - 6y' + 25y = 64e^{-t}",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^2 - 6\\lambda + 25 = 0 \\implies \\lambda = 3 \\pm 4i \\implies y_h = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t)',
        explanation: 'Число $s = -1$ не корень ($r = 0$).',
      },
      {
        title: 'Пробное решение $y_p = Ae^{-t}$',
        math: '(1 + 6 + 25)A e^{-t} = 64e^{-t} \\implies 32A = 64 \\implies A = 2',
        explanation: 'Отсюда $y_p = 2e^{-t}$.',
      },
    ],
    answerMath: 'y_g = e^{3t}(C_1 \\cos 4t + C_2 \\sin 4t) + 2e^{-t}',
  },
  {
    id: 'undetermined-coeff-ex-8',
    source: 'diff eq 26 27 10sol .pdf, стр. 8–9 (Case iii)',
    problem: 'Решите уравнение 3-го порядка:',
    problemMath: "y''' - 6y'' + 11y' - 6y = 2xe^{-x}",
    steps: [
      {
        title: 'Однородное уравнение',
        math: '\\lambda^3 - 6\\lambda^2 + 11\\lambda - 6 = (\\lambda - 1)(\\lambda - 2)(\\lambda - 3) = 0',
        explanation: 'Получаем $y_h = C_1 e^x + C_2 e^{2x} + C_3 e^{3x}$. Число $s = -1$ не корень ($r = 0$).',
      },
      {
        title: 'Пробное решение $y_p = (Ax + B)e^{-x}$ и производные',
        math: "y_p' = (-Ax + A - B)e^{-x}, \\; y_p'' = (Ax - 2A + B)e^{-x}, \\; y_p''' = (-Ax + 3A - B)e^{-x}",
        explanation: 'Подставляем в левую часть и собираем коэффициенты при $xe^{-x}$ и $e^{-x}$.',
      },
      {
        title: 'Система для $A$ и $B$',
        math: '-24A = 2 \\implies A = -\\frac{1}{12}; \\qquad 26A - 24B = 0 \\implies B = \\frac{26}{24}\\left(-\\frac{1}{12}\\right) = -\\frac{13}{144}',
        explanation: 'Проверка при $x$: $(-1 - 6 - 11 - 6)A = -24A = 2$. Проверка без $x$: $(3 + 12 + 11)A + (-1-6-11-6)B = 26A - 24B = 0$.',
      },
    ],
    answerMath: 'y_g = C_1 e^x + C_2 e^{2x} + C_3 e^{3x} + \\left(-\\frac{x}{12} - \\frac{13}{144}\\right)e^{-x}',
  },
  {
    id: 'undetermined-coeff-ex-9',
    source: 'diff eq 26 27 10sol .pdf, стр. 10 (Case iv)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' + y' - 2y = 2\\cos x",
    steps: [
      {
        title: 'Однородное уравнение и проверка резонанса',
        math: '\\lambda^2 + \\lambda - 2 = (\\lambda + 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{-2x} + C_2 e^x',
        explanation: 'Здесь $\\alpha \\pm i\\beta = \\pm i$ не является корнем ($r = 0$). Берём $y_p = A\\cos x + B\\sin x$.',
      },
      {
        title: 'Подстановка и поиск $A, B$',
        math: '\\begin{cases} \\cos x:\\; -3A + B = 2 \\\\ \\sin x:\\; -A - 3B = 0 \\end{cases} \\implies A = -\\frac{3}{5}, \\quad B = \\frac{1}{5}',
        explanation: 'Обязательно включаем оба слагаемых — и $\\cos x$, и $\\sin x$!',
      },
    ],
    answerMath: 'y_g = C_1 e^{-2x} + C_2 e^x - \\frac{3}{5}\\cos x + \\frac{1}{5}\\sin x',
  },
  {
    id: 'undetermined-coeff-ex-10',
    source: 'diff eq 26 27 10sol .pdf, стр. 11 (Case iv с резонансом)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' + 4y = 3\\sin 2x",
    steps: [
      {
        title: 'Однородное уравнение и резонанс $r = 1$',
        math: '\\lambda^2 + 4 = 0 \\implies \\lambda_{1,2} = \\pm 2i \\implies y_h = C_1 \\cos 2x + C_2 \\sin 2x',
        explanation: 'Число $\\alpha + i\\beta = 2i$ является простым корнем ($r = 1$), поэтому берём $y_p = x(A\\cos 2x + B\\sin 2x)$.',
      },
      {
        title: 'Производные и подстановка',
        math: "y_p' = (A\\cos 2x + B\\sin 2x) + x(-2A\\sin 2x + 2B\\cos 2x), \\quad y_p'' + 4y_p = -4A\\sin 2x + 4B\\cos 2x",
        explanation: 'Все слагаемые с $x$ взаимно уничтожаются! Приравниваем к $3\\sin 2x$.',
      },
      {
        title: 'Поиск $A$ и $B$',
        math: '-4A = 3 \\implies A = -\\frac{3}{4}, \\qquad 4B = 0 \\implies B = 0',
        explanation: 'Получаем $y_p = -\\frac{3}{4}x\\cos 2x$.',
      },
    ],
    answerMath: 'y_g = C_1 \\cos 2x + C_2 \\sin 2x - \\frac{3}{4}x\\cos 2x',
  },
  {
    id: 'undetermined-coeff-ex-11',
    source: 'diff eq 26 27 10sol .pdf, стр. 12 (Example 1 — Case iv с резонансом)',
    problem: 'Найдите общее решение:',
    problemMath: "y'' + 6y' + 13y = e^{-3x}\\cos 2x",
    steps: [
      {
        title: 'Однородное уравнение и резонанс',
        math: '\\lambda^2 + 6\\lambda + 13 = 0 \\implies \\lambda_{1,2} = -3 \\pm 2i \\implies y_h = e^{-3x}(C_1\\cos 2x + C_2\\sin 2x)',
        explanation: 'Совпадает с $\\alpha \\pm i\\beta = -3 \\pm 2i$ (кратность $r = 1$). Берём $y_p = x e^{-3x}(A\\cos 2x + B\\sin 2x)$.',
      },
      {
        title: 'Упрощение через сдвиг $L[e^{-3x}u] = e^{-3x}(u\'\' + 4u)$',
        math: "u = x(A\\cos 2x + B\\sin 2x) \\implies u'' + 4u = -4A\\sin 2x + 4B\\cos 2x",
        explanation: 'Приравниваем к $\\cos 2x$: $A = 0$, $4B = 1 \\implies B = \\frac{1}{4}$.',
      },
    ],
    answerMath: 'y_g = e^{-3x}(C_1 \\cos 2x + C_2 \\sin 2x) + \\frac{1}{4}x e^{-3x}\\sin 2x',
  },
  {
    id: 'undetermined-coeff-ex-12',
    source: 'diff eq 26 27 10sol .pdf, стр. 12 (3 примера на составление анзаца yₚ)',
    problem: 'Запишите правильную форму пробного частного решения $y_p$ (без вычисления коэффициентов) для трёх правых частей того же уравнения $y\'\' + 6y\' + 13y = f(x)$:',
    problemMath:
      '\\text{(a) } x^2 e^{-3x}\\cos 2x; \\qquad \\text{(b) } (-x^2 + 5x)e^{-3x}\\cos 2x; \\qquad \\text{(c) } x^2 e^{-2x}\\sin x',
    steps: [
      {
        title: 'Корни однородного уравнения',
        math: '\\lambda_{1,2} = -3 \\pm 2i',
        explanation: 'Сравниваем $\\alpha + i\\beta$ каждой правой части с $-3 \\pm 2i$.',
      },
      {
        title: 'Пункты (a) и (b): резонанс $r = 1$, степень многочлена $k = 2$',
        math: 'y_p = x e^{-3x}\\bigl[(Ax^2 + Bx + C)\\cos 2x + (Dx^2 + Ex + F)\\sin 2x\\bigr]',
        explanation: 'Обе функции имеют $\\alpha + i\\beta = -3 + 2i$ (кратность $r = 1$) и многочлен 2-й степени, поэтому вид анзаца одинаков! *(В рукописной записи на слайде для (a) опечатка степени $(Ax+B)$ вместо квадратного многочлена.)*',
      },
      {
        title: 'Пункт (c): резонанса нет ($r = 0$), степень $k = 2$',
        math: 'y_p = e^{-2x}\\bigl[(Ax^2 + Bx + C)\\cos x + (Dx^2 + Ex + F)\\sin x\\bigr]',
        explanation: 'Число $-2 + i$ не совпадает с $-3 \\pm 2i$, поэтому множитель $x^0 = 1$.',
      },
    ],
    answerMath:
      '\\text{(a),(b): } x e^{-3x}(Q_2\\cos 2x + R_2\\sin 2x); \\qquad \\text{(c): } e^{-2x}(Q_2\\cos x + R_2\\sin x)',
  },
  {
    id: 'undetermined-coeff-ex-13',
    source: 'diff eq 26 27 10sol .pdf, стр. 13 (суперпозиция)',
    problem: 'Найдите общее решение (принцип суперпозиции):',
    problemMath: "y'' - 3y' + 2y = 3e^{-x} - 10\\cos 3x",
    steps: [
      {
        title: 'Однородное уравнение и выбор $y_p$',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies y_h = C_1 e^{2x} + C_2 e^x',
        explanation: 'Ни $-1$, ни $\\pm 3i$ не являются корнями ($r = 0$ для обеих частей). Берём $y_p = Ae^{-x} + B\\cos 3x + C\\sin 3x$.',
      },
      {
        title: 'Подстановка и группировка',
        math: '6A e^{-x} + (-7B - 9C)\\cos 3x + (9B - 7C)\\sin 3x = 3e^{-x} - 10\\cos 3x',
        explanation: 'Решаем независимо для $e^{-x}$ и для пары $\\cos 3x, \\sin 3x$.',
      },
      {
        title: 'Нахождение $A, B, C$',
        math: 'A = \\frac{1}{2}, \\qquad \\begin{cases} -7B - 9C = -10 \\\\ 9B - 7C = 0 \\end{cases} \\implies B = \\frac{7}{13}, \\quad C = \\frac{9}{13}',
        explanation: 'Складываем $y_h$ и $y_p$.',
      },
    ],
    answerMath: 'y_g = C_1 e^{2x} + C_2 e^x + \\frac{1}{2}e^{-x} + \\frac{7}{13}\\cos 3x + \\frac{9}{13}\\sin 3x',
  },
  {
    id: 'undetermined-coeff-ex-14',
    source: 'diff eq 26 27 10sol .pdf, стр. 14 (суперпозиция)',
    problem: 'Найдите общее решение уравнения 3-го порядка:',
    problemMath: "y''' + y'' = 3e^x + 4x^2",
    steps: [
      {
        title: 'Однородное уравнение и выбор $y_p$',
        math: '\\lambda^3 + \\lambda^2 = \\lambda^2(\\lambda + 1) = 0 \\implies y_h = C_1 + C_2 x + C_3 e^{-x}',
        explanation: 'Для $3e^x$: $s=1$ не корень ($r=0$). Для $4x^2$: $s=0$ двукратный корень ($r=2$)! Значит $y_p = Ae^x + x^2(Bx^2 + Cx + D)$.',
      },
      {
        title: 'Часть $y_{p1} = Ae^x$',
        math: '(1 + 1)A e^x = 3e^x \\implies A = \\frac{3}{2} \\implies y_{p1} = \\frac{3}{2}e^x',
        explanation: 'Подставили $Ae^x$ в $y\'\'\' + y\'\' = 3e^x$.',
      },
      {
        title: 'Часть $y_{p2} = Bx^4 + Cx^3 + Dx^2$',
        math: 'y_{p2}\'\'\' + y_{p2}\'\' = 12B x^2 + (24B + 6C)x + (6C + 2D) = 4x^2',
        explanation: 'Отсюда $B = \\frac{1}{3}$, $24\\cdot\\frac{1}{3} + 6C = 0 \\implies C = -\\frac{4}{3}$, $6(-\\frac{4}{3}) + 2D = 0 \\implies D = 4$.',
      },
    ],
    answerMath:
      'y_g = C_1 + C_2 x + C_3 e^{-x} + \\frac{3}{2}e^x + \\frac{1}{3}x^4 - \\frac{4}{3}x^3 + 4x^2',
  },
  {
    id: 'undetermined-coeff-ex-15',
    source: 'diff eq 26 27 10sol .pdf, стр. 15 (двукратный резонанс r = 2)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' - 6y' + 9y = e^{3x}",
    steps: [
      {
        title: 'Однородное уравнение и резонанс $r = 2$',
        math: '(\\lambda - 3)^2 = 0 \\implies \\lambda_{1,2} = 3 \\implies y_h = (C_1 + C_2 x)e^{3x}',
        explanation: 'Число $s = 3$ — **двукратный** корень ($r = 2$), поэтому берём $y_p = A x^2 e^{3x}$.',
      },
      {
        title: 'Подстановка',
        math: "y_p' = A(2x + 3x^2)e^{3x}, \\quad y_p'' = A(2 + 12x + 9x^2)e^{3x} \\implies y_p'' - 6y_p' + 9y_p = 2A e^{3x}",
        explanation: 'Все члены с $x$ и $x^2$ сокращаются: $2A = 1 \\implies A = \\frac{1}{2}$.',
      },
    ],
    answerMath: 'y_g = (C_1 + C_2 x)e^{3x} + \\frac{1}{2}x^2 e^{3x}',
  },
  {
    id: 'undetermined-coeff-ex-16',
    source: 'diff eq 26 27 10sol .pdf, стр. 16 (составление анзаца)',
    problem: 'Запишите форму пробного частного решения $y_p$ для уравнения:',
    problemMath: '\\frac{d^2 y}{dx^2} - 3\\frac{dy}{dx} + 2y = 2x^2 + e^x + 2xe^x + 4e^{3x}',
    steps: [
      {
        title: 'Корни характеристического уравнения',
        math: '\\lambda^2 - 3\\lambda + 2 = (\\lambda - 2)(\\lambda - 1) = 0 \\implies \\lambda_1 = 2,\\; \\lambda_2 = 1',
        explanation: 'Объединяем $e^x + 2xe^x = (2x + 1)e^x$ в один блок Case (iii)!',
      },
      {
        title: 'Анзац для каждого из трёх слагаемых',
        math: 'y_p = x^0(Ax^2 + Bx + C) + x^1(Dx + E)e^x + x^0 F e^{3x}',
        explanation: 'Для $2x^2$: $0$ не корень ($r=0$). Для $(2x+1)e^x$: $s=1$ простой корень ($r=1$). Для $4e^{3x}$: $s=3$ не корень ($r=0$).',
      },
    ],
    answerMath: 'y_p(x) = (Ax^2 + Bx + C) + x(Dx + E)e^x + Fe^{3x}',
  },
];
