/**
 * L6 - 文件操作 (20题)
 */
PyQuiz.questions[6] = [
  {id:'L6_001',type:'choice',difficulty:1,xp:10,
   title:'打开文件的内置函数是？',code:null,
   options:[{key:'A',text:'file()'},{key:'B',text:'open()'},{key:'C',text:'read()'},{key:'D',text:'load()'}],
   answer:'B',explain:'Python 使用 open() 函数打开文件。',hint:'最直觉的函数名'},

  {id:'L6_002',type:'choice',difficulty:1,xp:10,
   title:"open('test.txt', 'r') 中 'r' 表示什么？",code:null,
   options:[{key:'A',text:'写入模式'},{key:'B',text:'追加模式'},{key:'C',text:'只读模式'},{key:'D',text:'二进制模式'}],
   answer:'C',explain:"'r' = read，只读模式。'w' 是写入，'a' 是追加，'b' 是二进制。",hint:'r 是 read 的缩写'},

  {id:'L6_003',type:'choice',difficulty:1,xp:10,
   title:'推荐用哪种方式打开文件？',code:null,
   options:[{key:'A',text:"f = open('file.txt')"},{key:'B',text:"with open('file.txt') as f:"},{key:'C',text:"file('file.txt')"},{key:'D',text:'没有区别'}],
   answer:'B',explain:'with 语句会自动关闭文件，即使出现异常也能正确释放资源。是推荐的最佳实践。',hint:'哪种方式能自动关闭文件？'},

  {id:'L6_004',type:'output',difficulty:2,xp:15,
   title:'以下代码做了什么？',code:"with open('test.txt', 'w') as f:\n    f.write('Hello')",
   options:[{key:'A',text:'读取文件内容'},{key:'B',text:'创建/覆盖文件并写入 Hello'},{key:'C',text:'在文件末尾追加 Hello'},{key:'D',text:'报错'}],
   answer:'B',explain:"'w' 模式会创建新文件或覆盖已有文件，然后写入内容。",hint:'w 是 write 的缩写'},

  {id:'L6_005',type:'choice',difficulty:2,xp:15,
   title:"如果想在文件末尾追加内容，应该用什么模式？",code:null,
   options:[{key:'A',text:"'r'"},{key:'B',text:"'w'"},{key:'C',text:"'a'"},{key:'D',text:"'x'"}],
   answer:'C',explain:"'a' = append（追加模式），在文件末尾添加内容，不会覆盖原有内容。",hint:'a 是 append 的缩写'},

  {id:'L6_006',type:'choice',difficulty:1,xp:10,
   title:'Python 中捕获异常的关键字是？',code:null,
   options:[{key:'A',text:'try...catch'},{key:'B',text:'try...except'},{key:'C',text:'try...handle'},{key:'D',text:'catch...throw'}],
   answer:'B',explain:'Python 使用 try...except 捕获异常。catch 是 Java/JS 的写法。',hint:'Python 用的不是 catch'},

  {id:'L6_007',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    x = 1 / 0\nexcept ZeroDivisionError:\n    print('不能除以零')",
   options:[{key:'A',text:'报错崩溃'},{key:'B',text:'不能除以零'},{key:'C',text:'0'},{key:'D',text:'inf'}],
   answer:'B',explain:'1/0 触发 ZeroDivisionError，被 except 捕获，执行 print 输出提示信息。',hint:'except 捕获了异常'},

  {id:'L6_008',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    x = int('abc')\nexcept ValueError:\n    print('转换失败')\nexcept:\n    print('其他错误')",
   options:[{key:'A',text:'转换失败'},{key:'B',text:'其他错误'},{key:'C',text:'报错崩溃'},{key:'D',text:'abc'}],
   answer:'A',explain:"int('abc') 无法转换，触发 ValueError，被第一个 except 捕获。",hint:"'abc' 能转成整数吗？"},

  {id:'L6_009',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    x = 10\nexcept:\n    print('错误')\nelse:\n    print('正常')\nfinally:\n    print('结束')",
   options:[{key:'A',text:'错误 结束'},{key:'B',text:'正常 结束'},{key:'C',text:'结束'},{key:'D',text:'正常'}],
   answer:'B',explain:'没有异常时执行 else 块，finally 无论如何都执行。',hint:'else 在没有异常时执行'},

  {id:'L6_010',type:'choice',difficulty:2,xp:15,
   title:'finally 块的作用是？',code:null,
   options:[{key:'A',text:'只在出错时执行'},{key:'B',text:'只在正常时执行'},{key:'C',text:'无论是否出错都执行'},{key:'D',text:'替代 except'}],
   answer:'C',explain:'finally 块无论是否发生异常都会执行，常用于资源清理（如关闭文件）。',hint:'finally 是"最终"的意思'},

  {id:'L6_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    nums = [1, 2, 3]\n    print(nums[5])\nexcept IndexError as e:\n    print('索引错误')",
   options:[{key:'A',text:'报错崩溃'},{key:'B',text:'索引错误'},{key:'C',text:'None'},{key:'D',text:'3'}],
   answer:'B',explain:'nums[5] 超出列表范围，触发 IndexError，被 except 捕获。',hint:'列表只有 3 个元素'},

  {id:'L6_012',type:'choice',difficulty:2,xp:15,
   title:'read() 和 readlines() 的区别是？',code:null,
   options:[{key:'A',text:'read 返回字符串，readlines 返回列表'},{key:'B',text:'完全一样'},{key:'C',text:'read 返回列表，readlines 返回字符串'},{key:'D',text:'read 只读一行'}],
   answer:'A',explain:'read() 返回整个文件内容的字符串，readlines() 返回按行分割的列表。',hint:'lines 暗示返回多行'},

  {id:'L6_013',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    d = {'a': 1}\n    print(d['b'])\nexcept KeyError:\n    print('键不存在')",
   options:[{key:'A',text:'报错崩溃'},{key:'B',text:'键不存在'},{key:'C',text:'None'},{key:'D',text:'1'}],
   answer:'B',explain:"字典中没有键 'b'，触发 KeyError，被 except 捕获。",hint:"字典里有 'b' 这个键吗？"},

  {id:'L6_014',type:'choice',difficulty:2,xp:15,
   title:'如何主动抛出一个异常？',code:null,
   options:[{key:'A',text:"throw Exception('错误')"},{key:'B',text:"raise Exception('错误')"},{key:'C',text:"error('错误')"},{key:'D',text:"except Exception('错误')"}],
   answer:'B',explain:'Python 用 raise 关键字主动抛出异常。throw 是 Java/JS 的用法。',hint:'Python 不用 throw'},

  {id:'L6_015',type:'output',difficulty:2,xp:15,
   title:'以下代码中 with 语句的好处是什么？',code:"with open('data.txt', 'r') as f:\n    content = f.read()",
   options:[{key:'A',text:'让代码更短'},{key:'B',text:'自动关闭文件'},{key:'C',text:'自动创建文件'},{key:'D',text:'提高读取速度'}],
   answer:'B',explain:'with 语句确保即使出现异常，文件也会被正确关闭，避免资源泄漏。',hint:'with 的核心价值是资源管理'},

  {id:'L6_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    result = 10 / 2\nexcept ZeroDivisionError:\n    print('错误')\nelse:\n    print(result)",
   options:[{key:'A',text:'错误'},{key:'B',text:'5.0'},{key:'C',text:'5'},{key:'D',text:'报错'}],
   answer:'B',explain:'10/2=5.0 正常执行没有异常，所以执行 else 块输出 5.0。',hint:'/ 的结果是浮点数'},

  {id:'L6_017',type:'choice',difficulty:3,xp:20,
   title:'以下哪个异常不是 Python 内置的？',code:null,
   options:[{key:'A',text:'ValueError'},{key:'B',text:'TypeError'},{key:'C',text:'NullPointerException'},{key:'D',text:'FileNotFoundError'}],
   answer:'C',explain:'NullPointerException 是 Java 的异常。Python 中对应的是 AttributeError 或 TypeError。',hint:'哪个看起来像 Java？'},

  {id:'L6_018',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"try:\n    x = int('123')\n    print(x)\nexcept ValueError:\n    print('错误')",
   options:[{key:'A',text:'123'},{key:'B',text:'错误'},{key:'C',text:"'123'"},{key:'D',text:'报错'}],
   answer:'A',explain:"'123' 可以正常转为整数 123，没有异常，直接 print 输出。",hint:"'123' 是合法的数字字符串"},

  {id:'L6_019',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return '不能除以零'\n\nprint(safe_divide(10, 0))",
   options:[{key:'A',text:'报错崩溃'},{key:'B',text:'不能除以零'},{key:'C',text:'inf'},{key:'D',text:'0'}],
   answer:'B',explain:'除以零被捕获，函数返回字符串提示而不是崩溃。这就是异常处理的价值。',hint:'except 会捕获异常并返回友好提示'},

  {id:'L6_020',type:'choice',difficulty:2,xp:15,
   title:'以下哪种写法可以捕获多种异常？',code:null,
   options:[{key:'A',text:'except (ValueError, TypeError):'},{key:'B',text:'except ValueError, TypeError:'},{key:'C',text:'except ValueError and TypeError:'},{key:'D',text:'except [ValueError, TypeError]:'}],
   answer:'A',explain:'用元组包裹多个异常类型：except (ValueError, TypeError):',hint:'多个异常要用什么包裹？'},
];
