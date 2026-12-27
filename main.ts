import f from'fs'
f.globSync('/input/*.in').map(n=>f.writeFileSync('/output'+n.slice(6,-2)+'out',(''+f.readFileSync(n)).replace(/(.)(.)/gu,'$2$1')))
