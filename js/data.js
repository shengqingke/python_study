/**
 * data.js - 题库数据（内嵌，支持 file:// 直接打开）
 */
var PyQuiz = window.PyQuiz || {};

PyQuiz.chapters = [
  { id:1, icon:'🌱', title:'初识 Python', desc:'Hello World、变量、注释和基本输出', color:'green',
    unlockRule: null },
  { id:2, icon:'📦', title:'数据类型', desc:'数字、字符串、布尔值与类型转换', color:'purple',
    unlockRule: { chapter:1, minScore:60 } },
  { id:3, icon:'🔀', title:'控制流', desc:'if/else 条件判断、for/while 循环', color:'pink',
    unlockRule: { chapter:2, minScore:60 } },
  { id:4, icon:'🔧', title:'函数', desc:'定义函数、参数传递与返回值', color:'orange',
    unlockRule: { chapter:3, minScore:60 } },
  { id:5, icon:'📋', title:'数据结构', desc:'列表、元组、字典与集合操作', color:'blue',
    unlockRule: { chapter:4, minScore:60 } },
  { id:6, icon:'📄', title:'文件操作', desc:'文件读写与异常处理', color:'yellow',
    unlockRule: { chapter:5, minScore:60 } },
  { id:7, icon:'🧩', title:'模块与包', desc:'import 与常用标准库', color:'teal',
    unlockRule: { chapter:6, minScore:60 } },
];

/* 鼓励语库 */
PyQuiz.encourageCorrect = [
  '🎉 太棒了！你简直是天生的程序员！',
  '🌟 完美！继续保持这个势头！',
  '✨ 答对了！你比想象中更聪明！',
  '🎊 漂亮！又前进了一步！',
  '💪 没错！你已经开始像程序员一样思考了！',
  '🚀 厉害！这道题难不倒你！',
  '🏆 正确！你的进步有目共睹！',
  '🌈 棒极了！Python 对你来说不在话下！',
];

PyQuiz.encourageWrong = [
  '😊 没关系～学习就是不断试错的过程！',
  '💡 差一点点！看看解析，下次就会了~',
  '🤗 别灰心！连 Python 之父也是从零开始的！',
  '🌱 犯错是成长的开始，你做得很好！',
  '💪 加油！每一次错误都让你更强大！',
  '🎯 虽然错了，但你勇于尝试，这很棒！',
  '📚 看看解析吧，下一次你一定能答对！',
  '🐍 小蛇也在为你加油，不要放弃哦！',
];

