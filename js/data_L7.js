/**
 * L7 - 模块与包 (20题)
 */
PyQuiz.questions[7] = [
  {id:'L7_001',type:'choice',difficulty:1,xp:10,
   title:'Python 中导入模块的关键字是？',code:null,
   options:[{key:'A',text:'include'},{key:'B',text:'require'},{key:'C',text:'import'},{key:'D',text:'using'}],
   answer:'C',explain:'Python 使用 import 导入模块。include 是 C 的，require 是 Node.js 的。',hint:'最常见的导入关键字'},

  {id:'L7_002',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"import math\nprint(math.sqrt(16))",
   options:[{key:'A',text:'4.0'},{key:'B',text:'4'},{key:'C',text:'256'},{key:'D',text:'报错'}],
   answer:'A',explain:'math.sqrt() 返回平方根，结果是浮点数。√16 = 4.0。',hint:'sqrt 返回的是浮点数'},

  {id:'L7_003',type:'output',difficulty:1,xp:10,
   title:'以下代码输出什么？',code:"from math import pi\nprint(round(pi, 2))",
   options:[{key:'A',text:'3.14'},{key:'B',text:'3.1415926'},{key:'C',text:'3'},{key:'D',text:'报错'}],
   answer:'A',explain:'from math import pi 直接导入 pi 常量。round(pi, 2) 保留 2 位小数。',hint:'round 的第二个参数是小数位数'},

  {id:'L7_004',type:'choice',difficulty:1,xp:10,
   title:'from math import * 的含义是？',code:null,
   options:[{key:'A',text:'导入 math 模块'},{key:'B',text:'导入 math 中所有内容'},{key:'C',text:'导入乘法运算'},{key:'D',text:'报错'}],
   answer:'B',explain:'* 表示导入模块中所有公开的函数和变量。但不推荐这样做，可能导致命名冲突。',hint:'* 通常表示"所有"'},

  {id:'L7_005',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import random\nrandom.seed(42)\nprint(random.randint(1, 10))",
   options:[{key:'A',text:'每次不同的随机数'},{key:'B',text:'固定输出同一个数'},{key:'C',text:'42'},{key:'D',text:'报错'}],
   answer:'B',explain:'设置 seed(42) 后，随机数序列固定，每次运行结果相同。这用于可复现的测试。',hint:'seed 让随机变得可预测'},

  {id:'L7_006',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import os\nprint(os.path.join('folder', 'file.txt'))",
   options:[{key:'A',text:'folder/file.txt'},{key:'B',text:'folder\\file.txt'},{key:'C',text:'取决于操作系统'},{key:'D',text:'报错'}],
   answer:'C',explain:'os.path.join 根据操作系统自动选择路径分隔符。Windows 用 \\，Linux/Mac 用 /。',hint:'不同系统的路径分隔符不同'},

  {id:'L7_007',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import json\ndata = {'name': 'Tom', 'age': 20}\nresult = json.dumps(data)\nprint(type(result))",
   options:[{key:'A',text:"<class 'dict'>"},{key:'B',text:"<class 'str'>"},{key:'C',text:"<class 'list'>"},{key:'D',text:'报错'}],
   answer:'B',explain:'json.dumps() 将字典转为 JSON 字符串。dumps = dump string。',hint:'dumps 输出的是什么类型？'},

  {id:'L7_008',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import json\ns = '{\"name\": \"Tom\"}'\ndata = json.loads(s)\nprint(data['name'])",
   options:[{key:'A',text:'Tom'},{key:'B',text:"{'name': 'Tom'}"},{key:'C',text:'报错'},{key:'D',text:'name'}],
   answer:'A',explain:"json.loads() 将 JSON 字符串解析为 Python 字典。loads = load string。",hint:'loads 把字符串变成字典'},

  {id:'L7_009',type:'choice',difficulty:2,xp:15,
   title:'import math as m 的作用是？',code:null,
   options:[{key:'A',text:'重命名 math 模块为 m'},{key:'B',text:'只导入 m 函数'},{key:'C',text:'创建 math 的副本'},{key:'D',text:'报错'}],
   answer:'A',explain:'as 给模块起别名。之后用 m.sqrt() 代替 math.sqrt()，更简洁。',hint:'as 是"作为"的意思'},

  {id:'L7_010',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"from datetime import datetime\nnow = datetime.now()\nprint(type(now))",
   options:[{key:'A',text:"<class 'str'>"},{key:'B',text:"<class 'datetime.datetime'>"},{key:'C',text:"<class 'int'>"},{key:'D',text:'报错'}],
   answer:'B',explain:'datetime.now() 返回一个 datetime 对象，表示当前日期和时间。',hint:'now() 返回什么类型？'},

  {id:'L7_011',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import math\nprint(math.ceil(4.1))\nprint(math.floor(4.9))",
   options:[{key:'A',text:'5 4'},{key:'B',text:'4 5'},{key:'C',text:'5 5'},{key:'D',text:'4 4'}],
   answer:'A',explain:'ceil 向上取整 4.1→5，floor 向下取整 4.9→4。',hint:'ceil=天花板，floor=地板'},

  {id:'L7_012',type:'output',difficulty:2,xp:15,
   title:'以下代码做了什么？',code:"import os\nfiles = os.listdir('.')\nprint(type(files))",
   options:[{key:'A',text:"<class 'list'>"},{key:'B',text:"<class 'str'>"},{key:'C',text:"<class 'tuple'>"},{key:'D',text:'报错'}],
   answer:'A',explain:"os.listdir('.') 返回当前目录下所有文件和文件夹的列表。",hint:'listdir 返回的是什么？'},

  {id:'L7_013',type:'choice',difficulty:2,xp:15,
   title:'以下哪个不是 Python 标准库？',code:null,
   options:[{key:'A',text:'os'},{key:'B',text:'json'},{key:'C',text:'numpy'},{key:'D',text:'math'}],
   answer:'C',explain:'numpy 是第三方库，需要 pip install 安装。os、json、math 都是标准库，自带的。',hint:'哪个需要单独安装？'},

  {id:'L7_014',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"from collections import Counter\nc = Counter('abracadabra')\nprint(c.most_common(1))",
   options:[{key:'A',text:"[('a', 5)]"},{key:'B',text:"{'a': 5}"},{key:'C',text:'a'},{key:'D',text:'5'}],
   answer:'A',explain:"Counter 统计字符频率，most_common(1) 返回出现最多的 1 个元素及次数。'a' 出现 5 次。",hint:'most_common 返回列表'},

  {id:'L7_015',type:'choice',difficulty:1,xp:10,
   title:'安装第三方包的命令是？',code:null,
   options:[{key:'A',text:'python install requests'},{key:'B',text:'pip install requests'},{key:'C',text:'import install requests'},{key:'D',text:'npm install requests'}],
   answer:'B',explain:'pip 是 Python 的包管理工具。pip install 用于安装第三方包。npm 是 Node.js 的。',hint:'Python 的包管理器叫什么？'},

  {id:'L7_016',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import sys\nprint(sys.platform)",
   options:[{key:'A',text:'当前操作系统标识'},{key:'B',text:'Python 版本号'},{key:'C',text:'CPU 型号'},{key:'D',text:'报错'}],
   answer:'A',explain:"sys.platform 返回操作系统标识，如 'win32'、'linux'、'darwin'(Mac)。",hint:'platform 是"平台"的意思'},

  {id:'L7_017',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"from string import ascii_lowercase\nprint(ascii_lowercase)",
   options:[{key:'A',text:'abcdefghijklmnopqrstuvwxyz'},{key:'B',text:'ABCDEFGHIJKLMNOPQRSTUVWXYZ'},{key:'C',text:'0123456789'},{key:'D',text:'报错'}],
   answer:'A',explain:'string.ascii_lowercase 包含所有小写英文字母。',hint:'lowercase 是"小写"的意思'},

  {id:'L7_018',type:'choice',difficulty:2,xp:15,
   title:'__name__ == "__main__" 的作用是？',code:null,
   options:[{key:'A',text:'检查文件名'},{key:'B',text:'判断模块是直接运行还是被导入'},{key:'C',text:'定义主函数'},{key:'D',text:'没有实际意义'}],
   answer:'B',explain:'当脚本直接运行时 __name__ 为 "__main__"，被导入时为模块名。常用于区分测试代码。',hint:'这是 Python 最经典的写法之一'},

  {id:'L7_019',type:'output',difficulty:2,xp:15,
   title:'以下代码输出什么？',code:"import math\nprint(hasattr(math, 'sqrt'))",
   options:[{key:'A',text:'True'},{key:'B',text:'False'},{key:'C',text:'sqrt'},{key:'D',text:'报错'}],
   answer:'A',explain:'hasattr() 检查对象是否有某个属性。math 模块有 sqrt 函数，所以返回 True。',hint:'hasattr 是"有属性吗"的意思'},

  {id:'L7_020',type:'output',difficulty:3,xp:20,
   title:'以下代码输出什么？',code:"import re\nresult = re.findall(r'\\d+', 'I have 3 cats and 12 dogs')\nprint(result)",
   options:[{key:'A',text:"['3', '12']"},{key:'B',text:"[3, 12]"},{key:'C',text:'3 12'},{key:'D',text:'报错'}],
   answer:'A',explain:"re.findall 用正则匹配所有数字(\\d+)，返回字符串列表 ['3', '12']。",hint:'findall 返回的是字符串列表'},
];
