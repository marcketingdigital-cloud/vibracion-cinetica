from pathlib import Path
import base64,hashlib
p=Path(__file__).parent/'assets/originales'
for key,name,sha in [('hero','1000495981.png','d5aa30cdd955f795b375e04faa613e3ca89a1f9507dbb427d310866b432ca19e'),('taller','1000495982.png','39b153fa4101036580630ffe2c6a1471879b6f63d87e2bbd2279963954ff17ce')]:
    raw=base64.b64decode(''.join(x.read_text().strip() for x in sorted(p.glob(key+'.*.b64'))),validate=True)
    assert hashlib.sha256(raw).hexdigest()==sha,name
    (p/name).write_bytes(raw)
    print(name,'SHA-256 OK')
