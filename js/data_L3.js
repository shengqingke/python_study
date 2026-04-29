/**
 * L3 - 控制流 (25题)
 */
PyQuiz.questions[3] = [
  {id:'L3_001',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"x = 10\nif x > 5:\n    print('大')\nelse:\n    print('小')",
   options:[{key:'A',text:'大'},{key:'B',text:'小'},{key:'C',text:'大\\n小'},{key:'D',text:'报错'}],
   answer:'A',explain:'x=10 大于 5，条件为 True，执行 if 分支输出"大"。',hint:'10 比 5 大吗？'},

  {id:'L3_002',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"score = 75\nif score >= 90:\n    print('优秀')\nelif score >= 60:\n    print('及格')\nelse:\n    print('不及格')",
   options:[{key:'A',text:'优秀'},{key:'B',text:'及格'},{key:'C',text:'不及格'},{key:'D',text:'优秀\\n及格'}],
   answer:'B',explain:'75 不满足 >=90，但满足 >=60，所以执行 elif 分支输出"及格"。',hint:'从上往下依次判断'},

  {id:'L3_003',type:'choice',difficulty:1,xp:10,
   title:'Python 中表示"并且"的逻辑运算符是？',code:null,
   options:[{key:'A',text:'&&'},{key:'B',text:'and'},{key:'C',text:'AND'},{key:'D',text:'&'}],
   answer:'B',explain:'Python 使用英文单词 and、or、not 作为逻辑运算符，而不是 &&、||、! 。',hint:'Python 喜欢用英文单词'},

  {id:'L3_004',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"for i in range(3):\n    print(i)",
   options:[{key:'A',text:'1 2 3'},{key:'B',text:'0 1 2'},{key:'C',text:'0 1 2 3'},{key:'D',text:'报错'}],
   answer:'B',explain:'range(3) 生成 0, 1, 2（不包含 3）。每行输出一个数字。',hint:'range 从 0 开始'},

  {id:'L3_005',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"for i in range(1, 4):\n    print(i)",
   options:[{key:'A',text:'1 2 3'},{key:'B',text:'1 2 3 4'},{key:'C',text:'0 1 2 3'},{key:'D',text:'报错'}],
   answer:'A',explain:'range(1, 4) 从 1 开始到 4 之前结束，即 1, 2, 3。',hint:'range 的结束值不包含在内'},

  {id:'L3_006',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
   options:[{key:'A',text:'6'},{key:'B',text:'10'},{key:'C',text:'15'},{key:'D',text:'21'}],
   answer:'C',explain:'1+2+3+4+5 = 15。+= 是累加运算符。',hint:'算一下 1 到 5 的和'},

  {id:'L3_007',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"i = 1\nwhile i <= 3:\n    print(i)\n    i += 1",
   options:[{key:'A',text:'1 2 3'},{key:'B',text:'1 2 3 4'},{key:'C',text:'1 2'},{key:'D',text:'死循环'}],
   answer:'A',explain:'i 从 1 开始，每次加 1，当 i>3 时循环停止。输出 1, 2, 3。',hint:'注意 i += 1 让 i 每次增加'},

  {id:'L3_008',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"for i in range(5):\n    if i == 3:\n        break\n    print(i)",
   options:[{key:'A',text:'0 1 2'},{key:'B',text:'0 1 2 3'},{key:'C',text:'0 1 2 4'},{key:'D',text:'0 1 2 3 4'}],
   answer:'A',explain:'当 i==3 时 break 跳出循环，所以只输出 0, 1, 2。',hint:'break 会立即结束整个循环'},

  {id:'L3_009',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"for i in range(5):\n    if i == 3:\n        continue\n    print(i)",
   options:[{key:'A',text:'0 1 2'},{key:'B',text:'0 1 2 4'},{key:'C',text:'0 1 2 3 4'},{key:'D',text:'3'}],
   answer:'B',explain:'continue 跳过当前迭代，当 i==3 时跳过 print，继续下一次循环。输出 0,1,2,4。',hint:'continue 只跳过当次，不结束循环'},

  {id:'L3_010',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"fruits = ['apple', 'banana', 'cherry']\nfor f in fruits:\n    print(f)",
   options:[{key:'A',text:'apple banana cherry'},{key:'B',text:"['apple','banana','cherry']"},{key:'C',text:'0 1 2'},{key:'D',text:'报错'}],
   answer:'A',explain:'for...in 可以直接遍历列表中的每个元素，每次 f 就是列表中的一个水果名。',hint:'for 可以直接遍历列表'},

  {id:'L3_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = 5\nif x > 3 and x < 10:\n    print('Yes')\nelse:\n    print('No')",
   options:[{key:'A',text:'Yes'},{key:'B',text:'No'},{key:'C',text:'True'},{key:'D',text:'报错'}],
   answer:'A',explain:'x=5，满足 x>3 且 x<10，and 两侧都为 True，所以输出 Yes。',hint:'and 需要两个条件都满足'},

  {id:'L3_012',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = 15\nif x > 10:\n    print('A')\nif x > 5:\n    print('B')",
   options:[{key:'A',text:'A'},{key:'B',text:'B'},{key:'C',text:'A\\nB'},{key:'D',text:'报错'}],
   answer:'C',explain:'这是两个独立的 if（不是 if-elif），两个条件都满足，所以 A 和 B 都输出。',hint:'两个 if 是独立的判断'},

  {id:'L3_013',type:'choice',difficulty:2,xp:15,
   title:'哪个选项能正确表示"x 在 1 到 10 之间"？',code:null,
   options:[{key:'A',text:'1 < x < 10'},{key:'B',text:'x > 1 and x < 10'},{key:'C',text:'x in range(1,10)'},{key:'D',text:'以上都可以'}],
   answer:'D',explain:'Python 支持链式比较 1 < x < 10，也可以用 and 连接，还可以用 in range()，三种都正确。',hint:'Python 比较灵活哦'},

  {id:'L3_014',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"for i in range(3):\n    for j in range(2):\n        print(i, j)",
   options:[{key:'A',text:'输出 6 行'},{key:'B',text:'输出 3 行'},{key:'C',text:'输出 2 行'},{key:'D',text:'报错'}],
   answer:'A',explain:'嵌套循环：外层 3 次 × 内层 2 次 = 6 次，输出 6 行。',hint:'嵌套循环的次数是相乘的'},

  {id:'L3_015',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"nums = [1, 2, 3, 4, 5]\neven = []\nfor n in nums:\n    if n % 2 == 0:\n        even.append(n)\nprint(even)",
   options:[{key:'A',text:'[2, 4]'},{key:'B',text:'[1, 3, 5]'},{key:'C',text:'[1, 2, 3, 4, 5]'},{key:'D',text:'[]'}],
   answer:'A',explain:'n % 2 == 0 判断偶数，2 和 4 满足条件被加入 even 列表。',hint:'% 2 == 0 是判断偶数的常用方法'},

  {id:'L3_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = 0\nif x:\n    print('True')\nelse:\n    print('False')",
   options:[{key:'A',text:'True'},{key:'B',text:'False'},{key:'C',text:'0'},{key:'D',text:'报错'}],
   answer:'B',explain:'在 Python 中，0 被视为 False。所以 if 0 等同于 if False，走 else 分支。',hint:'0 在布尔上下文中是什么？'},

  {id:'L3_017',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"result = 'Yes' if 10 > 5 else 'No'\nprint(result)",
   options:[{key:'A',text:'Yes'},{key:'B',text:'No'},{key:'C',text:'True'},{key:'D',text:'报错'}],
   answer:'A',explain:'这是三元表达式：条件为 True 时取 if 前面的值。10>5 为 True，所以 result = "Yes"。',hint:'这是 Python 的三元表达式'},

  {id:'L3_018',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"for i in range(1, 4):\n    if i == 2:\n        continue\n    for j in range(1, 3):\n        print(i * j)",
   options:[{key:'A',text:'1 2 3 6'},{key:'B',text:'1 2 2 4 3 6'},{key:'C',text:'1 2 6'},{key:'D',text:'1 3 6'}],
   answer:'A',explain:'i=1 时输出 1,2；i=2 时 continue 跳过；i=3 时输出 3,6。共输出 1,2,3,6。',hint:'continue 跳过了 i=2 的整个内层循环'},

  {id:'L3_019',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"count = 0\nfor c in 'Hello':\n    count += 1\nprint(count)",
   options:[{key:'A',text:'4'},{key:'B',text:'5'},{key:'C',text:'1'},{key:'D',text:'报错'}],
   answer:'B',explain:'for 循环遍历字符串的每个字符，Hello 有 5 个字符，count 最终为 5。',hint:'字符串也可以被 for 遍历'},

  {id:'L3_020',type:'choice',difficulty:1,xp:10,
   title:'range(0, 10, 2) 会生成哪些数字？',code:null,
   options:[{key:'A',text:'0,2,4,6,8'},{key:'B',text:'0,2,4,6,8,10'},{key:'C',text:'2,4,6,8,10'},{key:'D',text:'0,1,2,3,4'}],
   answer:'A',explain:'range(0, 10, 2) 从 0 开始到 10 之前，步长 2。即 0,2,4,6,8。',hint:'第三个参数是步长'},

  {id:'L3_021',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"x = [1, 2, 3]\nif 2 in x:\n    print('找到了')\nelse:\n    print('没找到')",
   options:[{key:'A',text:'找到了'},{key:'B',text:'没找到'},{key:'C',text:'True'},{key:'D',text:'报错'}],
   answer:'A',explain:'in 运算符可以检查元素是否在列表中。2 在 [1,2,3] 里，所以输出"找到了"。',hint:'in 可以检查成员关系'},

  {id:'L3_022',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"n = 5\nresult = 1\nfor i in range(1, n + 1):\n    result *= i\nprint(result)",
   options:[{key:'A',text:'15'},{key:'B',text:'120'},{key:'C',text:'5'},{key:'D',text:'24'}],
   answer:'B',explain:'这是计算阶乘：1×2×3×4×5 = 120。',hint:'result *= i 等于 result = result * i'},

  {id:'L3_023',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"for i in range(3):\n    pass\nprint('done')",
   options:[{key:'A',text:'0 1 2 done'},{key:'B',text:'done'},{key:'C',text:'报错'},{key:'D',text:'什么都不输出'}],
   answer:'B',explain:'pass 是空操作，循环体什么都不做。循环结束后执行 print，输出 done。',hint:'pass 是"什么都不做"的占位符'},

  {id:'L3_024',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"x = 10\nwhile x > 0:\n    x -= 3\nprint(x)",
   options:[{key:'A',text:'1'},{key:'B',text:'0'},{key:'C',text:'-2'},{key:'D',text:'报错'}],
   answer:'C',explain:'x: 10→7→4→1→-2。当 x=-2 时不满足 x>0，循环结束，输出 -2。',hint:'循环什么时候停？'},

  {id:'L3_025',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"for i in range(5):\n    if i % 2 == 0:\n        print(i, end=' ')",
   options:[{key:'A',text:'0 2 4'},{key:'B',text:'1 3'},{key:'C',text:'0 1 2 3 4'},{key:'D',text:'2 4'}],
   answer:'A',explain:'i % 2 == 0 筛选偶数，end=" " 让 print 不换行用空格分隔。输出 0 2 4。',hint:'end 参数可以改变 print 的结尾字符'},
];
