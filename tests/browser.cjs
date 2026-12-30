const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const root = (process.env.DEMO_ROOT || 'http://127.0.0.1:8080/').replace(/\/?$/, '/')

async function main() {
  const browser = await chromium.launch({ channel:'chrome' })
  try {
    const page = await browser.newPage({ viewport:{width:1280,height:900} })
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    const go = async url => {
      const res = await page.goto(root+url, {waitUntil:'domcontentloaded'})
      if (res) assert.equal(res.status(), 200, url)
      else assert.equal(page.url(), new URL(url,root).href)
    }
    await go('#/v1/oppcost')
    const contents = await page.evaluate(() => {
      const entries = W.vols.flatMap(v=>v.items)
      return {volumes:W.vols.length, items:entries.length, ids:new Set(entries.map(i=>i.id)).size,
              quiz:W.get('quiz').qs.length, diagrams:entries.filter(x=>x.viz).length,
              missing:entries.filter(e=>!document.getElementById(e.id)&&e.v==='v1').map(e=>e.id)}
    })
    assert.equal(contents.volumes,9)
    assert.equal(contents.items,contents.ids)
    assert.equal(contents.quiz,12)
    assert.deepEqual(contents.missing,[])
    await page.click('#btn-search')
    await page.fill('#q','沉没成本')
    await page.locator('#results a').first().click()
    await page.waitForURL(/#\/v[0-9]+\/.+/)
    assert.notEqual(new URL(page.url()).hash,'#/v1/oppcost')
    assert(await page.isHidden('#search'))
    const selected = page.url()
    await page.keyboard.press('/')
    await page.fill('#q','沉没成本')
    await page.press('#q','Enter')
    assert(await page.isHidden('#search'))
    assert.equal(page.url(), selected)
    await go('#/v9/quiz')
    const questions = page.locator('#quiz .quiz')
    assert.equal(await questions.count(),12)
    for (const q of await questions.all()) {
      await q.locator('.opt').first().click()
      assert(await q.locator('.exp').isVisible())
    }
    await page.locator('#selfcheck input').first().check()
    assert.match(await page.innerText('#selfcheck .score'),/1\s*条/)
    console.log('通过 · 搜索、逐题反馈和清单计数',contents)
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error); process.exitCode = 1 })
