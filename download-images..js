const fs = require('node:fs')
const path = require('node:path')

const files = {
  'logo.png': 'https://lh3.googleusercontent.com/aida/ALJJyrDEzNFL78ZM00eFCmdNsQT3Hy_hf4vjiJkNGuC_cC4QAoJvDyudinzQfPUharchu1kknpZ64i9Kbslftpv01hvmL58RmFDiNlNw4Yc0pyo6YMrCzM9qyPVzs3e6u0gQh-44_UFyh2gaFrABTqHM8rPjKdElpLMzl3d56gbFwPyu5JIAewOkQAZ_0AH3m2xnvQc_T5gzD0Ai24RRsk1qILVeqE0_Y0fiNRBGf0uIch1TZCFQfgo6NFQ7zNY',
  'hero.jpg': 'https://lh3.googleusercontent.com/aida/ALJJyrDwxhjXt3zG9-0zzONBbPIW126Z8N0aILZ-6QrXBeAvA-PGbtnNVRh6Xn1Xb5rSeK0HkhHpVqOWssy0QhMZEIveTzOk6DzDmoQPT7VUTmqZ1FnPAKjmjAcGUpT_oQUOM-XEDMg_ax3K2_lYSrk7gRZoNCxG2-QgUmr_-jveSqrxXLCUnBOHfMs8fwqvr8jxLDqzBcscI5iQiR_QcYWsaksD7vsECGRQ8JGx9CIpm6uA5XnSiuApsxtdfuIg2PU',
  'vip.jpg': 'https://lh3.googleusercontent.com/aida/ALJJyrDgjG7vMz_lRz5ZlcTeJMIg0mKkDHmSW7yq7mN56dkszDavtgtCzev42T1MwnaWMLmWDDrt88SC1JEfuRpJA8K83iILoM4yVQd2SuxPQErlOPwCi6zVKVdp3bPFY_tMDGUu-RhCbGlqICCiN5SPRUiepIdtHFLNOrgvKRgkjoWV30M5_rdrTtADY4DyZ0iinyMQaZzEPcEZPIUyAuMr4HqSMQLuaJWzRj0KrLvp_5lgRYSxQFr13OyeKarrhfzfLk8',
  'fuego.jpg': 'https://lh3.googleusercontent.com/aida/ALJJyrCPSJZpFzkCx4TPEJQiBGAaUIXZWOAuXLwsHSHY6z9_9ROiPCuCSIeQhm9OTQAdK60WyGl28fxK9GWmwLDN2bBPHeWKfikn4Vg4lfj3KGzjpeeoGyoBn_v3aOWFDGVUzgwMZ3UuLo8oYIVkhwVC4nZx4jW976dyp8tkamL0ugizkhNzlDRVg7HcIsqCF2CvtmlnipxNf_OkhIowcHgKCGGUwHia-IZfwYp5ZqZHriC7MU_IYpcBq13NwGi2R2SpduXJLvmK',
}

;(async () => {
  fs.mkdirSync('public/img', { recursive: true })

  for (const [name, url] of Object.entries(files)) {
    const res = await fetch(url)
    if (!res.ok) {
      console.error('❌', name, res.status)
      continue
    }
    const buf = Buffer.from(await res.arrayBuffer())
    fs.writeFileSync(path.join('public/img', name), buf)
    console.log('✅', name, (buf.length / 1024).toFixed(0) + ' KB')
  }
})()