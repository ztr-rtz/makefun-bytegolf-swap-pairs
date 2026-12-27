import f from'fs'
f.globSync('/input/*.in').map(x=>f.writeFileSync(`/output${x.slice(6,-2)}out`,`${f.readFileSync(x)}`.replace(/(.)(.)/gu,'$2$1')))