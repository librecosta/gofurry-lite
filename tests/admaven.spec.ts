import { expect, test } from '@playwright/test'

const enabled = process.env.GOFURRY_ADMAVEN_ENABLED === 'true'
const placement = '//dcbbwymp1bhlf.cloudfront.net/?wbbcd=1737682'

test('both language roots emit one official async AdMaven script only when enabled', async ({ request }) => {
  for (const path of ['/', '/zh']) {
    const response = await request.get(path)
    expect(response.ok()).toBe(true)
    const html = await response.text()
    const scripts = (html.match(/<script\b[^>]*>/g) ?? []).filter((tag) => tag.includes(`src="${placement}"`))
    expect(scripts).toHaveLength(enabled ? 1 : 0)
    if (enabled) {
      expect(scripts[0]).toMatch(/\basync(?:="")?(?=\s|>)/)
      expect(scripts[0]).toMatch(/\bdata-cfasync="false"[^>]*\bsrc=/)
      expect(html.match(/<head>[\s\S]*?<\/head>/)?.[0]).toContain(scripts[0])
    }
  }
})

test('search still works when the AdMaven script request fails', async ({ page }) => {
  const requests: string[] = []
  await page.route((url) => url.hostname === 'dcbbwymp1bhlf.cloudfront.net', async (route) => {
    requests.push(route.request().url())
    await route.abort()
  })
  await page.goto('/')
  await page.getByRole('searchbox').fill('wilddream')
  const result = page.locator('[data-results="sites"] a[href="/site/105"]')
  await expect(result).toBeVisible()
  await expect(page.locator(`head script[src="${placement}"]`)).toHaveCount(enabled ? 1 : 0)
  expect(requests).toEqual(enabled ? [`http:${placement}`] : [])
  await result.click()
  await expect(page).toHaveURL('/site/105')
})
