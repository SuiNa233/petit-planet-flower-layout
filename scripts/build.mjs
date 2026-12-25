import { build } from 'esbuild'
import { access, readFile, stat } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const entry = path.join(root, 'src', 'client.jsx')
const outfile = path.join(root, 'client.js')

await build({
  entryPoints: [entry],
  outfile,
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  external: ['react'],
  jsxFactory: 'React.createElement',
  jsxFragment: 'React.Fragment',
  legalComments: 'none',
  logLevel: 'info',
  banner: {
    js: '/* 星布谷地鲜花杂交排阵计算器 · 客户端 bundle（由 scripts/build.mjs 从 src/client.jsx 生成） */',
  },
})

const required = ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/zh.json', 'locale/en.json']
for (const relative of required) {
  await access(path.join(root, relative))
}
const code = await readFile(outfile, 'utf8')
if (!code.includes('window.__ModuleLoader__.load') || !code.includes('"react"')) {
  throw new Error('client.js 未保留模块加载器包装或 React 外部依赖')
}
const info = await stat(outfile)
console.log(`Built client.js (${(info.size / 1024).toFixed(1)} KiB); all runtime entries exist.`)
