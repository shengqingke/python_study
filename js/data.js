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

/* 基础知识库 */
PyQuiz.knowledgeList = {
  1: [
    { title: '1. Python 是什么？', content: 'Python 是一门解释型、高级、通用的编程语言。它以<b>简洁优雅、易于阅读</b>的语法著称，非常适合初学者入门。无论是做网页、数据分析、人工智能还是自动化脚本，Python 都能胜任。' },
    { title: '2. 灵魂语法：代码缩进', content: '与其他语言使用 <code>{}</code> 不同，Python 严格通过<b>缩进（通常为4个空格）</b>来划分代码块。缩进错误会导致程序抛出 <code>IndentationError</code> 异常。' },
    { title: '3. print() 高级用法', content: '<code>print()</code> 不仅能输出单个值，还能输出多个值：<br><br><code>print("A", "B", sep="-")</code> 结果：<code>A-B</code><br><code>print("A", end="")</code> 结果：<code>A</code>（且不会自动换行）' },
    { title: '4. 变量命名规范 (PEP 8)', content: '变量名只能包含大小写字母、数字和下划线，<b>且不能以数字开头</b>。推荐使用<b>小写字母加下划线</b>（如 <code>user_name</code>，即蛇形命名法）。不可使用 Python 的保留字（如 <code>class, def, if</code>）。' },
    { title: '5. 注释的艺术', content: '单行注释使用 <code>#</code>。多行注释可以使用三个单引号 <code>\'\'\'</code> 或三个双引号 <code>\"\"\"</code>。好代码应该自带文档性质，注释用于解释“为什么”要这么写，而不是复述代码。' }
  ],
  2: [
    { title: '1. 核心数值运算', content: '除了常规加减乘除外，Python 还有独家武器：<br><br><b>整除 <code>//</code></b>：<code>10 // 3 = 3</code>（向下取整）<br><b>取模 <code>%</code></b>：<code>10 % 3 = 1</code>（求余数）<br><b>幂运算 <code>**</code></b>：<code>2 ** 3 = 8</code>（2的3次方）' },
    { title: '2. 字符串的魔法', content: '字符串不仅能用 <code>+</code> 拼接，还能用 <code>*</code> 复制：<br><code>"Hi" * 3</code> 会得到 <code>"HiHiHi"</code>。<br><br>还可以通过索引访问特定字符：<code>"Python"[0]</code> 是 <code>"P"</code>。如果想要末尾的字符，可以使用负索引 <code>[-1]</code>。' },
    { title: '3. 布尔值与逻辑运算', content: '布尔值 <code>True</code> 和 <code>False</code> 本质上是 1 和 0。逻辑运算符包含：<br><br><b><code>and</code></b>（与）：两边都为真，才返回真（一假则假）<br><b><code>or</code></b>（或）：只要一边为真，就返回真（一真则真）<br><b><code>not</code></b>（非）：取反操作' },
    { title: '4. 动态类型与转换', content: 'Python 是动态类型语言，变量类型随时可以改变。常见的类型转换函数有：<code>int()</code>、<code>float()</code>、<code>str()</code>、<code>bool()</code>。<br><br>注意：空字符串、0、空列表、None 等在转换布尔值时都是 <code>False</code>。' }
  ],
  3: [
    { title: '1. if/elif/else 详解', content: '条件分支结构中，<code>elif</code> 是 else if 的缩写。一旦某个条件满足，后面的分支将全部跳过不再执行。条件表达式可以是比较运算（如 <code>></code>, <code>==</code>）或复杂的逻辑判断。' },
    { title: '2. for 循环与 range()', content: '<code>for</code> 循环常用于遍历序列（如列表、字符串）。结合 <code>range(start, stop, step)</code> 可以生成数字序列。<br><br>例如 <code>range(0, 5)</code> 会生成 0, 1, 2, 3, 4（<b>左闭右开，不包含5</b>）。' },
    { title: '3. while 循环', content: '<code>while 条件:</code> 会在条件为 <code>True</code> 时一直重复执行代码块。如果不小心写成了永远无法退出的死循环，可以在终端中使用 <code>Ctrl+C</code> 强行中断程序运行。' },
    { title: '4. break 与 continue', content: '<b><code>break</code></b>：彻底跳出当前这层循环（打碎循环，不再继续）。<br><b><code>continue</code></b>：立刻跳过本次循环剩下的代码，直接进入下一次循环判断（跳过这一轮）。' }
  ],
  4: [
    { title: '1. 函数的意义', content: '函数是封装了一段特定功能的代码块。它贯彻了 <b>DRY (Don\'t Repeat Yourself)</b> 原则，让代码更易维护、更具复用性。使用 <code>def</code> 关键字进行定义。' },
    { title: '2. 灵活的参数类型', content: 'Python 的参数机制非常灵活：<br><b>默认参数</b>：<code>def f(a=1)</code>，如果不传参则默认使用 1。<br><b>可变参数</b>：<code>*args</code> 接收任意多个位置参数，<code>**kwargs</code> 接收任意多个关键字参数。' },
    { title: '3. 局部与全局作用域', content: '函数内部定义的变量是<b>局部变量</b>，外部无法访问，函数执行完就会销毁。如果要在函数内部修改外部的<b>全局变量</b>，必须在内部使用 <code>global 变量名</code> 关键字进行声明。' },
    { title: '4. 匿名函数 (lambda)', content: '对于一行就能写完的简单逻辑，可以使用 <code>lambda</code> 表达式。例如：<br><code>add = lambda x, y: x + y</code><br>它常被用作排序 <code>sort()</code> 或高阶函数（如 map, filter）的简短参数。' },
    { title: '5. 文档字符串 (Docstrings)', content: '定义函数后，直接在第一行使用三引号包裹的字符串被称为文档字符串，用于说明函数的功能、参数和返回值。可以通过 <code>help(函数名)</code> 直接在控制台查看该说明。' }
  ],
  5: [
    { title: '1. 列表 (List)', content: '最常用的可变序列。使用方括号 <code>[]</code> 定义。<br>常用方法：<code>append()</code>(末尾追加), <code>pop()</code>(删除并返回末尾元素), <code>sort()</code>(原地排序)。支持负数索引和灵活的切片操作 <code>[start:end:step]</code>。' },
    { title: '2. 元组 (Tuple)', content: '不可变序列，使用圆括号 <code>()</code> 定义。创建后<b>无法修改、添加或删除</b>其中的元素。<br>它常用于保证数据安全和作为函数的多个返回值。元组支持快速解包：<code>a, b = (1, 2)</code>。' },
    { title: '3. 字典 (Dict)', content: '键值对的集合（Python 3.7+变更为有序），使用花括号 <code>{}</code> 定义。<br>通过<b>键 (Key)</b> 快速查找<b>值 (Value)</b>。Key 必须是不可变类型（如字符串、数字）。常用方法：<code>keys()</code>, <code>values()</code>, <code>items()</code>。' },
    { title: '4. 集合 (Set)', content: '无序且<b>内部元素唯一</b>的集合。主要用于<b>列表去重</b>和<b>数学关系测试</b>。<br>使用 <code>set()</code> 创建，支持高效的交集(<code>&</code>)、并集(<code>|</code>)、差集(<code>-</code>)等数学集合运算。' },
    { title: '5. 列表推导式', content: '极具 Pythonic (地道) 风格的语法糖，能用优雅的一行代码生成新列表。<br>标准格式：<code>[表达式 for 变量 in 迭代器 if 筛选条件]</code><br>例如获取0-9内的偶数：<code>[x for x in range(10) if x % 2 == 0]</code>' }
  ],
  6: [
    { title: '1. 文件打开模式', content: '操作文件的第一步是打开它。常见模式：<br><code>\'r\'</code>：只读（默认模式，文件不存在会报错）<br><code>\'w\'</code>：只写（会清空覆盖原文件）<br><code>\'a\'</code>：追加（在文件末尾写入数据）<br>加上 <code>\'b\'</code> 可以操作二进制文件（如图片或音频 <code>\'rb\'</code>）。' },
    { title: '2. with 上下文管理器', content: '读写文件的最佳实践写法：<br><code>with open("file.txt", "r") as f:</code><br>它的最大优势是：无论中间是否发生报错抛出异常，<b>代码块执行完毕后都会自动帮我们关闭文件</b>，防止系统资源泄露。' },
    { title: '3. try-except 异常处理', content: '当程序遇到错误（如除以零、找不到文件、网络超时）时会崩溃退出。使用 <code>try...except</code> 结构可以捕获这些异常，并进行优雅的降级处理，让程序稳健地继续运行。' },
    { title: '4. else 与 finally', content: '异常处理的完整四体结构：<br><b><code>else</code></b>：当 try 块中没有发生任何异常、一切顺利时才会执行。<br><b><code>finally</code></b>：无论是否发生异常，最后都<b>一定会执行</b>的代码块（常用于清理网络连接、关闭数据库等操作）。' }
  ],
  7: [
    { title: '1. 什么是模块与包？', content: '<b>模块</b>就是一个包含了 Python 代码的普通 <code>.py</code> 文件。<b>包</b>则是包含了一个特殊 <code>__init__.py</code> 文件的文件夹目录，里面可以放多个相关的模块。它们让大型项目的代码组织更加清晰和模块化。' },
    { title: '2. 导入的姿势', content: '<code>import math</code>：导入整个模块（调用需带前缀 <code>math.pi</code>）。<br><code>from math import pi</code>：直接导入需要的特定变量或函数。<br><code>import pandas as pd</code>：导入并起一个简短的别名，方便后续疯狂调用。' },
    { title: '3. 神奇的 __name__', content: '每个 Python 模块都有一个内置变量 <code>__name__</code>。<br>如果直接通过命令行运行该脚本，它的值为 <code>"__main__"</code>；如果是被其他脚本 <code>import</code> 导入的，它的值则是模块本身的名字。利用 <code>if __name__ == "__main__":</code> 是编写可作为脚本运行又可作为模块导入的通用技巧。' },
    { title: '4. 强大的标准库', content: 'Python 被称为"自带电池"，因为它开箱即内置了海量强大的标准库。<br><code>os / sys</code>：操作系统与系统参数接口<br><code>json</code>：解析和生成 JSON 数据<br><code>datetime</code>：轻松处理日期和时间<br><code>re</code>：正则表达式' },
    { title: '5. pip 与第三方包', content: '除了标准库，Python 生态还有无数优秀的开源第三方包（如爬虫 <code>requests</code>, 数据分析 <code>pandas</code>）。我们通常使用官方的包管理工具 <b>pip</b> 来安装它们：<code>pip install 模块名</code>。' }
  ]
};

