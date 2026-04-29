/**
 * L5 - 数据结构 (25题)
 */
PyQuiz.questions[5] = [
  {id:'L5_001',type:'choice',difficulty:1,xp:10,
   title:'以下哪个是 Python 列表的正确写法？',code:null,
   options:[{key:'A',text:'{1, 2, 3}'},{key:'B',text:'[1, 2, 3]'},{key:'C',text:'(1, 2, 3)'},{key:'D',text:'<1, 2, 3>'}],
   answer:'B',explain:'列表用方括号 []，集合用花括号 {}，元组用圆括号 ()。',hint:'方括号是列表的标志'},

  {id:'L5_002',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"lst = [10, 20, 30]\nprint(lst[1])",
   options:[{key:'A',text:'10'},{key:'B',text:'20'},{key:'C',text:'30'},{key:'D',text:'报错'}],
   answer:'B',explain:'列表索引从 0 开始，lst[1] 是第二个元素 20。',hint:'索引 1 是第几个元素？'},

  {id:'L5_003',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"lst = [1, 2, 3]\nlst.append(4)\nprint(lst)",
   options:[{key:'A',text:'[1, 2, 3, 4]'},{key:'B',text:'[4, 1, 2, 3]'},{key:'C',text:'[1, 2, 3]'},{key:'D',text:'4'}],
   answer:'A',explain:'append() 在列表末尾添加元素。',hint:'append 是"追加"的意思'},

  {id:'L5_004',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [3, 1, 4, 1, 5]\nlst.sort()\nprint(lst)",
   options:[{key:'A',text:'[3, 1, 4, 1, 5]'},{key:'B',text:'[1, 1, 3, 4, 5]'},{key:'C',text:'[5, 4, 3, 1, 1]'},{key:'D',text:'报错'}],
   answer:'B',explain:'sort() 对列表原地排序，默认升序。',hint:'sort 默认从小到大排'},

  {id:'L5_005',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [1, 2, 3, 4, 5]\nprint(lst[1:4])",
   options:[{key:'A',text:'[1, 2, 3, 4]'},{key:'B',text:'[2, 3, 4]'},{key:'C',text:'[2, 3, 4, 5]'},{key:'D',text:'[1, 2, 3]'}],
   answer:'B',explain:'切片 [1:4] 取索引 1、2、3（不含 4）的元素，即 [2, 3, 4]。',hint:'切片是左闭右开的'},

  {id:'L5_006',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"squares = [x**2 for x in range(5)]\nprint(squares)",
   options:[{key:'A',text:'[0, 1, 4, 9, 16]'},{key:'B',text:'[1, 4, 9, 16, 25]'},{key:'C',text:'[0, 1, 2, 3, 4]'},{key:'D',text:'报错'}],
   answer:'A',explain:'列表推导式：对 0-4 每个数求平方。0²=0, 1²=1, 2²=4, 3²=9, 4²=16。',hint:'range(5) 从 0 到 4'},

  {id:'L5_007',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"t = (1, 2, 3)\nt[0] = 10\nprint(t)",
   options:[{key:'A',text:'(10, 2, 3)'},{key:'B',text:'(1, 2, 3)'},{key:'C',text:'报错'},{key:'D',text:'[10, 2, 3]'}],
   answer:'C',explain:'元组是不可变的，不能修改元素。会抛出 TypeError。',hint:'元组和列表的最大区别是什么？'},

  {id:'L5_008',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"d = {'name': 'Tom', 'age': 20}\nprint(d['name'])",
   options:[{key:'A',text:'Tom'},{key:'B',text:'name'},{key:'C',text:"{'name': 'Tom'}"},{key:'D',text:'报错'}],
   answer:'A',explain:"用键 'name' 访问字典，得到对应的值 'Tom'。",hint:'字典用键来查找值'},

  {id:'L5_009',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"d = {'a': 1, 'b': 2}\nd['c'] = 3\nprint(len(d))",
   options:[{key:'A',text:'2'},{key:'B',text:'3'},{key:'C',text:'报错'},{key:'D',text:"{'a':1,'b':2,'c':3}"}],
   answer:'B',explain:"给字典添加新键值对 'c': 3，字典变成 3 个元素。",hint:'字典可以直接添加新键'},

  {id:'L5_010',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"d = {'x': 1, 'y': 2, 'z': 3}\nprint(list(d.keys()))",
   options:[{key:'A',text:"['x', 'y', 'z']"},{key:'B',text:'[1, 2, 3]'},{key:'C',text:"[('x',1),('y',2),('z',3)]"},{key:'D',text:'报错'}],
   answer:'A',explain:'d.keys() 返回字典的所有键。',hint:'keys 是"键"的意思'},

  {id:'L5_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"d = {'a': 1, 'b': 2}\nprint(d.get('c', 0))",
   options:[{key:'A',text:'报错'},{key:'B',text:'None'},{key:'C',text:'0'},{key:'D',text:'c'}],
   answer:'C',explain:"get() 查找键，不存在时返回默认值 0。比 d['c'] 安全，不会报错。",hint:'get 的第二个参数是默认值'},

  {id:'L5_012',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"s = {1, 2, 3, 2, 1}\nprint(s)",
   options:[{key:'A',text:'{1, 2, 3, 2, 1}'},{key:'B',text:'{1, 2, 3}'},{key:'C',text:'[1, 2, 3]'},{key:'D',text:'报错'}],
   answer:'B',explain:'集合自动去重，重复元素只保留一个。',hint:'集合的最大特点是什么？'},

  {id:'L5_013',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a & b)",
   options:[{key:'A',text:'{1, 2, 3, 4}'},{key:'B',text:'{2, 3}'},{key:'C',text:'{1, 4}'},{key:'D',text:'报错'}],
   answer:'B',explain:'& 是集合的交集运算，取两个集合都有的元素：{2, 3}。',hint:'& 在集合中表示交集'},

  {id:'L5_014',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a | b)",
   options:[{key:'A',text:'{1, 2, 3, 4}'},{key:'B',text:'{2, 3}'},{key:'C',text:'{1, 4}'},{key:'D',text:'报错'}],
   answer:'A',explain:'| 是集合的并集运算，合并两个集合的所有元素（去重）。',hint:'| 在集合中表示并集'},

  {id:'L5_015',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [1, 2, 3]\nlst.insert(1, 10)\nprint(lst)",
   options:[{key:'A',text:'[1, 10, 2, 3]'},{key:'B',text:'[10, 1, 2, 3]'},{key:'C',text:'[1, 2, 10, 3]'},{key:'D',text:'[1, 2, 3, 10]'}],
   answer:'A',explain:'insert(1, 10) 在索引 1 的位置插入 10，原来的元素后移。',hint:'第一个参数是插入位置'},

  {id:'L5_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [1, 2, 3, 4, 5]\nlst.pop(2)\nprint(lst)",
   options:[{key:'A',text:'[1, 2, 4, 5]'},{key:'B',text:'[1, 3, 4, 5]'},{key:'C',text:'[1, 2, 3, 4]'},{key:'D',text:'[1, 2, 3, 5]'}],
   answer:'A',explain:'pop(2) 删除索引 2 的元素（即 3），列表变成 [1, 2, 4, 5]。',hint:'pop 的参数是索引不是值'},

  {id:'L5_017',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"for k, v in {'a': 1, 'b': 2}.items():\n    print(k, v)",
   options:[{key:'A',text:'a 1\\nb 2'},{key:'B',text:"('a', 1)\\n('b', 2)"},{key:'C',text:'a b\\n1 2'},{key:'D',text:'报错'}],
   answer:'A',explain:'items() 返回键值对，用 k, v 解包。每行输出一个键和对应的值。',hint:'items 可以同时遍历键和值'},

  {id:'L5_018',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [[1, 2], [3, 4], [5, 6]]\nprint(lst[1][0])",
   options:[{key:'A',text:'1'},{key:'B',text:'2'},{key:'C',text:'3'},{key:'D',text:'4'}],
   answer:'C',explain:'lst[1] 是 [3, 4]，再取 [0] 是 3。嵌套列表用多个索引访问。',hint:'先取外层索引再取内层'},

  {id:'L5_019',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"d = {}\nfor c in 'hello':\n    d[c] = d.get(c, 0) + 1\nprint(d['l'])",
   options:[{key:'A',text:'1'},{key:'B',text:'2'},{key:'C',text:'3'},{key:'D',text:'报错'}],
   answer:'B',explain:"统计字符频率：'hello' 中 'l' 出现 2 次。get(c, 0) 不存在时返回 0。",hint:'这是一个字符计数程序'},

  {id:'L5_020',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
   options:[{key:'A',text:'[1, 2, 3]'},{key:'B',text:'[1, 2, 3, 4]'},{key:'C',text:'[4]'},{key:'D',text:'报错'}],
   answer:'B',explain:'b = a 不是复制列表，而是让 b 指向同一个列表。修改 b 就是修改 a。',hint:'列表赋值是引用而不是复制'},

  {id:'L5_021',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"a = [1, 2, 3]\nb = a.copy()\nb.append(4)\nprint(a)",
   options:[{key:'A',text:'[1, 2, 3]'},{key:'B',text:'[1, 2, 3, 4]'},{key:'C',text:'[4]'},{key:'D',text:'报错'}],
   answer:'A',explain:'copy() 创建列表的浅拷贝，b 是独立的。修改 b 不影响 a。',hint:'copy 创建独立的副本'},

  {id:'L5_022',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"words = ['hello', 'world', 'python']\nresult = '-'.join(words)\nprint(result)",
   options:[{key:'A',text:'hello-world-python'},{key:'B',text:"['hello','world','python']"},{key:'C',text:'helloworldpython'},{key:'D',text:'报错'}],
   answer:'A',explain:"join() 用分隔符连接列表中的字符串。'-' 作为分隔符。",hint:'join 是 split 的反操作'},

  {id:'L5_023',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [3, 1, 4, 1, 5]\nprint(sorted(lst))\nprint(lst)",
   options:[{key:'A',text:'[1,1,3,4,5]\\n[1,1,3,4,5]'},{key:'B',text:'[1,1,3,4,5]\\n[3,1,4,1,5]'},{key:'C',text:'[3,1,4,1,5]\\n[1,1,3,4,5]'},{key:'D',text:'报错'}],
   answer:'B',explain:'sorted() 返回新的排序列表，不修改原列表。原 lst 保持不变。',hint:'sorted 和 sort 有什么区别？'},

  {id:'L5_024',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"lst = [1, 2, 3, 4, 5]\nprint(lst[::-1])",
   options:[{key:'A',text:'[5, 4, 3, 2, 1]'},{key:'B',text:'[1, 2, 3, 4, 5]'},{key:'C',text:'5'},{key:'D',text:'报错'}],
   answer:'A',explain:'[::-1] 步长为 -1，反转列表。',hint:'[::-1] 是反转的常用写法'},

  {id:'L5_025',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"pairs = [(1,'b'), (3,'a'), (2,'c')]\npairs.sort(key=lambda x: x[1])\nprint(pairs[0])",
   options:[{key:'A',text:"(1, 'b')"},{key:'B',text:"(3, 'a')"},{key:'C',text:"(2, 'c')"},{key:'D',text:'报错'}],
   answer:'B',explain:"按每个元组的第二个元素排序。'a'<'b'<'c'，所以 (3,'a') 排第一。",hint:'key 参数决定排序依据'},
];
