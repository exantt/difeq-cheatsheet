import type { WorkedExample } from '../../../../types/course';

export const homogeneousConstCoeffExamples: WorkedExample[] = [
  {
    id: 'hom-const-coeff-ex-1',
    source: 'diff eq 26 27 9 .pdf, стр. 5 (Example 11 — IVP)',
    problem: 'Решите задачу Коши (IVP):',
    problemMath: "y'' - 6y' + 13y = 0, \\quad y(0) = 0, \\quad y'(0) = 10",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^2 - 6r + 13 = 0 \\implies r = \\frac{6 \\pm \\sqrt{36 - 52}}{2} = 3 \\pm 2i',
        explanation: 'Получили комплексно-сопряжённые корни с $a = 3$ и $b = 2$.',
      },
      {
        title: 'Общее решение',
        math: 'y(x) = e^{3x}(c_1 \\cos 2x + c_2 \\sin 2x)',
        explanation: 'Записываем решение по формуле для комплексной пары.',
      },
      {
        title: 'Первое начальное условие $y(0) = 0$',
        math: 'y(0) = e^0(c_1 \\cdot 1 + c_2 \\cdot 0) = c_1 = 0 \\implies y(x) = c_2 e^{3x}\\sin 2x',
        explanation: 'Константа $c_1$ обнуляется.',
      },
      {
        title: "Второе начальное условие $y'(0) = 10$",
        math: "y'(x) = c_2 e^{3x}(3\\sin 2x + 2\\cos 2x) \\implies y'(0) = 2c_2 = 10 \\implies c_2 = 5",
        explanation: 'Дифференцируем $y(x)$ по правилу произведения и подставляем $x = 0$.',
      },
    ],
    answerMath: 'y(x) = 5e^{3x}\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-2',
    source: 'diff eq 26 27 9 .pdf, стр. 1 (Example 1)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' - 3y' - 4y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^2 - 3r - 4 = (r - 4)(r + 1) = 0 \\implies r_1 = 4,\\; r_2 = -1',
        explanation: 'Два различных действительных корня (Случай 1).',
      },
    ],
    answerMath: 'y_g = c_1 e^{4x} + c_2 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-3',
    source: 'diff eq 26 27 9 .pdf, стр. 2 (Example 2)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' + 2y' = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^2 + 2r = r(r + 2) = 0 \\implies r_1 = 0,\\; r_2 = -2',
        explanation: 'Не забывайте корень $r = 0$, дающий слагаемое $c_1 e^{0\\cdot x} = c_1$!',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{-2x}',
  },
  {
    id: 'hom-const-coeff-ex-4',
    source: 'diff eq 26 27 9 .pdf, стр. 2 (Example 3)',
    problem: 'Найдите общее решение уравнения 3-го порядка:',
    problemMath: '\\frac{d^3 y}{dx^3} - \\frac{d^2 y}{dx^2} - 2\\frac{dy}{dx} = 0',
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^3 - r^2 - 2r = r(r^2 - r - 2) = r(r - 2)(r + 1) = 0',
        explanation: 'Три различных действительных корня: $r_1 = 0$, $r_2 = 2$, $r_3 = -1$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 e^{2x} + c_3 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-5',
    source: 'diff eq 26 27 9 .pdf, стр. 2 (Example 4)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "2y'' - 7y' + 3y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: '2r^2 - 7r + 3 = (2r - 1)(r - 3) = 0 \\implies r_1 = \\frac{1}{2},\\; r_2 = 3',
        explanation: 'Два различных действительных корня.',
      },
    ],
    answerMath: 'y_g = c_1 e^{x/2} + c_2 e^{3x}',
  },
  {
    id: 'hom-const-coeff-ex-6',
    source: 'diff eq 26 27 9 .pdf, стр. 3 (Example 5)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' - 8y' + 16y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение (Случай 2 — кратный корень)',
        math: 'r^2 - 8r + 16 = (r - 4)^2 = 0 \\implies r_1 = r_2 = 4',
        explanation: 'Корень $r = 4$ имеет кратность $k = 2$, поэтому умножаем вторую константу на $x$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{4x}',
  },
  {
    id: 'hom-const-coeff-ex-7',
    source: 'diff eq 26 27 9 .pdf, стр. 3 (Example 6)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "9y'' - 12y' + 4y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: '9r^2 - 12r + 4 = (3r - 2)^2 = 0 \\implies r_1 = r_2 = \\frac{2}{3}',
        explanation: 'Двукратный корень $r = 2/3$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^{2x/3}',
  },
  {
    id: 'hom-const-coeff-ex-8',
    source: 'diff eq 26 27 9 .pdf, стр. 3 (Example 7 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: "y'' + 2y' + y = 0, \\qquad y(0) = 5, \\quad y'(0) = -3",
    steps: [
      {
        title: 'Характеристическое уравнение и общее решение',
        math: 'r^2 + 2r + 1 = (r + 1)^2 = 0 \\implies r_{1,2} = -1 \\implies y(x) = (c_1 + c_2 x)e^{-x}',
        explanation: 'Двукратный действительный корень $r = -1$.',
      },
      {
        title: 'Подстановка начальных условий',
        math: "y(0) = c_1 = 5; \\qquad y'(x) = (c_2 - c_1 - c_2 x)e^{-x} \\implies y'(0) = c_2 - c_1 = -3 \\implies c_2 = 2",
        explanation: 'Находим $c_1 = 5$ и $c_2 = 2$.',
      },
    ],
    answerMath: 'y(x) = (5 + 2x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-9',
    source: 'diff eq 26 27 9 .pdf, стр. 4 (Example 8)',
    problem: 'Найдите общее решение уравнения 4-го порядка:',
    problemMath: '\\frac{d^4 y}{dx^4} - 5\\frac{d^3 y}{dx^3} + 6\\frac{d^2 y}{dx^2} + 4\\frac{dy}{dx} - 8y = 0',
    steps: [
      {
        title: 'Разложение характеристического многочлена',
        math: 'r^4 - 5r^3 + 6r^2 + 4r - 8 = (r - 2)^3(r + 1) = 0',
        explanation: 'Проверяем $r = -1$: $1 + 5 + 6 - 4 - 8 = 0$. После деления получаем $r^3 - 6r^2 + 12r - 8 = (r - 2)^3$. Корни: $r = 2$ (кратности $3$) и $r = -1$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^{2x} + c_4 e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-10',
    source: 'diff eq 26 27 9 .pdf, стр. 4 (Example 9)',
    problem: 'Запишите общее решение ДУ с заданным характеристическим уравнением:',
    problemMath: '(r - 1)^2\\left(r + \\frac{1}{2}\\right)^2 = 0',
    steps: [
      {
        title: 'Чтение корней и кратностей',
        math: 'r_{1,2} = 1 \\; (k = 2), \\qquad r_{3,4} = -\\frac{1}{2} \\; (k = 2)',
        explanation: 'Две пары двукратных действительных корней.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x/2}',
  },
  {
    id: 'hom-const-coeff-ex-11',
    source: 'diff eq 26 27 9 .pdf, стр. 5 (Example 10)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y'' - 4y' + 5y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение (Случай 3 — комплексные корни)',
        math: 'r^2 - 4r + 5 = 0 \\implies r = \\frac{4 \\pm \\sqrt{16 - 20}}{2} = 2 \\pm i',
        explanation: 'Комплексная пара с $a = 2, b = 1$.',
      },
    ],
    answerMath: 'y_g = e^{2x}(c_1 \\cos x + c_2 \\sin x)',
  },
  {
    id: 'hom-const-coeff-ex-12',
    source: 'diff eq 26 27 9 .pdf, стр. 6 (Example 12 — IVP)',
    problem: 'Решите задачу Коши:',
    problemMath: '\\frac{d^2 y}{dx^2} - 6\\frac{dy}{dx} + 25y = 0, \\qquad y(0) = -3, \\quad y\'(0) = -1',
    steps: [
      {
        title: 'Характеристическое уравнение и общее решение',
        math: 'r^2 - 6r + 25 = 0 \\implies r = 3 \\pm 4i \\implies y(x) = e^{3x}(c_1 \\cos 4x + c_2 \\sin 4x)',
        explanation: 'Здесь $a = 3, b = 4$.',
      },
      {
        title: 'Применение начальных условий',
        math: "y(0) = c_1 = -3; \\qquad y'(0) = 3c_1 + 4c_2 = -1 \\implies -9 + 4c_2 = -1 \\implies c_2 = 2",
        explanation: 'Удобная формула: для $y = e^{ax}(c_1\\cos bx + c_2\\sin bx)$ всегда $y(0) = c_1$ и $y\'(0) = ac_1 + bc_2$.',
      },
    ],
    answerMath: 'y(x) = e^{3x}(-3\\cos 4x + 2\\sin 4x)',
  },
  {
    id: 'hom-const-coeff-ex-13',
    source: 'diff eq 26 27 9 .pdf, стр. 6 (Example 13)',
    problem: 'Найдите общее решение уравнения:',
    problemMath: "y''' - y = 0",
    steps: [
      {
        title: 'Разложение разности кубов',
        math: 'r^3 - 1 = (r - 1)(r^2 + r + 1) = 0 \\implies r_1 = 1, \\quad r_{2,3} = -\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i',
        explanation: 'Один действительный корень и одна комплексно-сопряжённая пара.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + e^{-x/2}\\left(c_2 \\cos\\frac{\\sqrt{3}}{2}x + c_3 \\sin\\frac{\\sqrt{3}}{2}x\\right)',
  },
  {
    id: 'hom-const-coeff-ex-14',
    source: 'diff eq 26 27 9 .pdf, стр. 7 (Example 14)',
    problem: 'Запишите общее решение по характеристическому уравнению:',
    problemMath: '(r - 2)(r + 1)^2(r^2 + 4) = 0',
    steps: [
      {
        title: 'Все 5 корней',
        math: 'r_1 = 2, \\quad r_{2,3} = -1 \\; (k=2), \\quad r_{4,5} = \\pm 2i',
        explanation: 'Собираем вклад от каждого множителя (уравнение 5-го порядка — 5 констант).',
      },
    ],
    answerMath: 'y_g = c_1 e^{2x} + (c_2 + c_3 x)e^{-x} + c_4 \\cos 2x + c_5 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-15',
    source: 'diff eq 26 27 9 .pdf, стр. 7 (Example 15)',
    problem: 'Найдите общее решение уравнения 5-го порядка:',
    problemMath: '9y^{(5)} - 6y^{(4)} + y\'\'\' = 0',
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^3(9r^2 - 6r + 1) = r^3(3r - 1)^2 = 0 \\implies r = 0 \\;(k=3), \\quad r = \\frac{1}{3} \\;(k=2)',
        explanation: 'Трёхкратный корень $0$ даёт многочлен $c_1 + c_2 x + c_3 x^2$.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + (c_4 + c_5 x)e^{x/3}',
  },
  {
    id: 'hom-const-coeff-ex-16',
    source: 'diff eq 26 27 9 .pdf, стр. 7 (Example 16)',
    problem: 'Найдите общее решение уравнения 4-го порядка:',
    problemMath: 'y^{(4)} + 3y\'\' - 4y = 0',
    steps: [
      {
        title: 'Биквадратное характеристическое уравнение',
        math: 'r^4 + 3r^2 - 4 = (r^2 - 1)(r^2 + 4) = 0 \\implies r = \\pm 1, \\quad r = \\pm 2i',
        explanation: 'Два действительных корня и одна чисто мнимая пара.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos 2x + c_4 \\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-17',
    source: 'diff eq 26 27 9 .pdf, стр. 8 (Example 1)',
    problem: 'Решите однородное уравнение:',
    problemMath: "y''' - 3y'' + 3y' - y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^3 - 3r^2 + 3r - 1 = (r - 1)^3 = 0 \\implies r_{1,2,3} = 1 \\;(k = 3)',
        explanation: 'Узнаём куб разности $(r - 1)^3$.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x + c_3 x^2)e^x',
  },
  {
    id: 'hom-const-coeff-ex-18',
    source: 'diff eq 26 27 9 .pdf, стр. 8 (Example 2)',
    problem: 'Решите однородное уравнение:',
    problemMath: "y''' - y'' + y' - y = 0",
    steps: [
      {
        title: 'Группировка в характеристическом уравнении',
        math: 'r^2(r - 1) + (r - 1) = (r - 1)(r^2 + 1) = 0 \\implies r = 1, \\quad r = \\pm i',
        explanation: 'Один действительный корень $1$ и комплексные корни $\\pm i$.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 \\cos x + c_3 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-19',
    source: 'diff eq 26 27 9 .pdf, стр. 9 (Example 1)',
    problem: 'Решите однородное уравнение 5-го порядка:',
    problemMath: "y^{(5)} - y''' - 4y' = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r(r^4 - r^2 - 4) = 0 \\implies r_1 = 0, \\quad r^2 = \\frac{1 \\pm \\sqrt{17}}{2}',
        explanation: 'Одно значение $r^2 > 0$ даёт пару действительных корней $\\pm\\alpha$, другое $r^2 < 0$ даёт чисто мнимую пару $\\pm i\\beta$.',
      },
      {
        title: 'Обозначение $\\alpha$ и $\\beta$',
        math: '\\alpha = \\sqrt{\\frac{\\sqrt{17} + 1}{2}}, \\qquad \\beta = \\sqrt{\\frac{\\sqrt{17} - 1}{2}}',
        explanation: 'Записываем общее решение с 5 константами.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 e^{\\alpha x} + c_3 e^{-\\alpha x} + c_4 \\cos(\\beta x) + c_5 \\sin(\\beta x), \\quad \\alpha,\\beta = \\sqrt{\\frac{\\sqrt{17}\\pm 1}{2}}',
  },
  {
    id: 'hom-const-coeff-ex-20',
    source: 'diff eq 26 27 9 .pdf, стр. 9 (Example 2)',
    problem: 'Решите однородное уравнение 4-го порядка:',
    problemMath: "y^{(4)} - 2y'' + y = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: '(r^2 - 1)^2 = (r - 1)^2(r + 1)^2 = 0 \\implies r_{1,2} = 1, \\quad r_{3,4} = -1',
        explanation: 'Два двукратных действительных корня.',
      },
    ],
    answerMath: 'y_g = (c_1 + c_2 x)e^x + (c_3 + c_4 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-21',
    source: 'diff eq 26 27 9 .pdf, стр. 9 (Example 3)',
    problem: 'Решите однородное уравнение 4-го порядка:',
    problemMath: 'y^{(4)} - y = 0',
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^4 - 1 = (r^2 - 1)(r^2 + 1) = 0 \\implies r = \\pm 1, \\quad r = \\pm i',
        explanation: 'Классическая четвёрка корней четвертой степени из единицы.',
      },
    ],
    answerMath: 'y_g = c_1 e^x + c_2 e^{-x} + c_3 \\cos x + c_4 \\sin x',
  },
  {
    id: 'hom-const-coeff-ex-22',
    source: 'diff eq 26 27 9 .pdf, стр. 10 (Example 1)',
    problem: 'Решите однородное уравнение 6-го порядка:',
    problemMath: "y^{(6)} + 8y^{(4)} + 16y'' = 0",
    steps: [
      {
        title: 'Характеристическое уравнение',
        math: 'r^2(r^4 + 8r^2 + 16) = r^2(r^2 + 4)^2 = 0',
        explanation: 'Корень $r = 0$ кратности $2$ и комплексно-сопряжённая пара $r = \\pm 2i$ кратности $2$.',
      },
    ],
    answerMath:
      'y_g = c_1 + c_2 x + (c_3 + c_4 x)\\cos 2x + (c_5 + c_6 x)\\sin 2x',
  },
  {
    id: 'hom-const-coeff-ex-23',
    source: 'diff eq 26 27 9 .pdf, стр. 10 (Example 2)',
    problem: 'Решите уравнение 5-го порядка:',
    problemMath: 'y^{(5)} = 0',
    steps: [
      {
        title: 'Пятикратный корень $r = 0$',
        math: 'r^5 = 0 \\implies r_{1,2,3,4,5} = 0 \\;(k = 5)',
        explanation: 'То же самое получится и при пятикратном прямом интегрировании.',
      },
    ],
    answerMath: 'y_g = c_1 + c_2 x + c_3 x^2 + c_4 x^3 + c_5 x^4',
  },
  {
    id: 'hom-const-coeff-ex-24',
    source: 'diff eq 26 27 9 .pdf, стр. 10 (Example 3)',
    problem: 'Решите однородное уравнение 5-го порядка:',
    problemMath: "y^{(5)} + 5y^{(4)} - 2y''' - 10y'' + y' + 5y = 0",
    steps: [
      {
        title: 'Группировка попарно',
        math: 'r^4(r + 5) - 2r^2(r + 5) + (r + 5) = (r + 5)(r^4 - 2r^2 + 1) = (r + 5)(r - 1)^2(r + 1)^2 = 0',
        explanation: 'Корни: $r = -5$ (простой), $r = 1$ (кратности $2$), $r = -1$ (кратности $2$).',
      },
    ],
    answerMath: 'y_g = c_1 e^{-5x} + (c_2 + c_3 x)e^x + (c_4 + c_5 x)e^{-x}',
  },
  {
    id: 'hom-const-coeff-ex-25',
    source: 'diff eq 26 27 9 .pdf, стр. 11 (IVP)',
    problem: 'Решите задачу Коши 4-го порядка:',
    problemMath:
      "y^{(4)} - 3y''' + 3y'' - y' = 0, \\quad y(0)=0,\\; y'(0)=0,\\; y''(0)=1,\\; y'''(0)=1",
    steps: [
      {
        title: 'Характеристическое уравнение и общее решение',
        math: 'r(r - 1)^3 = 0 \\implies y(x) = c_1 + (c_2 + c_3 x + c_4 x^2)e^x',
        explanation: 'Корень $r = 0$ простой, $r = 1$ трёхкратный.',
      },
      {
        title: 'Вычисление производных при $x = 0$',
        math: "\\begin{cases} y(0) = c_1 + c_2 = 0 \\\\ y'(0) = c_2 + c_3 = 0 \\\\ y''(0) = c_2 + 2c_3 + 2c_4 = 1 \\\\ y'''(0) = c_2 + 3c_3 + 6c_4 = 1 \\end{cases}",
        explanation: 'Вычитаем 3-е уравнение из 4-го: $c_3 + 4c_4 = 0 \\Rightarrow c_3 = -4c_4$. Из 2-го: $c_2 = -c_3 = 4c_4$.',
      },
      {
        title: 'Решение системы констант',
        math: '4c_4 - 8c_4 + 2c_4 = -2c_4 = 1 \\implies c_4 = -\\frac{1}{2},\\; c_3 = 2,\\; c_2 = -2,\\; c_1 = 2',
        explanation: 'Проверка: $y(0)=0$, $y\'(0)=0$, $y\'\'(0)=1$, $y\'\'\'(0)=1$ — все 4 условия выполнены!',
      },
    ],
    answerMath: 'y(x) = 2 + \\left(-2 + 2x - \\frac{1}{2}x^2\\right)e^x',
  },
];
