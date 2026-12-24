import type { WorkedExample } from '../../../../types/course';

export const laplaceBasicsExamples: WorkedExample[] = [
  {
    id: 'laplace-basics-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, стр. 19 (Example 1)',
    problem: 'Вычислите обратное преобразование Лапласа (выделение полного квадрата):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s + 4}{s^2 + 4s + 8}\\right\\}',
    steps: [
      {
        title: 'Выделение полного квадрата в знаменателе',
        math: 's^2 + 4s + 8 = (s + 2)^2 + 4 = (s + 2)^2 + 2^2',
        explanation: 'Видим сдвиг $a = -2$ и частоту $b = 2$ (корни знаменателя комплексные).',
      },
      {
        title: 'Разбиение числителя под формулы косинуса и синуса',
        math: '\\frac{s + 4}{(s + 2)^2 + 2^2} = \\frac{(s + 2) + 2}{(s + 2)^2 + 2^2} = \\frac{s + 2}{(s + 2)^2 + 2^2} + \\frac{2}{(s + 2)^2 + 2^2}',
        explanation: 'Представляем $s + 4 = (s + 2) + 2$, чтобы сразу увидеть табличные дроби.',
      },
      {
        title: 'Обратное преобразование по таблице',
        math: 'e^{-2t}\\cos 2t + e^{-2t}\\sin 2t = e^{-2t}(\\cos 2t + \\sin 2t)',
        explanation: 'Применяем формулы $\\mathcal{L}^{-1}\\{\\frac{s-a}{(s-a)^2+b^2}\\}$ и $\\mathcal{L}^{-1}\\{\\frac{b}{(s-a)^2+b^2}\\}$ при $a = -2, b = 2$.',
      },
    ],
    answerMath: 'e^{-2t}(\\cos 2t + \\sin 2t)',
  },
  {
    id: 'laplace-basics-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, стр. 2 (по определению)',
    problem: 'Вычислите по определению преобразование Лапласа функции $f(t) = 1$ ($t > 0$):',
    problemMath: '\\mathcal{L}\\{1\\} = \\int_0^\\infty e^{-st}\\cdot 1\\,dt',
    steps: [
      {
        title: 'Вычисление несобственного интеграла ($s > 0$)',
        math: '\\lim_{b\\to\\infty}\\left[-\\frac{e^{-st}}{s}\\right]_0^b = \\lim_{b\\to\\infty}\\left(-\\frac{e^{-sb}}{s} + \\frac{1}{s}\\right) = \\frac{1}{s}',
        explanation: 'При $s > 0$ экспонента $e^{-sb} \\to 0$.',
      },
    ],
    answerMath: '\\mathcal{L}\\{1\\} = \\frac{1}{s} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, стр. 3 (Example 1 — по определению)',
    problem: 'Вычислите по определению преобразование Лапласа функции $f(t) = t$ ($t > 0$):',
    problemMath: '\\mathcal{L}\\{t\\} = \\int_0^\\infty t e^{-st}\\,dt',
    steps: [
      {
        title: 'Интегрирование по частям ($s > 0$)',
        math: '\\left[-\\frac{t e^{-st}}{s}\\right]_0^\\infty + \\frac{1}{s}\\int_0^\\infty e^{-st}\\,dt = 0 + \\frac{1}{s}\\cdot\\frac{1}{s} = \\frac{1}{s^2}',
        explanation: 'При $s > 0$ граничный член $t e^{-st} \\to 0$ на бесконечности.',
      },
    ],
    answerMath: '\\mathcal{L}\\{t\\} = \\frac{1}{s^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, стр. 3 (Example 2 — по определению)',
    problem: 'Вычислите по определению преобразование Лапласа функции $f(t) = e^{at}$ ($t > 0$):',
    problemMath: '\\mathcal{L}\\{e^{at}\\} = \\int_0^\\infty e^{-st} e^{at}\\,dt',
    steps: [
      {
        title: 'Объединение экспонент и интегрирование ($s > a$)',
        math: '\\int_0^\\infty e^{-(s-a)t}\\,dt = \\lim_{b\\to\\infty}\\left[\\frac{e^{-(s-a)t}}{-(s-a)}\\right]_0^b = \\frac{1}{s - a}',
        explanation: 'Интеграл сходится при $s - a > 0$, то есть $s > a$.',
      },
    ],
    answerMath: '\\mathcal{L}\\{e^{at}\\} = \\frac{1}{s - a} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, стр. 5 (Example 1)',
    problem: 'Вычислите по таблице и линейности:',
    problemMath: '\\mathcal{L}\\{3t^2 + 5\\cos(4t)\\}',
    steps: [
      {
        title: 'Применение линейности',
        math: '3\\cdot\\frac{2!}{s^3} + 5\\cdot\\frac{s}{s^2 + 4^2} = \\frac{6}{s^3} + \\frac{5s}{s^2 + 16}',
        explanation: 'Выносим константы и берём табличные образы ($s > 0$).',
      },
    ],
    answerMath: '\\frac{6}{s^3} + \\frac{5s}{s^2 + 16} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, стр. 5 (Example 2)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{3e^{5t} + 2\\cos(2t)\\}',
    steps: [
      {
        title: 'Табличное преобразование',
        math: '3\\cdot\\frac{1}{s - 5} + 2\\cdot\\frac{s}{s^2 + 4}',
        explanation: 'Область сходимости: $s > 5$ (пересечение $s > 5$ и $s > 0$).',
      },
    ],
    answerMath: '\\frac{3}{s - 5} + \\frac{2s}{s^2 + 4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, стр. 5 (Example 3)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{5 + e^t + 3\\cos t\\}',
    steps: [
      {
        title: 'Линейность и таблица',
        math: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1}',
        explanation: 'Применяем таблицу почленно ($s > 1$).',
      },
    ],
    answerMath: '\\frac{5}{s} + \\frac{1}{s - 1} + \\frac{3s}{s^2 + 1} \\quad (s > 1)',
  },
  {
    id: 'laplace-basics-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, стр. 6 (Example 1)',
    problem: 'Вычислите преобразование с помощью первой теоремы сдвига ($n \\in \\mathbb{N}$):',
    problemMath: '\\mathcal{L}\\{x^{n-1} e^{ax}\\}',
    steps: [
      {
        title: 'Сдвиг $s \\to s - a$',
        math: '\\mathcal{L}\\{x^{n-1}\\} = \\frac{(n - 1)!}{s^n} \\xrightarrow{\\;s \\to s - a\\;} \\frac{(n - 1)!}{(s - a)^n}',
        explanation: 'Используем свойство $\\mathcal{L}\\{e^{ax}f(x)\\} = F(s - a)$ ($s > a$).',
      },
    ],
    answerMath: '\\frac{(n - 1)!}{(s - a)^n} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-9',
    source: 'diff eq 26 27 14 (1).pdf, стр. 6 (Example 2)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{x^3 e^{5x}\\}',
    steps: [
      {
        title: 'Сдвиг $s \\to s - 5$',
        math: '\\mathcal{L}\\{x^3\\} = \\frac{3!}{s^4} = \\frac{6}{s^4} \\implies \\mathcal{L}\\{x^3 e^{5x}\\} = \\frac{6}{(s - 5)^4}',
        explanation: 'Частный случай формулы при $n = 4, a = 5$ ($s > 5$).',
      },
    ],
    answerMath: '\\frac{6}{(s - 5)^4} \\quad (s > 5)',
  },
  {
    id: 'laplace-basics-ex-10',
    source: 'diff eq 26 27 14 (1).pdf, стр. 6 (Example 3)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{e^{-x}\\cos(2x)\\}',
    steps: [
      {
        title: 'Сдвиг $s \\to s + 1$',
        math: '\\mathcal{L}\\{\\cos 2x\\} = \\frac{s}{s^2 + 4} \\xrightarrow{\\;s \\to s + 1\\;} \\frac{s + 1}{(s + 1)^2 + 4}',
        explanation: 'Умножение на $e^{-x}$ ($a = -1$) заменяет $s$ на $s - (-1) = s + 1$.',
      },
    ],
    answerMath: '\\frac{s + 1}{(s + 1)^2 + 4} \\quad (s > -1)',
  },
  {
    id: 'laplace-basics-ex-11',
    source: 'diff eq 26 27 14 (1).pdf, стр. 7 (Example 1)',
    problem: 'Вычислите с помощью дифференцирования образа по $s$:',
    problemMath: '\\mathcal{L}\\{x^3 \\cos x\\}',
    steps: [
      {
        title: 'Свойство $\\mathcal{L}\\{x^3 f(x)\\} = (-1)^3 F\'\'\'(s)$',
        math: "F(s) = \\frac{s}{s^2 + 1}, \\qquad F'(s) = \\frac{1 - s^2}{(s^2 + 1)^2}",
        explanation: 'Первая производная по правилу частного.',
      },
      {
        title: 'Вторая производная $F\'\'(s)$',
        math: "F''(s) = \\frac{2s(s^2 - 3)}{(s^2 + 1)^3}",
        explanation: 'Упрощаем числитель: $-2s(s^2+1) - 4s(1-s^2) = 2s^3 - 6s$.',
      },
      {
        title: 'Третья производная и знак минус',
        math: "F'''(s) = \\frac{-6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\implies -F'''(s) = \\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4}",
        explanation: 'Проверка: $\\frac{d}{ds}[2s^3-6s](s^2+1) - 6s(2s^3-6s) = (6s^2-6)(s^2+1) - 12s^4 + 36s^2 = -6s^4 + 36s^2 - 6 = -6(s^4 - 6s^2 + 1)$.',
      },
    ],
    answerMath: '\\frac{6(s^4 - 6s^2 + 1)}{(s^2 + 1)^4} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-12',
    source: 'diff eq 26 27 14 (1).pdf, стр. 7 (Example 2)',
    problem: 'Вычислите с помощью дифференцирования образа по $s$:',
    problemMath: '\\mathcal{L}\\{x^3 e^{ax}\\}',
    steps: [
      {
        title: 'Трёхкратное дифференцирование $F(s) = (s - a)^{-1}$',
        math: '(-1)^3 \\frac{d^3}{ds^3}(s - a)^{-1} = -\\bigl[(-1)(-2)(-3)(s - a)^{-4}\\bigr] = \\frac{6}{(s - a)^4}',
        explanation: 'Знаки $(-1)^3 \\cdot (-1)^3 = +1$ дают плюс ($s > a$).',
      },
    ],
    answerMath: '\\frac{6}{(s - a)^4} \\quad (s > a)',
  },
  {
    id: 'laplace-basics-ex-13',
    source: 'diff eq 26 27 14 (1).pdf, стр. 8 (Example 1)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{4\\cos(4t) - 9\\sin(4t) + 2\\cos(10t)\\}',
    steps: [
      {
        title: 'Почленное применение таблицы',
        math: '4\\cdot\\frac{s}{s^2 + 16} - 9\\cdot\\frac{4}{s^2 + 16} + 2\\cdot\\frac{s}{s^2 + 100} = \\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100}',
        explanation: 'Объединяем первые две дроби с одинаковым знаменателем $s^2 + 16$.',
      },
    ],
    answerMath: '\\frac{4s - 36}{s^2 + 16} + \\frac{2s}{s^2 + 100} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-14',
    source: 'diff eq 26 27 14 (1).pdf, стр. 8 (Example 2)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{e^{3t} + \\cos(6t) - e^{3t}\\cos(6t)\\}',
    steps: [
      {
        title: 'Применение таблицы и сдвига $s \\to s - 3$',
        math: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36}',
        explanation: 'Область сходимости: $s > 3$.',
      },
    ],
    answerMath: '\\frac{1}{s - 3} + \\frac{s}{s^2 + 36} - \\frac{s - 3}{(s - 3)^2 + 36} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-15',
    source: 'diff eq 26 27 14 (1).pdf, стр. 9 (Example 1)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{6e^{-5t} + e^{3t} + 5t^3 - 9\\}',
    steps: [
      {
        title: 'Почленное применение таблицы',
        math: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + 5\\cdot\\frac{3!}{s^4} - \\frac{9}{s} = \\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s}',
        explanation: 'Наиболее жёсткое условие сходимости: $s > 3$.',
      },
    ],
    answerMath: '\\frac{6}{s + 5} + \\frac{1}{s - 3} + \\frac{30}{s^4} - \\frac{9}{s} \\quad (s > 3)',
  },
  {
    id: 'laplace-basics-ex-16',
    source: 'diff eq 26 27 14 (1).pdf, стр. 9 (Example 2)',
    problem: 'Вычислите преобразование Лапласа (понижение степени $\\sin^2 x$):',
    problemMath: '\\mathcal{L}\\{e^{7x}\\sin^2 x\\}',
    steps: [
      {
        title: 'Формула понижения степени',
        math: '\\sin^2 x = \\frac{1 - \\cos 2x}{2} \\implies \\mathcal{L}\\{\\sin^2 x\\} = \\frac{1}{2}\\left(\\frac{1}{s} - \\frac{s}{s^2 + 4}\\right) = \\frac{2}{s(s^2 + 4)}',
        explanation: 'Затем применяем сдвиг $s \\to s - 7$.',
      },
    ],
    answerMath: '\\frac{2}{(s - 7)\\bigl((s - 7)^2 + 4\\bigr)} \\quad (s > 7)',
  },
  {
    id: 'laplace-basics-ex-17',
    source: 'diff eq 26 27 14 (1).pdf, стр. 9 (Example 3)',
    problem: 'Вычислите преобразование Лапласа:',
    problemMath: '\\mathcal{L}\\{e^{2x}(3\\sin 4x - 4\\cos 4x)\\}',
    steps: [
      {
        title: 'Образ скобки и сдвиг $s \\to s - 2$',
        math: '3\\cdot\\frac{4}{(s-2)^2 + 16} - 4\\cdot\\frac{s - 2}{(s-2)^2 + 16} = \\frac{12 - 4s + 8}{(s-2)^2 + 16} = \\frac{20 - 4s}{(s - 2)^2 + 16}',
        explanation: 'Область сходимости: $s > 2$.',
      },
    ],
    answerMath: '\\frac{20 - 4s}{(s - 2)^2 + 16} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-18',
    source: 'diff eq 26 27 14 (1).pdf, стр. 10',
    problem: 'Вычислите с помощью дифференцирования образа по $s$:',
    problemMath: '\\mathcal{L}\\{x(3\\sin 2x - 2\\cos 2x)\\}',
    steps: [
      {
        title: 'Образ скобки $F(s)$',
        math: 'F(s) = \\frac{6}{s^2 + 4} - \\frac{2s}{s^2 + 4} = \\frac{6 - 2s}{s^2 + 4}',
        explanation: 'Применяем $\\mathcal{L}\\{x f(x)\\} = -F\'(s)$.',
      },
      {
        title: 'Вычисление $-F\'(s)$',
        math: "-F'(s) = -\\frac{-2(s^2 + 4) - (6 - 2s)(2s)}{(s^2 + 4)^2} = \\frac{2s^2 + 8 + 12s - 4s^2}{(s^2 + 4)^2} = \\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2}",
        explanation: 'Привели подобные слагаемые в числителе ($s > 0$).',
      },
    ],
    answerMath: '\\frac{-2s^2 + 12s + 8}{(s^2 + 4)^2} \\quad (s > 0)',
  },
  {
    id: 'laplace-basics-ex-19',
    source: 'diff eq 26 27 14 (1).pdf, стр. 11',
    problem: 'Вычислите преобразование (сдвиг + дифференцирование по $s$):',
    problemMath: '\\mathcal{L}\\{t \\cdot e^{2t} \\cdot \\cos 7t\\}',
    steps: [
      {
        title: 'Умножение $\\cos 7t$ на $t$',
        math: "\\mathcal{L}\\{t\\cos 7t\\} = -\\frac{d}{ds}\\!\\left(\\frac{s}{s^2 + 49}\\right) = -\\frac{(s^2 + 49) - 2s^2}{(s^2 + 49)^2} = \\frac{s^2 - 49}{(s^2 + 49)^2}",
        explanation: 'Сначала обрабатываем множитель $t$.',
      },
      {
        title: 'Сдвиг $s \\to s - 2$ (от множителя $e^{2t}$)',
        math: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} = \\frac{s^2 - 4s - 45}{(s^2 - 4s + 53)^2}',
        explanation: 'Область сходимости: $s > 2$.',
      },
    ],
    answerMath: '\\frac{(s - 2)^2 - 49}{\\bigl((s - 2)^2 + 49\\bigr)^2} \\quad (s > 2)',
  },
  {
    id: 'laplace-basics-ex-20',
    source: 'diff eq 26 27 14 (1).pdf, стр. 13 (4 базовых примера)',
    problem: 'Вычислите четыре базовых обратных преобразования Лапласа:',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+1}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^2+9}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{2}{s^3}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{s^4}\\right\\}',
    steps: [
      {
        title: 'Прямое чтение по таблице',
        math: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{3}{3!}t^3 = \\frac{1}{2}t^3',
        explanation: 'В последней дроби домножаем и делим на $3! = 6$, чтобы совпало с $\\frac{3!}{s^4}$.',
      },
    ],
    answerMath: 'e^{-t}; \\qquad \\sin 3t; \\qquad t^2; \\qquad \\frac{1}{2}t^3',
  },
  {
    id: 'laplace-basics-ex-21',
    source: 'diff eq 26 27 14 (1).pdf, стр. 14 (Example 1)',
    problem: 'Базовые обратные преобразования со сдвигом (переменная $x$):',
    problemMath:
      '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s+4}\\right\\}, \\quad \\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{(s+4)^2}\\right\\}',
    steps: [
      {
        title: 'Таблица и сдвиг $s \\to s + 4$',
        math: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
        explanation: 'Все четыре результата приведены прямо на слайде 14.',
      },
    ],
    answerMath: '1; \\qquad x; \\qquad e^{-4x}; \\qquad x e^{-4x}',
  },
  {
    id: 'laplace-basics-ex-22',
    source: 'diff eq 26 27 14 (1).pdf, стр. 14 (Example 2)',
    problem: 'Вычислите обратное преобразование:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3}{(s - 5)^3}\\right\\}',
    steps: [
      {
        title: 'Подгонка под $\\frac{2!}{(s - 5)^3}$',
        math: '\\frac{3}{2!}\\,\\mathcal{L}^{-1}\\!\\left\\{\\frac{2!}{(s - 5)^3}\\right\\} = \\frac{3}{2} t^2 e^{5t}',
        explanation: 'Используем формулу $\\mathcal{L}\\{t^n e^{at}\\} = \\frac{n!}{(s-a)^{n+1}}$ при $n = 2, a = 5$.',
      },
    ],
    answerMath: '\\frac{3}{2} t^2 e^{5t}',
  },
  {
    id: 'laplace-basics-ex-23',
    source: 'diff eq 26 27 14 (1).pdf, стр. 14 (Example 3)',
    problem: 'Вычислите обратное преобразование:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{3s}{(s + 1)^4}\\right\\}',
    steps: [
      {
        title: 'Выделение $(s + 1)$ в числителе',
        math: '\\frac{3s}{(s + 1)^4} = \\frac{3(s + 1) - 3}{(s + 1)^4} = \\frac{3}{(s + 1)^3} - \\frac{3}{(s + 1)^4}',
        explanation: 'Применяем табличную формулу к обеим дробям ($a = -1$).',
      },
      {
        title: 'Обратное преобразование',
        math: '3\\cdot\\frac{t^2}{2!}e^{-t} - 3\\cdot\\frac{t^3}{3!}e^{-t} = \\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
        explanation: 'Упрощаем коэффициенты: $3/2$ и $3/6 = 1/2$.',
      },
    ],
    answerMath: '\\left(\\frac{3}{2}t^2 - \\frac{1}{2}t^3\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-24',
    source: 'diff eq 26 27 14 (1).pdf, стр. 15 (пункты a, b, c)',
    problem: 'Найдите обратные преобразования для трёх функций:',
    problemMath:
      '\\text{(a) } \\frac{6}{s} - \\frac{1}{s-8} + \\frac{4}{s-3}; \\quad \\text{(b) } \\frac{19}{s+2} - \\frac{1}{3s-5} + \\frac{7}{s^5}; \\quad \\text{(c) } \\frac{6s}{s^2+25} + \\frac{3}{s^2+25}',
    steps: [
      {
        title: 'Пункт (a)',
        math: '6 - e^{8t} + 4e^{3t}',
        explanation: 'Каждое слагаемое сразу есть в таблице.',
      },
      {
        title: 'Пункт (b)',
        math: '19e^{-2t} - \\frac{1}{3}\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s - 5/3}\\right\\} + \\frac{7}{4!}t^4 = 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4',
        explanation: 'Важно вынести коэффициент $3$ из знаменателя $3s - 5 = 3(s - 5/3)$!',
      },
      {
        title: 'Пункт (c)',
        math: '6\\cos 5t + \\frac{3}{5}\\cdot\\frac{5}{s^2 + 25} \\longrightarrow 6\\cos 5t + \\frac{3}{5}\\sin 5t',
        explanation: 'Во втором слагаемом подгоняем числитель под $b = 5$.',
      },
    ],
    answerMath:
      '\\text{(a) } 6 - e^{8t} + 4e^{3t}; \\quad \\text{(b) } 19e^{-2t} - \\frac{1}{3}e^{5t/3} + \\frac{7}{24}t^4; \\quad \\text{(c) } 6\\cos 5t + \\frac{3}{5}\\sin 5t',
  },
  {
    id: 'laplace-basics-ex-25',
    source: 'diff eq 26 27 14 (1).pdf, стр. 16 (Example 1)',
    problem: 'Вычислите обратное преобразование (выделение полного квадрата):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 + 6s + 13}\\right\\}',
    steps: [
      {
        title: 'Полный квадрат и подгонка числителя под $b = 2$',
        math: '\\frac{1}{(s + 3)^2 + 4} = \\frac{1}{2}\\cdot\\frac{2}{(s + 3)^2 + 2^2} \\longrightarrow \\frac{1}{2}e^{-3t}\\sin 2t',
        explanation: 'Сдвиг $a = -3$, частота $b = 2$.',
      },
    ],
    answerMath: '\\frac{1}{2}e^{-3t}\\sin 2t',
  },
  {
    id: 'laplace-basics-ex-26',
    source: 'diff eq 26 27 14 (1).pdf, стр. 16 (Example 2 — Partial Fractions)',
    problem: 'Вычислите обратное преобразование методом простейших дробей:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Разложение на простейшие дроби',
        math: '\\frac{1}{s(s^2 + 1)} = \\frac{1}{s} - \\frac{s}{s^2 + 1}',
        explanation: 'Проверка: $\\frac{(s^2 + 1) - s^2}{s(s^2 + 1)} = \\frac{1}{s(s^2 + 1)}$.',
      },
      {
        title: 'Обратное преобразование',
        math: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s}\\right\\} - \\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{s^2 + 1}\\right\\} = 1 - \\cos t',
        explanation: 'Обе дроби табличные.',
      },
    ],
    answerMath: '1 - \\cos t',
  },
  {
    id: 'laplace-basics-ex-27',
    source: 'diff eq 26 27 14 (1).pdf, стр. 17 (Example 1 — Partial Fractions)',
    problem: 'Вычислите обратное преобразование методом простейших дробей:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: 'Разложение на простейшие дроби',
        math: '\\frac{1}{s(s - 2)} = -\\frac{1/2}{s} + \\frac{1/2}{s - 2}',
        explanation: 'При $s=0 \\Rightarrow A = -1/2$; при $s=2 \\Rightarrow B = 1/2$.',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-28',
    source: 'diff eq 26 27 14 (1).pdf, стр. 17 (Example 2 — Partial Fractions)',
    problem: 'Вычислите обратное преобразование:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 + 3s + 2}\\right]',
    steps: [
      {
        title: 'Разложение знаменателя и дроби',
        math: '\\frac{1}{(s + 1)(s + 2)} = \\frac{1}{s + 1} - \\frac{1}{s + 2}',
        explanation: 'Обратное преобразование каждого слагаемого даёт экспоненты.',
      },
    ],
    answerMath: 'e^{-t} - e^{-2t}',
  },
  {
    id: 'laplace-basics-ex-29',
    source: 'diff eq 26 27 14 (1).pdf, стр. 18 (Example 1 — Partial Fractions)',
    problem: 'Вычислите обратное преобразование:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{s^2 - 2s + 3}{s^3 + 3s^2}\\right]',
    steps: [
      {
        title: 'Разложение на простейшие дроби',
        math: '\\frac{s^2 - 2s + 3}{s^2(s + 3)} = \\frac{A}{s} + \\frac{B}{s^2} + \\frac{C}{s + 3} = -\\frac{1}{s} + \\frac{1}{s^2} + \\frac{2}{s + 3}',
        explanation: 'Из $s^2-2s+3 = As(s+3)+B(s+3)+Cs^2$: $s=0 \\Rightarrow B=1$; $s=-3 \\Rightarrow C=2$; при $s^2$: $A+C=1 \\Rightarrow A=-1$.',
      },
    ],
    answerMath: '-1 + t + 2e^{-3t}',
  },
  {
    id: 'laplace-basics-ex-30',
    source: 'diff eq 26 27 14 (1).pdf, стр. 18 (Example 2)',
    problem: 'Вычислите обратное преобразование:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{s}{(s + 1)^5}\\right\\}',
    steps: [
      {
        title: 'Выделение $(s + 1)$ в числителе',
        math: '\\frac{s}{(s + 1)^5} = \\frac{(s + 1) - 1}{(s + 1)^5} = \\frac{1}{(s + 1)^4} - \\frac{1}{(s + 1)^5}',
        explanation: 'Применяем $\\mathcal{L}^{-1}\\{\\frac{1}{(s+1)^{n+1}}\\} = \\frac{t^n}{n!}e^{-t}$ при $n=3$ и $n=4$.',
      },
    ],
    answerMath: '\\left(\\frac{t^3}{6} - \\frac{t^4}{24}\\right)e^{-t}',
  },
  {
    id: 'laplace-basics-ex-31',
    source: 'diff eq 26 27 14 (1).pdf, стр. 19 (Example 2)',
    problem: 'Вычислите обратное преобразование (выделение полного квадрата):',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2 - 2s + 9}\\right\\}',
    steps: [
      {
        title: 'Полный квадрат',
        math: 's^2 - 2s + 9 = (s - 1)^2 + 8 = (s - 1)^2 + (2\\sqrt{2})^2',
        explanation: 'Сдвиг $a = 1$, частота $b = 2\\sqrt{2}$. Домножаем и делим на $2\\sqrt{2}$.',
      },
    ],
    answerMath: '\\frac{1}{2\\sqrt{2}} e^t \\sin\\!\\left(2\\sqrt{2}\\,t\\right)',
  },
  {
    id: 'laplace-basics-ex-32',
    source: 'diff eq 26 27 14 (1).pdf, стр. 21 (Convolution Theorem)',
    problem: 'Вычислите с помощью **теоремы о свёртке**:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left[\\frac{1}{s^2 - 2s}\\right]',
    steps: [
      {
        title: 'Разбиение на произведение $F(s)G(s)$',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{s - 2} \\Rightarrow g(t) = e^{2t}',
        explanation: 'Применяем свёртку $(f * g)(t) = \\int_0^t f(t - \\tau)g(\\tau)\\,d\\tau$.',
      },
      {
        title: 'Вычисление интеграла свёртки',
        math: '\\int_0^t 1 \\cdot e^{2\\tau}\\,d\\tau = \\left[\\frac{e^{2\\tau}}{2}\\right]_0^t = \\frac{1}{2}(e^{2t} - 1)',
        explanation: 'Ответ полностью совпадает с разложением на простейшие дроби (стр. 17)!',
      },
    ],
    answerMath: '\\frac{1}{2}(e^{2t} - 1)',
  },
  {
    id: 'laplace-basics-ex-33',
    source: 'diff eq 26 27 14 (1).pdf, стр. 22 (Convolution Theorem)',
    problem: 'Вычислите с помощью теоремы о свёртке:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s(s^2 + 2s + 2)}\\right\\}',
    steps: [
      {
        title: 'Оригиналы множителей',
        math: 'F(s) = \\frac{1}{s} \\Rightarrow f(t) = 1, \\qquad G(s) = \\frac{1}{(s+1)^2 + 1} \\Rightarrow g(t) = e^{-t}\\sin t',
        explanation: 'Свёртка с единицей — это просто интеграл от $0$ до $t$!',
      },
      {
        title: 'Вычисление интеграла',
        math: '\\int_0^t e^{-\\tau}\\sin\\tau\\,d\\tau = \\left[-\\frac{e^{-\\tau}(\\sin\\tau + \\cos\\tau)}{2}\\right]_0^t = \\frac{1}{2} - \\frac{1}{2}e^{-t}(\\sin t + \\cos t)',
        explanation: 'Продифференцируйте первообразную, чтобы убедиться: $-\\frac{1}{2}[ -e^{-\\tau}(\\sin\\tau+\\cos\\tau) + e^{-\\tau}(\\cos\\tau-\\sin\\tau) ] = e^{-\\tau}\\sin\\tau$.',
      },
    ],
    answerMath: '\\frac{1}{2} - \\frac{1}{2}e^{-t}(\\cos t + \\sin t)',
  },
  {
    id: 'laplace-basics-ex-34',
    source: 'diff eq 26 27 14 (1).pdf, стр. 23 (Convolution Theorem)',
    problem: 'Вычислите с помощью теоремы о свёртке:',
    problemMath: '\\mathcal{L}^{-1}\\!\\left\\{\\frac{1}{s^2(s^2 + 1)}\\right\\}',
    steps: [
      {
        title: 'Оригиналы множителей',
        math: 'F(s) = \\frac{1}{s^2} \\Rightarrow f(t) = t, \\qquad G(s) = \\frac{1}{s^2 + 1} \\Rightarrow g(t) = \\sin t',
        explanation: 'Записываем свёртку: $(f * g)(t) = \\int_0^t (t - \\tau)\\sin\\tau\\,d\\tau$.',
      },
      {
        title: 'Интегрирование по частям',
        math: '\\bigl[-(t - \\tau)\\cos\\tau\\bigr]_0^t - \\int_0^t \\cos\\tau\\,d\\tau = t - \\bigl[\\sin\\tau\\bigr]_0^t = t - \\sin t',
        explanation: 'Берём $u = t - \\tau$, $dv = \\sin\\tau\\,d\\tau \\Rightarrow v = -\\cos\\tau$.',
      },
    ],
    answerMath: 't - \\sin t',
  },
];

