/**
 * L4 - 函数 (25题)
 */
PyQuiz.questions[4] = [
  {id:'L4_001',type:'choice',difficulty:1,xp:10,
   title:'Python 中定义函数的关键字是？',code:null,
   options:[{key:'A',text:'function'},{key:'B',text:'def'},{key:'C',text:'func'},{key:'D',text:'define'}],
   answer:'B',explain:'Python 使用 def 关键字定义函数，是 define 的缩写。',hint:'是一个 3 个字母的关键字'},

  {id:'L4_002',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"def greet():\n    print('Hello!')\n\ngreet()",
   options:[{key:'A',text:'Hello!'},{key:'B',text:'greet'},{key:'C',text:'什么都不输出'},{key:'D',text:'报错'}],
   answer:'A',explain:'定义函数 greet，然后调用 greet()，执行函数体输出 Hello!。',hint:'定义函数后需要调用才会执行'},

  {id:'L4_003',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"def add(a, b):\n    return a + b\n\nresult = add(3, 5)\nprint(result)",
   options:[{key:'A',text:'8'},{key:'B',text:'35'},{key:'C',text:'add(3, 5)'},{key:'D',text:'报错'}],
   answer:'A',explain:'函数 add 接收两个参数并返回它们的和。add(3, 5) 返回 8。',hint:'return 把结果返回给调用者'},

  {id:'L4_004',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def greet(name='World'):\n    print(f'Hello, {name}!')\n\ngreet()",
   options:[{key:'A',text:'Hello, World!'},{key:'B',text:'Hello, name!'},{key:'C',text:'报错'},{key:'D',text:'Hello, !'}],
   answer:'A',explain:"name='World' 是默认参数。调用时不传参数就使用默认值。",hint:'不传参数时用什么值？'},

  {id:'L4_005',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def greet(name='World'):\n    print(f'Hello, {name}!')\n\ngreet('Python')",
   options:[{key:'A',text:'Hello, World!'},{key:'B',text:'Hello, Python!'},{key:'C',text:'报错'},{key:'D',text:'Hello, name!'}],
   answer:'B',explain:"传入参数 'Python' 覆盖了默认值，所以输出 Hello, Python!",hint:'传了参数就不用默认值了'},

  {id:'L4_006',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def double(x):\n    return x * 2\n\nprint(double(double(3)))",
   options:[{key:'A',text:'6'},{key:'B',text:'12'},{key:'C',text:'9'},{key:'D',text:'报错'}],
   answer:'B',explain:'double(3) = 6，double(6) = 12。函数可以嵌套调用。',hint:'先算里面的再算外面的'},

  {id:'L4_007',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def test():\n    return 1, 2, 3\n\nresult = test()\nprint(type(result))",
   options:[{key:'A',text:"<class 'list'>"},{key:'B',text:"<class 'tuple'>"},{key:'C',text:"<class 'int'>"},{key:'D',text:'报错'}],
   answer:'B',explain:'函数返回多个值时，Python 自动打包为元组 (tuple)。',hint:'多个返回值会被打包'},

  {id:'L4_008',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def test():\n    print('A')\n    return\n    print('B')\n\ntest()",
   options:[{key:'A',text:'A B'},{key:'B',text:'A'},{key:'C',text:'B'},{key:'D',text:'什么都不输出'}],
   answer:'B',explain:'return 之后的代码不会执行。所以只输出 A。',hint:'return 会立即结束函数'},

  {id:'L4_009',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = 10\ndef test():\n    x = 20\n    print(x)\n\ntest()\nprint(x)",
   options:[{key:'A',text:'20 20'},{key:'B',text:'20 10'},{key:'C',text:'10 10'},{key:'D',text:'报错'}],
   answer:'B',explain:'函数内的 x 是局部变量，不影响函数外的 x。所以函数内输出 20，函数外输出 10。',hint:'函数内外的变量是独立的'},

  {id:'L4_010',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"square = lambda x: x ** 2\nprint(square(5))",
   options:[{key:'A',text:'10'},{key:'B',text:'25'},{key:'C',text:'5'},{key:'D',text:'报错'}],
   answer:'B',explain:'lambda 创建匿名函数。lambda x: x ** 2 等同于 def square(x): return x ** 2。5²=25。',hint:'lambda 是简写的函数'},

  {id:'L4_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def power(base, exp=2):\n    return base ** exp\n\nprint(power(3))\nprint(power(2, 3))",
   options:[{key:'A',text:'9 8'},{key:'B',text:'6 8'},{key:'C',text:'9 6'},{key:'D',text:'报错'}],
   answer:'A',explain:'power(3) 用默认 exp=2，3²=9。power(2,3) 传了 exp=3，2³=8。',hint:'不传第二个参数就用默认值 2'},

  {id:'L4_012',type:'choice',difficulty:2,xp:15,
   title:'以下哪个说法是正确的？',code:null,
   options:[{key:'A',text:'函数必须有 return'},{key:'B',text:'没有 return 的函数返回 None'},{key:'C',text:'函数不能调用自己'},{key:'D',text:'函数名不能用下划线'}],
   answer:'B',explain:'没有 return 或只写 return 不带值的函数，默认返回 None。函数可以递归调用自己。',hint:'函数不写 return 会返回什么？'},

  {id:'L4_013',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def add(*args):\n    return sum(args)\n\nprint(add(1, 2, 3, 4))",
   options:[{key:'A',text:'10'},{key:'B',text:'(1,2,3,4)'},{key:'C',text:'报错'},{key:'D',text:'1'}],
   answer:'A',explain:'*args 接收任意数量的位置参数，打包为元组。sum((1,2,3,4)) = 10。',hint:'*args 可以接收多个参数'},

  {id:'L4_014',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def info(**kwargs):\n    print(kwargs)\n\ninfo(name='Tom', age=20)",
   options:[{key:'A',text:"{'name':'Tom','age':20}"},{key:'B',text:"('Tom', 20)"},{key:'C',text:'Tom 20'},{key:'D',text:'报错'}],
   answer:'A',explain:'**kwargs 接收关键字参数，打包为字典。',hint:'** 开头的参数变成字典'},

  {id:'L4_015',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))",
   options:[{key:'A',text:'15'},{key:'B',text:'120'},{key:'C',text:'24'},{key:'D',text:'报错'}],
   answer:'B',explain:'递归计算阶乘：5! = 5×4×3×2×1 = 120。',hint:'函数调用自己叫递归'},

  {id:'L4_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def make_greeting(prefix):\n    def greet(name):\n        return f'{prefix}, {name}!'\n    return greet\n\nhello = make_greeting('Hello')\nprint(hello('Alice'))",
   options:[{key:'A',text:'Hello, Alice!'},{key:'B',text:'prefix, name!'},{key:'C',text:'报错'},{key:'D',text:'make_greeting'}],
   answer:'A',explain:'这是闭包。make_greeting 返回内部函数 greet，greet 记住了 prefix 的值。',hint:'函数可以返回另一个函数'},

  {id:'L4_017',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"nums = [1, 2, 3, 4, 5]\nresult = list(filter(lambda x: x > 3, nums))\nprint(result)",
   options:[{key:'A',text:'[4, 5]'},{key:'B',text:'[1, 2, 3]'},{key:'C',text:'[3, 4, 5]'},{key:'D',text:'报错'}],
   answer:'A',explain:'filter 过滤出满足条件的元素。lambda x: x > 3 筛选大于 3 的数。',hint:'filter 保留满足条件的元素'},

  {id:'L4_018',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"nums = [1, 2, 3]\nresult = list(map(lambda x: x * 2, nums))\nprint(result)",
   options:[{key:'A',text:'[2, 4, 6]'},{key:'B',text:'[1, 2, 3, 1, 2, 3]'},{key:'C',text:'6'},{key:'D',text:'报错'}],
   answer:'A',explain:'map 将函数应用到列表的每个元素。每个数乘以 2 得到 [2, 4, 6]。',hint:'map 对每个元素做变换'},

  {id:'L4_019',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def swap(a, b):\n    return b, a\n\nx, y = swap(1, 2)\nprint(x, y)",
   options:[{key:'A',text:'1 2'},{key:'B',text:'2 1'},{key:'C',text:'(2, 1)'},{key:'D',text:'报错'}],
   answer:'B',explain:'swap 返回 b, a 即 2, 1。x, y = 2, 1 解包赋值。',hint:'返回多个值可以用逗号'},

  {id:'L4_020',type:'choice',difficulty:2,xp:15,
   title:'以下哪个是正确的函数调用方式？',code:"def greet(name, msg='Hi'):\n    print(f'{msg}, {name}')",
   options:[{key:'A',text:"greet(msg='Hey', 'Tom')"},{key:'B',text:"greet('Tom', msg='Hey')"},{key:'C',text:"greet(name='Tom', 'Hey')"},{key:'D',text:"greet('Hey', name='Tom')"}],
   answer:'B',explain:'关键字参数必须在位置参数之后。B 是正确的：位置参数在前，关键字参数在后。',hint:'位置参数在前，关键字参数在后'},

  {id:'L4_021',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"def counter():\n    count = 0\n    def inc():\n        nonlocal count\n        count += 1\n        return count\n    return inc\n\nc = counter()\nprint(c())\nprint(c())",
   options:[{key:'A',text:'1 1'},{key:'B',text:'1 2'},{key:'C',text:'0 1'},{key:'D',text:'报错'}],
   answer:'B',explain:'nonlocal 让内部函数修改外部函数的变量。每次调用 c()，count 递增。',hint:'nonlocal 可以修改外层变量'},

  {id:'L4_022',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def test(lst=[]):\n    lst.append(1)\n    return lst\n\nprint(test())\nprint(test())",
   options:[{key:'A',text:'[1] [1]'},{key:'B',text:'[1] [1, 1]'},{key:'C',text:'报错'},{key:'D',text:'[] [1]'}],
   answer:'B',explain:'默认参数 lst=[] 只在函数定义时创建一次！多次调用共享同一个列表。这是 Python 的经典陷阱。',hint:'可变默认参数是个坑！'},

  {id:'L4_023',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"add = lambda a, b: a + b\nprint(add(10, 20))",
   options:[{key:'A',text:'30'},{key:'B',text:'1020'},{key:'C',text:'(10, 20)'},{key:'D',text:'报错'}],
   answer:'A',explain:'lambda a, b: a + b 创建一个接受两个参数并返回和的匿名函数。10 + 20 = 30。',hint:'lambda 就是简写的函数'},

  {id:'L4_024',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"def is_even(n):\n    return n % 2 == 0\n\nnums = [1, 2, 3, 4, 5, 6]\nresult = [x for x in nums if is_even(x)]\nprint(result)",
   options:[{key:'A',text:'[2, 4, 6]'},{key:'B',text:'[1, 3, 5]'},{key:'C',text:'[True, False]'},{key:'D',text:'报错'}],
   answer:'A',explain:'列表推导式 + 函数过滤：对 nums 中每个 x，如果 is_even(x) 为 True 就保留。',hint:'函数可以用在条件过滤中'},

  {id:'L4_025',type:'choice',difficulty:1,xp:10,
   title:'以下哪个关于函数的说法是错误的？',code:null,
   options:[{key:'A',text:'函数可以没有参数'},{key:'B',text:'函数可以返回多个值'},{key:'C',text:'函数内不能调用其他函数'},{key:'D',text:'函数名可以赋值给变量'}],
   answer:'C',explain:'函数内完全可以调用其他函数，包括调用自己（递归）。其他三个说法都是正确的。',hint:'函数之间可以互相调用'},
];
