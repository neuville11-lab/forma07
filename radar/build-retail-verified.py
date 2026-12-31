"""Generate the public Radar exact-retail cache after a Force07 audit.
Usage: python build-retail-verified.py audit.json 2026-12-31T10:06:00+01:00 >retail-verificado.json
Only freshly checked exact rows; never carry forward pending rows.
"""
import json,sys,datetime
audit=json.load(open(sys.argv[1])); stamp=sys.argv[2];dt=datetime.datetime.fromisoformat(stamp);assert dt.tzinfo
out=[]
for r in audit:
 if r.get('state')!='exact' or r.get('shop') in ('SNIPES','Widilo') or not r.get('sizes'):continue
 o=r['offer']; size=sorted(set(map(str,r['sizes'])),key=float)
 if not (isinstance(r['price'],(int,float)) and r['price']>0 and r['url'].startswith('https://')):continue
 out.append(dict(sku=r['sku'],shop=r['shop'],url=r['url'],price=r['price'],sizes=size,note=o[4]))
json.dump(dict(version=1,checkedAt=stamp,offers=out),sys.stdout,ensure_ascii=False,separators=(',',':')); print()
