/**
 * L2 - 数据类型 (25题)
 */
PyQuiz.questions[2] = [
  {id:'L2_001',type:'choice',difficulty:1,xp:10,
   title:'Python 中哪个不是基本数据类型？',code:null,
   options:[{key:'A',text:'int'},{key:'B',text:'float'},{key:'C',text:'str'},{key:'D',text:'array'}],
   answer:'D',explain:'Python 的基本数据类型有 int、float、str、bool 等。array 不是内置类型，Python 用 list 代替。',hint:'Python 用什么代替数组？'},

  {id:'L2_002',type:'output',difficulty:1,xp:10,
   title:'以下代码的输出结果是什么？',code:"print(type(42))",
   options:[{key:'A',text:"<class 'int'>"},{key:'B',text:"<class 'float'>"},{key:'C',text:"<class 'str'>"},{key:'D',text:'42'}],
   answer:'A',explain:'42 是整数，type() 返回 <class \'int\'>。',hint:'没有小数点的数字是什么类型？'},

  {id:'L2_003',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"print(10 / 3)",
   options:[{key:'A',text:'3'},{key:'B',text:'3.3333333333333335'},{key:'C',text:'3.33'},{key:'D',text:'报错'}],
   answer:'B',explain:'Python 3 中 / 是真除法，结果始终是浮点数。想要整除用 // 。',hint:'Python 3 的除法和 Python 2 不一样哦'},

  {id:'L2_004',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"print(10 // 3)",
   options:[{key:'A',text:'3'},{key:'B',text:'3.33'},{key:'C',text:'3.0'},{key:'D',text:'报错'}],
   answer:'A',explain:'// 是整除运算符（地板除），返回商的整数部分。10 // 3 = 3。',hint:'双斜杠 // 叫做"整除"'},

  {id:'L2_005',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"print(10 % 3)",
   options:[{key:'A',text:'3'},{key:'B',text:'1'},{key:'C',text:'0'},{key:'D',text:'10'}],
   answer:'B',explain:'% 是取余（模）运算符。10 除以 3 余 1。',hint:'% 表示取余数'},

  {id:'L2_006',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"print(2 ** 3)",
   options:[{key:'A',text:'6'},{key:'B',text:'8'},{key:'C',text:'5'},{key:'D',text:'23'}],
   answer:'B',explain:'** 是幂运算符，2 ** 3 表示 2 的 3 次方 = 8。',hint:'** 不是乘法哦'},

  {id:'L2_007',type:'choice',difficulty:1,xp:10,
   title:'以下哪个是字符串？',code:null,
   options:[{key:'A',text:'42'},{key:'B',text:'3.14'},{key:'C',text:"'hello'"},{key:'D',text:'True'}],
   answer:'C',explain:'用引号（单引号或双引号）包裹的内容是字符串。42 是 int，3.14 是 float，True 是 bool。',hint:'字符串需要用引号包裹'},

  {id:'L2_008',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'Python'\nprint(len(s))",
   options:[{key:'A',text:'5'},{key:'B',text:'6'},{key:'C',text:'7'},{key:'D',text:'报错'}],
   answer:'B',explain:"len() 返回字符串的长度。'Python' 有 6 个字符：P-y-t-h-o-n。",hint:'数一数 Python 有几个字母'},

  {id:'L2_009',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'Hello'\nprint(s[0])",
   options:[{key:'A',text:'H'},{key:'B',text:'e'},{key:'C',text:'Hello'},{key:'D',text:'报错'}],
   answer:'A',explain:'字符串索引从 0 开始，s[0] 是第一个字符 H。',hint:'Python 的索引是从 0 开始的'},

  {id:'L2_010',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'Hello'\nprint(s[-1])",
   options:[{key:'A',text:'H'},{key:'B',text:'o'},{key:'C',text:'e'},{key:'D',text:'报错'}],
   answer:'B',explain:'负数索引从末尾开始，s[-1] 是最后一个字符 o。',hint:'-1 表示倒数第一个'},

  {id:'L2_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'Python'\nprint(s[1:4])",
   options:[{key:'A',text:'Pyt'},{key:'B',text:'yth'},{key:'C',text:'ytho'},{key:'D',text:'Python'}],
   answer:'B',explain:'切片 s[1:4] 取索引 1、2、3 的字符（不包含 4），即 y、t、h。',hint:'切片是"左闭右开"的'},

  {id:'L2_012',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"print('ha' * 3)",
   options:[{key:'A',text:'ha3'},{key:'B',text:'hahaha'},{key:'C',text:'ha ha ha'},{key:'D',text:'报错'}],
   answer:'B',explain:"字符串乘以数字 n，表示将字符串重复 n 次。'ha' * 3 = 'hahaha'。",hint:'字符串也可以做"乘法"'},

  {id:'L2_013',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'hello world'\nprint(s.upper())",
   options:[{key:'A',text:'Hello World'},{key:'B',text:'HELLO WORLD'},{key:'C',text:'hello world'},{key:'D',text:'Hello world'}],
   answer:'B',explain:'upper() 方法将字符串中所有字母转为大写。',hint:'upper 是"上面"的意思'},

  {id:'L2_014',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = '  hello  '\nprint(s.strip())",
   options:[{key:'A',text:'  hello  '},{key:'B',text:'hello  '},{key:'C',text:'hello'},{key:'D',text:'  hello'}],
   answer:'C',explain:'strip() 去除字符串两端的空白字符（空格、换行等）。',hint:'strip 是"剥去"的意思'},

  {id:'L2_015',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'hello world'\nprint(s.replace('world', 'Python'))",
   options:[{key:'A',text:'hello Python'},{key:'B',text:'hello world'},{key:'C',text:'Python world'},{key:'D',text:'报错'}],
   answer:'A',explain:"replace() 将字符串中的 'world' 替换为 'Python'。",hint:'replace 是"替换"的意思'},

  {id:'L2_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = 'a,b,c,d'\nprint(s.split(','))",
   options:[{key:'A',text:"'a,b,c,d'"},{key:'B',text:"['a','b','c','d']"},{key:'C',text:"['a,b,c,d']"},{key:'D',text:'报错'}],
   answer:'B',explain:"split(',') 按逗号分割字符串，返回一个列表。",hint:'split 是"分割"的意思'},

  {id:'L2_017',type:'choice',difficulty:1,xp:10,
   title:'bool(0) 的结果是什么？',code:null,
   options:[{key:'A',text:'True'},{key:'B',text:'False'},{key:'C',text:'0'},{key:'D',text:'报错'}],
   answer:'B',explain:'在 Python 中，0、空字符串、空列表等"空值"转为布尔值都是 False。',hint:'0 是"没有"的意思'},

  {id:'L2_018',type:'choice',difficulty:2,xp:15,
   title:'以下哪个值转为 bool 后是 True？',code:null,
   options:[{key:'A',text:'0'},{key:'B',text:"''"},{key:'C',text:'None'},{key:'D',text:"'False'"}],
   answer:'D',explain:"'False' 是一个非空字符串，所以 bool('False') 是 True！只有空字符串 '' 才是 False。",hint:'注意引号'},

  {id:'L2_019',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = '5'\ny = 3\nprint(x * y)",
   options:[{key:'A',text:'15'},{key:'B',text:'555'},{key:'C',text:'53'},{key:'D',text:'报错'}],
   answer:'B',explain:"x 是字符串 '5'，字符串 * 整数 = 重复字符串。'5' * 3 = '555'。",hint:'字符串乘以数字是重复'},

  {id:'L2_020',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"print(str(100) + str(200))",
   options:[{key:'A',text:'300'},{key:'B',text:'100200'},{key:'C',text:"'300'"},{key:'D',text:'报错'}],
   answer:'B',explain:"str(100) = '100'，str(200) = '200'，字符串拼接得到 '100200'。",hint:'str() 把数字变成字符串'},

  {id:'L2_021',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"a = 10\nb = 3\nprint(a / b == a // b)",
   options:[{key:'A',text:'True'},{key:'B',text:'False'},{key:'C',text:'3'},{key:'D',text:'报错'}],
   answer:'B',explain:'10/3 = 3.333...，10//3 = 3，两者不相等，所以结果是 False。',hint:'/ 和 // 的结果一样吗？'},

  {id:'L2_022',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"s = 'Python'\nprint(s[::-1])",
   options:[{key:'A',text:'Python'},{key:'B',text:'nohtyP'},{key:'C',text:'P'},{key:'D',text:'报错'}],
   answer:'B',explain:'[::-1] 是反转字符串的切片写法，步长为 -1 表示从后往前取。',hint:'步长为负数会怎样？'},

  {id:'L2_023',type:'choice',difficulty:2,xp:15,
   title:"'hello'.count('l') 的结果是？",code:null,
   options:[{key:'A',text:'1'},{key:'B',text:'2'},{key:'C',text:'3'},{key:'D',text:'0'}],
   answer:'B',explain:"count() 统计子串出现的次数。'hello' 中 'l' 出现了 2 次。",hint:'数一数 hello 里有几个 l'},

  {id:'L2_024',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = 7\nprint(isinstance(x, int))",
   options:[{key:'A',text:'True'},{key:'B',text:'False'},{key:'C',text:'int'},{key:'D',text:'报错'}],
   answer:'A',explain:'isinstance() 检查一个对象是否是指定类型的实例。7 是 int 类型，所以返回 True。',hint:'isinstance 是"是否是实例"的意思'},

  {id:'L2_025',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"a = 'Hello'\nb = 'hello'\nprint(a == b)\nprint(a.lower() == b.lower())",
   options:[{key:'A',text:'True\\nTrue'},{key:'B',text:'False\\nTrue'},{key:'C',text:'False\\nFalse'},{key:'D',text:'True\\nFalse'}],
   answer:'B',explain:"字符串比较区分大小写，'Hello' != 'hello'。但 lower() 都转为小写后就相等了。",hint:'Python 区分大小写'},
];
