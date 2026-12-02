export function AdMavenHead() {
  if (process.env.GOFURRY_ADMAVEN_ENABLED !== 'true') return null

  return <script data-cfasync="false" async src="//dcbbwymp1bhlf.cloudfront.net/?wbbcd=1737682" />
}