PyQuiz.questions = {
  1: [
    { id:'L1_001', type:'choice', difficulty:1, xp:10,
      title:'以下哪个语句可以正确输出 "Hello, World!"？',
      code:null,
      options:[
        {key:'A', text:"print('Hello, World!')"},
        {key:'B', text:"echo('Hello, World!')"},
        {key:'C', text:"console.log('Hello, World!')"},
        {key:'D', text:"printf('Hello, World!')"}
      ],
      answer:'A',
      explain:'print() 是 Python 内置的输出函数。echo 是 Shell 命令，console.log 是 JavaScript 的，printf 是 C 语言的。',
      hint:'Python 使用一个英文单词作为输出函数名'
    },
    { id:'L1_002', type:'choice', difficulty:1, xp:10,
      title:'Python 中单行注释使用什么符号开头？',
      code:null,
      options:[
        {key:'A', text:'//'},
        {key:'B', text:'#'},
        {key:'C', text:'/* */'},
        {key:'D', text:'--'}
      ],
      answer:'B',
      explain:'Python 使用 # 号来标记单行注释。// 是 C/Java/JS 的，/* */ 是 C 风格块注释，-- 是 SQL 注释。',
      hint:'它在键盘数字 3 的上方'
    },
    { id:'L1_003', type:'output', difficulty:1, xp:10,
      title:'以下代码的输出结果是什么？',
      code:'x = 5\ny = 3\nprint(x + y)',
      options:[
        {key:'A', text:'53'},
        {key:'B', text:'8'},
        {key:'C', text:'x + y'},
        {key:'D', text:'报错'}
      ],
      answer:'B',
      explain:'x 和 y 都是整数，+ 对整数执行加法运算，5 + 3 = 8。如果是字符串 "5" + "3" 才会得到 "53"。',
      hint:'注意 x 和 y 的数据类型'
    },
    { id:'L1_004', type:'choice', difficulty:1, xp:10,
      title:'以下哪个是合法的 Python 变量名？',
      code:null,
      options:[
        {key:'A', text:'2name'},
        {key:'B', text:'my-name'},
        {key:'C', text:'my_name'},
        {key:'D', text:'class'}
      ],
      answer:'C',
      explain:'变量名只能包含字母、数字和下划线，不能以数字开头，不能有连字符，也不能是关键字（如 class）。',
      hint:'变量名不能以数字开头'
    },
    { id:'L1_005', type:'output', difficulty:1, xp:10,
      title:'以下代码的输出结果是什么？',
      code:"name = 'Python'\nprint('Hello, ' + name + '!')",
      options:[
        {key:'A', text:'Hello, Python!'},
        {key:'B', text:'Hello, name!'},
        {key:'C', text:'Hello, + name + !'},
        {key:'D', text:'报错'}
      ],
      answer:'A',
      explain:'用 + 运算符可以拼接字符串。name 的值是 "Python"，所以拼接结果是 "Hello, Python!"。',
      hint:'+ 号在字符串之间起连接作用'
    },
    { id:'L1_006', type:'output', difficulty:1, xp:10,
      title:'执行以下代码后，x 的值是？',
      code:'x = 10\nx = 20\nprint(x)',
      options:[
        {key:'A', text:'10'},
        {key:'B', text:'20'},
        {key:'C', text:'30'},
        {key:'D', text:'报错'}
      ],
      answer:'B',
      explain:'变量可以重新赋值，第二次 x = 20 会覆盖之前的值。就像盒子里换了新东西。',
      hint:'变量就像一个盒子，新值会替换旧值'
    },
    { id:'L1_007', type:'output', difficulty:2, xp:15,
      title:'以下代码的输出结果是什么？',
      code:"a = '10'\nb = 20\nprint(int(a) + b)",
      options:[
        {key:'A', text:'1020'},
        {key:'B', text:'30'},
        {key:'C', text:'报错'},
        {key:'D', text:"'30'"}
      ],
      answer:'B',
      explain:"int('10') 将字符串 '10' 转为整数 10，然后 10 + 20 = 30。",
      hint:'int() 函数可以把字符串转成整数'
    },
    { id:'L1_008', type:'choice', difficulty:1, xp:10,
      title:'Python 源代码文件通常使用什么后缀名？',
      code:null,
      options:[
        {key:'A', text:'.java'},
        {key:'B', text:'.py'},
        {key:'C', text:'.js'},
        {key:'D', text:'.cpp'}
      ],
      answer:'B',
      explain:'Python 文件用 .py 后缀。.java 是 Java，.js 是 JavaScript，.cpp 是 C++。',
      hint:'和语言名称有关'
    },
    { id:'L1_009', type:'choice', difficulty:1, xp:10,
      title:'type(3.14) 的返回结果是什么？',
      code:null,
      options:[
        {key:'A', text:"<class 'int'>"},
        {key:'B', text:"<class 'float'>"},
        {key:'C', text:"<class 'str'>"},
        {key:'D', text:"<class 'double'>"}
      ],
      answer:'B',
      explain:'3.14 是浮点数，Python 中浮点数的类型是 float。Python 没有 double 类型。',
      hint:'带小数点的数字叫什么？'
    },
    { id:'L1_010', type:'output', difficulty:2, xp:15,
      title:'以下代码的输出结果是什么？',
      code:"name = 'Alice'\nage = 25\nprint(f'{name} is {age} years old')",
      options:[
        {key:'A', text:'Alice is 25 years old'},
        {key:'B', text:'{name} is {age} years old'},
        {key:'C', text:'name is age years old'},
        {key:'D', text:'报错'}
      ],
      answer:'A',
      explain:"f-string 以 f 开头，{} 内的变量会被替换为实际值。这是 Python 3.6+ 推荐的格式化方式。",
      hint:'注意字符串前面的 f 字母'
    },
    { id:'L1_011', type:'choice', difficulty:1, xp:10,
      title:'Python 使用什么来表示代码块？',
      code:null,
      options:[
        {key:'A', text:'花括号 {}'},
        {key:'B', text:'圆括号 ()'},
        {key:'C', text:'缩进（空格/Tab）'},
        {key:'D', text:'分号 ;'}
      ],
      answer:'C',
      explain:'Python 用缩进来定义代码块，推荐使用 4 个空格。这是 Python 最显著的语法特色。',
      hint:'Python 最有名的语法特征'
    },
    { id:'L1_012', type:'choice', difficulty:2, xp:15,
      title:'input() 函数返回的数据类型是什么？',
      code:null,
      options:[
        {key:'A', text:'int'},
        {key:'B', text:'float'},
        {key:'C', text:'str'},
        {key:'D', text:'取决于用户输入'}
      ],
      answer:'C',
      explain:'input() 总是返回字符串 (str)，不管用户输入什么。需要数字时必须手动转换，如 int(input())。',
      hint:'不管输入什么，返回类型都是固定的'
    },
    { id:'L1_013', type:'output', difficulty:2, xp:15,
      title:'以下代码的输出结果是什么？',
      code:'a, b, c = 1, 2, 3\nprint(b)',
      options:[
        {key:'A', text:'1'},
        {key:'B', text:'2'},
        {key:'C', text:'3'},
        {key:'D', text:'(1, 2, 3)'}
      ],
      answer:'B',
      explain:'Python 支持多重赋值，a, b, c = 1, 2, 3 等于 a=1, b=2, c=3。所以 b 是 2。',
      hint:'变量和值是按位置一一对应的'
    },
    { id:'L1_014', type:'output', difficulty:3, xp:20,
      title:'以下代码执行后，print(a, b) 输出什么？',
      code:"a = 'hello'\nb = 'world'\na, b = b, a\nprint(a, b)",
      options:[
        {key:'A', text:'hello world'},
        {key:'B', text:'world hello'},
        {key:'C', text:'hello hello'},
        {key:'D', text:'报错'}
      ],
      answer:'B',
      explain:'a, b = b, a 是 Python 交换两个变量值的优雅写法。执行后 a 变成 "world"，b 变成 "hello"。',
      hint:'Python 支持一行内同时赋值'
    },
    { id:'L1_015', type:'output', difficulty:2, xp:15,
      title:'以下代码会输出几行内容？',
      code:"print('A')\nprint('B')\nprint('C')",
      options:[
        {key:'A', text:'1 行'},
        {key:'B', text:'2 行'},
        {key:'C', text:'3 行'},
        {key:'D', text:'报错'}
      ],
      answer:'C',
      explain:'每个 print() 调用后会自动换行，三个 print() 输出三行。',
      hint:'每次 print 默认会在末尾添加换行符'
    },
  ],
};

