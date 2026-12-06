#!/usr/bin/env python3
"""يبني صفحة تذكرة خروج من مواصفات JSON.
الاستعمال: python3 build_ticket.py spec.json
spec: {"lesson":"4-2","label":"A","outcome":"MAT.6.xx التقريب...","slug":"exit-4-2-xxxxxx",
       "questions":[{"r":"من الكتاب: ص236، تمرين 1","t":"نص","o":["..",".."],"a":1,"h":"تلميح","s":["خطوة","خطوة"]}]}
المخرج: site/g12-advanced/t2/<slug>/index.html + تحديث manifest.json.
القواعد: أسئلة الكتاب أولاً بصفحتها وتمرينها؛ المؤلف يُوسم «مشابه لتمرين ..»؛ لا رموز شعب في الملف؛ slug عشوائي غير معلن.
"""
import re,json,sys,os,hashlib
here=os.path.dirname(os.path.abspath(__file__));root=os.path.dirname(os.path.dirname(here))
spec=json.load(open(sys.argv[1],encoding='utf-8'))
t=open(os.path.join(here,'ticket-base.html'),encoding='utf-8').read()
a=t.index('var L=[');b=t.index('var st={')
Q=lambda q:"{r:%s,t:%s,o:%s,a:%s,h:%s,s:%s}"%tuple(json.dumps(q[k],ensure_ascii=False) for k in('r','t','o','a','h','s'))
for q in spec['questions']:
    assert len(q['o'])==4 and 0<=q['a']<4 and q['r'] and q['s'],q
assert len(spec['questions'])==3
s=t[:a]+"var L=[{n:'تذكرة الخروج',q:["+",".join(Q(q) for q in spec['questions'])+"]}];\n"+t[b:]
s=s.replace("outcome='+encodeURIComponent('التقريب الخطي ونيوتن')","outcome='+encodeURIComponent('%s')"%spec['outcome'])
ttl='تذكرة الخروج '+spec['label']
s=s.replace('<title>تذكرة الخروج 4-1 |','<title>%s %s |'%(ttl,spec['lesson'])).replace('تذكرة الخروج • الدرس 4-1','%s • الدرس %s'%(ttl,spec['lesson']))
s=s.replace("lesson=4-1","lesson="+spec['lesson']).replace("'4-1'","'%s'"%spec['lesson'])
assert not re.search(r'12B[BCF]\s*[:=]\s*\S*\d{3}',s)
rel='g12-advanced/t2/%s/index.html'%spec['slug'];p=os.path.join(root,'site',rel)
os.makedirs(os.path.dirname(p),exist_ok=True);open(p,'w',encoding='utf-8').write(s)
mp=os.path.join(root,'manifest.json');m=json.load(open(mp,encoding='utf-8'))
m['files']=[f for f in m['files'] if f['path']!=rel]+[{'path':rel,'src':'site/'+rel,'sha256':hashlib.sha256(s.encode()).hexdigest()}]
json.dump(m,open(mp,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('تم:',rel)
