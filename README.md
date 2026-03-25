<div align="center">

```
██████╗ ████████╗██╗  ██╗
██╔══██╗╚══██╔══╝╚██╗██╔╝
██║  ██║   ██║    ╚███╔╝ 
██║  ██║   ██║    ██╔██╗ 
██████╔╝   ██║   ██╔╝ ██╗
╚═════╝    ╚═╝   ╚═╝  ╚═╝
devtools-cli
```

**Every tool you reach for. One command away.**

![Node](https://img.shields.io/badge/node-18+-brightgreen?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)
![CLI](https://img.shields.io/badge/cli-dtx-orange?style=flat-square)

</div>

---

`dtx` is a zero-friction CLI toolkit for developers. Hash strings, encode/decode, format JSON, scan ports, generate UUIDs — all without leaving your terminal.

## ✦ Install

```bash
git clone https://github.com/YOUR_USERNAME/devtools-cli
cd devtools-cli
npm install
npm link
```

## ✦ Commands

### JSON
```bash
dtx json fmt '{"a":1,"b":2}'          # pretty print
dtx json fmt '{"a":1}' --compact       # compact
dtx json validate '{"x": true}'        # validate
dtx json keys '{"name":"alex","age":5}' # list keys
```

### Encode / Decode
```bash
dtx encode b64 "hello world"           # base64 encode
dtx encode b64d "aGVsbG8gd29ybGQ="    # base64 decode
dtx encode url "hello world&more"      # URL encode
dtx encode urld "hello%20world"        # URL decode
dtx encode hex "secret"                # to hex
```

### Hash
```bash
dtx hash "my string"                   # sha256 (default)
dtx hash "my string" --algo md5        # md5
dtx hash "my string" --algo sha512     # sha512
```

### Time
```bash
dtx time now                           # ISO, Unix, UTC, Local
dtx time from 1700000000               # parse unix timestamp
```

### UUID
```bash
dtx uuid                               # one UUID
dtx uuid --count 10                    # ten UUIDs
```

### Port
```bash
dtx port check google.com 443          # check single port
dtx port scan localhost                # scan common ports
```

## ✦ Structure

```
src/
├── index.js          # entrypoint
└── commands/
    ├── json.js
    ├── encode.js
    ├── hash.js
    ├── time.js
    ├── uuid.js
    └── port.js
```

## ✦ Tip

Pipe friendly — most commands accept stdin. Works well with [TSTNT](https://tstnt.lol) scripts for automation.

---

<div align="center">

MIT License · PRs welcome

</div>
