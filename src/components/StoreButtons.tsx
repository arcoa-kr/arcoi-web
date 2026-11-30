const STORE_LINKS = {
  toss: 'https://tossminiapp.com/s/3lZdMmOx',
}

export default function StoreButtons() {
  return (
    <div>
      <a
        href={STORE_LINKS.toss}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          window.gtag?.('event', 'click_store', {
            app_name: 'arcoi',
            store: 'toss',
            device: window.innerWidth < 640 ? 'mobile' : 'desktop',
          })
        }}
      >
        <img
          src="/Toss.png"
          alt="앱인토스 미니앱 - 아르코이"
          className="h-10"
        />
      </a>
    </div>
  )
}