/* 成就定义 */
PyQuiz.achievements = [
  { id:'first_answer', icon:'🎯', title:'初次答题', desc:'完成第一道题目' },
  { id:'perfect_chapter', icon:'💎', title:'完美通关', desc:'某章节全部答对' },
  { id:'streak_3', icon:'🔥', title:'三连击', desc:'连续答对 3 题' },
  { id:'streak_7', icon:'⚡', title:'七杀', desc:'连续答对 7 题' },
  { id:'half_done', icon:'🌗', title:'半程英雄', desc:'完成一半章节' },
  { id:'all_done', icon:'🐍', title:'蛇王传说', desc:'完成所有章节' },
  { id:'level_5', icon:'🌿', title:'初出茅庐', desc:'达到 5 级' },
  { id:'level_10', icon:'🌳', title:'十级达人', desc:'达到 10 级' },
];

/* 等级称号 */
PyQuiz.levelTitles = [
  { min:1, max:5, title:'🌱 Python 萌新' },
  { min:6, max:10, title:'🌿 代码学徒' },
  { min:11, max:15, title:'🌳 语法达人' },
  { min:16, max:20, title:'⚡ 逻辑高手' },
  { min:21, max:25, title:'🔥 编程大师' },
  { min:26, max:99, title:'🐍 蛇王传说' },
];
