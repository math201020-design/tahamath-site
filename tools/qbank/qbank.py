#!/usr/bin/env python3
"""فلتر بنك الأسئلة: python3 qbank.py [--lesson 4-1] [--source book|authored] [--outcome نص] [--used exit-ticket-4-1] [--haykal] [--csv]
يقرأ كل ملفات qbank-*.json في المجلد نفسه ويطبع الأسئلة المطابقة (مصدرها بالكتاب أولاً)."""
import json,glob,sys,argparse,os
a=argparse.ArgumentParser();a.add_argument('--lesson');a.add_argument('--source');a.add_argument('--outcome');a.add_argument('--used');a.add_argument('--haykal',action='store_true');a.add_argument('--csv',action='store_true')
x=a.parse_args();rows=[]
for f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)),'qbank-*.json'))): rows+=json.load(open(f,encoding='utf-8'))
for r in rows:
    if x.lesson and r['lesson']!=x.lesson: continue
    if x.source and r['source']!=x.source: continue
    if x.outcome and x.outcome not in r['outcome']: continue
    if x.used and x.used not in r['used_in']: continue
    if x.haykal and not r['haykal_candidate']: continue
    print((';'.join([r['id'],r['source_label'],r['outcome_code']+' '+r['outcome'],r['text']]) if x.csv else '%s | %s | %s %s\n   %s'%(r['id'],r['source_label'],r['outcome_code'],r['outcome'],r['text'])))