export const laplaceOdeSystemsExamples: WorkedExample[] = [
  {
    id: 'laplace-ode-ex-1',
    source: 'diff eq 26 27 14 (1).pdf, стр. 28',
    problem: 'Решите задачу Коши с помощью преобразования Лапласа:',
    problemMath: "y'' - 6y' + 5y = 3e^{2t}, \\qquad y(0) = 2, \\quad y'(0) = 3",
    steps: [
      {
        title: 'Применение $\\mathcal{L}$ к обеим частям',
        math: '\\bigl(s^2 Y - 2s - 3\\bigr) - 6\\bigl(sY - 2\\bigr) + 5Y = \\frac{3}{s - 2}',
        explanation: "Сразу подставляем $y(0) = 2$ и $y'(0) = 3$.",
      },
      {
        title: 'Выражение $Y(s)$',
        math: '(s^2 - 6s + 5)Y = 2s - 9 + \\frac{3}{s - 2} = \\frac{2s^2 - 13s + 21}{s - 2}',
        explanation: 'Приводим правую часть к общему знаменателю. Левый квадратный трёхчлен раскладывается: $(s-1)(s-5)$.',
      },
      {
        title: 'Разложение на простейшие дроби',
        math: 'Y(s) = \\frac{2s^2 - 13s + 21}{(s-1)(s-2)(s-5)} = \\frac{A}{s-1} + \\frac{B}{s-2} + \\frac{C}{s-5}',
        explanation:
          'Методом вычёркивания (*cover-up*): при $s=1 \\Rightarrow A = \\frac{10}{(-1)(-4)} = \\frac{5}{2}$; при $s=2 \\Rightarrow B = \\frac{3}{(1)(-3)} = -1$; при $s=5 \\Rightarrow C = \\frac{6}{(4)(3)} = \\frac{1}{2}$.',
      },
      {
        title: 'Обратное преобразование Лапласа',
        math: 'y(t) = \\mathcal{L}^{-1}\\!\\left\\{\\frac{5/2}{s-1} - \\frac{1}{s-2} + \\frac{1/2}{s-5}\\right\\} = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
        explanation: "Проверка: $y(0) = \\frac{5}{2} - 1 + \\frac{1}{2} = 2$ и $y'(0) = \\frac{5}{2} - 2 + \\frac{5}{2} = 3$ — всё сходится!",
      },
    ],
    answerMath: 'y(t) = \\frac{5}{2}e^t - e^{2t} + \\frac{1}{2}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-2',
    source: 'diff eq 26 27 14 (1).pdf, стр. 24',
    problem: 'Решите задачу Коши через преобразование Лапласа:',
    problemMath: "y'' + 4y = 0, \\qquad y(0) = a, \\quad y'(0) = b",
    steps: [
      {
        title: 'Применение $\\mathcal{L}$',
        math: '(s^2 Y - as - b) + 4Y = 0 \\implies Y(s) = \\frac{as + b}{s^2 + 4} = a\\frac{s}{s^2 + 2^2} + \\frac{b}{2}\\frac{2}{s^2 + 2^2}',
        explanation: 'Сразу разделяем на слагаемые косинуса и синуса частоты $2$.',
      },
      {
        title: 'Обратное преобразование',
        math: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
        explanation: 'Проверка: $y(0) = a$, $y\'(0) = b$.',
      },
    ],
    answerMath: 'y(t) = a\\cos 2t + \\frac{b}{2}\\sin 2t',
  },
  {
    id: 'laplace-ode-ex-3',
    source: 'diff eq 26 27 14 (1).pdf, стр. 25',
    problem: 'Решите задачу Коши через преобразование Лапласа (переменная $x$):',
    problemMath: "y' + y = x, \\qquad y(0) = 1",
    steps: [
      {
        title: 'Применение $\\mathcal{L}$ и выражение $Y(s)$',
        math: '(sY - 1) + Y = \\frac{1}{s^2} \\implies (s + 1)Y = 1 + \\frac{1}{s^2} = \\frac{s^2 + 1}{s^2}',
        explanation: 'Делим на $s + 1$ и раскладываем на простейшие дроби:',
      },
      {
        title: 'Простейшие дроби и обратное преобразование',
        math: 'Y(s) = \\frac{1}{s + 1} + \\frac{1}{s^2(s + 1)} = \\frac{1}{s^2} - \\frac{1}{s} + \\frac{2}{s + 1}',
        explanation: 'Проверка: $\\frac{(s+1) - s(s+1) + 2s^2}{s^2(s+1)} = \\frac{s^2 + 1}{s^2(s+1)}$. Берём $\\mathcal{L}^{-1}$.',
      },
    ],
    answerMath: 'y(x) = x - 1 + 2e^{-x}',
  },
  {
    id: 'laplace-ode-ex-4',
    source: 'diff eq 26 27 14 (1).pdf, стр. 26',
    problem: 'Решите задачу Коши через преобразование Лапласа:',
    problemMath: "y'' + 4y' - 5y = 0, \\qquad y(0) = 1, \\quad y'(0) = 0",
    steps: [
      {
        title: 'Применение $\\mathcal{L}$',
        math: '(s^2 Y - s) + 4(sY - 1) - 5Y = 0 \\implies Y(s) = \\frac{s + 4}{(s - 1)(s + 5)}',
        explanation: 'Раскладываем на простейшие дроби методом вычёркивания.',
      },
      {
        title: 'Простейшие дроби и $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{5/6}{s - 1} + \\frac{1/6}{s + 5} \\implies y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
        explanation: 'Проверка: $y(0) = \\frac{5}{6} + \\frac{1}{6} = 1$, $y\'(0) = \\frac{5}{6} - \\frac{5}{6} = 0$.',
      },
    ],
    answerMath: 'y(t) = \\frac{5}{6}e^t + \\frac{1}{6}e^{-5t}',
  },
  {
    id: 'laplace-ode-ex-5',
    source: 'diff eq 26 27 14 (1).pdf, стр. 27',
    problem: 'Решите задачу Коши через преобразование Лапласа:',
    problemMath: '\\frac{dy}{dt} - 2y = e^{5t}, \\qquad y(0) = 3',
    steps: [
      {
        title: 'Применение $\\mathcal{L}$',
        math: '(sY - 3) - 2Y = \\frac{1}{s - 5} \\implies Y(s) = \\frac{3}{s - 2} + \\frac{1}{(s - 2)(s - 5)}',
        explanation: 'Раскладываем $\\frac{1}{(s-2)(s-5)} = -\\frac{1/3}{s-2} + \\frac{1/3}{s-5}$.',
      },
      {
        title: 'Упрощение и $\\mathcal{L}^{-1}$',
        math: 'Y(s) = \\frac{8/3}{s - 2} + \\frac{1/3}{s - 5} \\implies y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
        explanation: 'Проверка: $y(0) = \\frac{8}{3} + \\frac{1}{3} = 3$.',
      },
    ],
    answerMath: 'y(t) = \\frac{8}{3}e^{2t} + \\frac{1}{3}e^{5t}',
  },
  {
    id: 'laplace-ode-ex-6',
    source: 'diff eq 26 27 14 (1).pdf, стр. 29 (система ДУ)',
    problem: 'Решите систему с помощью преобразования Лапласа:',
    problemMath:
      '\\begin{cases} x\' - 6x + 3y = 8e^t \\\\ y\' - 2x - y = 4e^t \\end{cases}, \\qquad x(0) = -1, \\quad y(0) = 0',
    steps: [
      {
        title: 'Переход в образы $X(s), Y(s)$',
        math: '\\begin{cases} (s - 6)X + 3Y = -1 + \\frac{8}{s - 1} = \\frac{9 - s}{s - 1} \\\\ -2X + (s - 1)Y = \\frac{4}{s - 1} \\end{cases}',
        explanation: 'Определитель системы: $\\Delta = (s - 6)(s - 1) + 6 = s^2 - 7s + 12 = (s - 3)(s - 4)$.',
      },
      {
        title: 'Нахождение $X(s)$',
        math: 'X(s) = \\frac{-s^2 + 10s - 21}{(s-1)(s-3)(s-4)} = \\frac{-(s-3)(s-7)}{(s-1)(s-3)(s-4)} = \\frac{7 - s}{(s-1)(s-4)} = -\\frac{2}{s - 1} + \\frac{1}{s - 4}',
        explanation: 'Множитель $(s - 3)$ удачно сократился!',
      },
      {
        title: 'Нахождение $Y(s)$ и обратное преобразование',
        math: '(s - 1)Y = \\frac{4}{s - 1} + \\frac{2(7 - s)}{(s - 1)(s - 4)} = \\frac{2}{s - 4} \\implies Y(s) = \\frac{2}{(s-1)(s-4)} = -\\frac{2/3}{s - 1} + \\frac{2/3}{s - 4}',
        explanation: 'Применяем $\\mathcal{L}^{-1}$ к $X(s)$ и $Y(s)$.',
      },
    ],
    answerMath: 'x(t) = -2e^t + e^{4t}, \\qquad y(t) = -\\frac{2}{3}e^t + \\frac{2}{3}e^{4t}',
  },
  {
    id: 'laplace-ode-ex-7',
    source: 'diff eq 26 27 14 (1).pdf, стр. 31 (система ДУ)',
    problem: 'Решите систему с помощью преобразования Лапласа:',
    problemMath:
      '\\begin{cases} x\' + y = 3e^{2t} \\\\ y\' + x = 0 \\end{cases}, \\qquad x(0) = 2, \\quad y(0) = 0',
    steps: [
      {
        title: 'Переход в образы',
        math: '\\begin{cases} (sX - 2) + Y = \\frac{3}{s - 2} \\\\ X + sY = 0 \\end{cases} \\implies Y = -\\frac{X}{s}',
        explanation: 'Подставляем $Y = -X/s$ в первое уравнение.',
      },
      {
        title: 'Выражение $X(s)$ и $Y(s)$',
        math: '\\frac{s^2 - 1}{s}X = \\frac{2s - 1}{s - 2} \\implies X(s) = \\frac{s(2s - 1)}{(s - 2)(s - 1)(s + 1)}, \\quad Y(s) = -\\frac{2s - 1}{(s - 2)(s - 1)(s + 1)}',
        explanation: 'Разлагаем на простейшие дроби методом вычёркивания:',
      },
      {
        title: 'Простейшие дроби и $\\mathcal{L}^{-1}$',
        math: 'X(s) = \\frac{2}{s - 2} - \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}, \\qquad Y(s) = -\\frac{1}{s - 2} + \\frac{1/2}{s - 1} + \\frac{1/2}{s + 1}',
        explanation: 'Проверка при $t = 0$: $x(0) = 2 - \\frac{1}{2} + \\frac{1}{2} = 2$, $y(0) = -1 + \\frac{1}{2} + \\frac{1}{2} = 0$.',
      },
    ],
    answerMath:
      'x(t) = 2e^{2t} - \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}, \\qquad y(t) = -e^{2t} + \\frac{1}{2}e^t + \\frac{1}{2}e^{-t}',
  },
  {
    id: 'laplace-ode-ex-8',
    source: 'diff eq 26 27 14 (1).pdf, стр. 32 (система ДУ)',
    problem: 'Решите систему с помощью преобразования Лапласа:',
    problemMath:
      '\\begin{cases} x\' - 2y = 0 \\\\ y\' + x - 3y = 2 \\end{cases}, \\qquad x(0) = 3, \\quad y(0) = 0',
    steps: [
      {
        title: 'Переход в образы',
        math: '\\begin{cases} sX - 3 - 2Y = 0 \\implies X = \\frac{3 + 2Y}{s} \\\\ sY + X - 3Y = \\frac{2}{s} \\end{cases}',
        explanation: 'Подставляем $X(s)$ во второе уравнение.',
      },
      {
        title: 'Поиск $Y(s)$',
        math: '\\left(s - 3 + \\frac{2}{s}\\right)Y = -\\frac{1}{s} \\implies Y(s) = \\frac{-1}{(s - 1)(s - 2)} = \\frac{1}{s - 1} - \\frac{1}{s - 2}',
        explanation: 'Обратное преобразование даёт $y(t) = e^t - e^{2t}$.',
      },
      {
        title: 'Поиск $X(s)$ и $\\mathcal{L}^{-1}$',
        math: 'X(s) = \\frac{3}{s} + \\frac{2}{s(s-1)} - \\frac{2}{s(s-2)} = \\frac{2}{s} + \\frac{2}{s - 1} - \\frac{1}{s - 2}',
        explanation: 'Обратное преобразование даёт $x(t) = 2 + 2e^t - e^{2t}$. Проверка: $x(0)=3$, $y(0)=0$, $x\'-2y=0$, $y\'+x-3y=2$!',
      },
    ],
    answerMath: 'x(t) = 2 + 2e^t - e^{2t}, \\qquad y(t) = e^t - e^{2t}',
  },
];
