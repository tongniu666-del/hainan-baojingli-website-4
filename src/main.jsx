
import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import './style.css'

const A = '/assets/'

function App() {
  const [page, setPage] = useState('home')
  const [lang, setLang] = useState('zh')

  const go = (target) => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setPage(target)
  }

  const t = {
    zh: {
      home: '首页',
      about: '关于我们',
      products: '产品/服务',
      chairman: '董事长致辞',
      contact: '联系我们',
      heroTitle: 'Bridging Global Trade',
      heroDesc: '海南宝晶利科技有限公司专注于国际大宗商品贸易及日本高端调味品品牌合作，致力于构建连接中国、日本与全球市场的高品质贸易平台。',
      aboutTitle: 'Global Trading\nwith Trust & Precision',
      aboutDesc1: '海南宝晶利科技有限公司是一家立足国际市场的综合贸易企业，主营乙二醇（MEG）、精对苯二甲酸（PTA）等大宗化工商品贸易。',
      aboutDesc2: '同时，公司拥有日本知名调味品品牌的中国市场独家授权，持续推动高品质日本食品进入中国市场。',
      aboutDesc3: '我们坚持日式企业精神中的“匠心、诚信、长期主义”，以稳定供应链与国际化合作能力，为客户创造长期价值。',
      productsTitle: 'Main Business Areas',
      chemical: '大宗化工贸易',
      food: '日本调味品品牌授权',
      brandMore: '点击查看品牌与产品详情',
      back: '返回官网首页',
      chairmanTitle: 'Building Long-Term\nInternational Partnerships',
      contactTitle: 'Get in Touch',
    },
    en: {
      home: 'Home',
      about: 'About',
      products: 'Products',
      chairman: 'Chairman',
      contact: 'Contact',
      heroTitle: 'Bridging Global Trade',
      heroDesc: 'Hainan Baojingli Technology Co., Ltd. focuses on international commodity trading and premium Japanese seasoning brand partnerships, building a high-quality trade platform connecting China, Japan, and global markets.',
      aboutTitle: 'Global Trading\nwith Trust & Precision',
      aboutDesc1: 'Hainan Baojingli Technology Co., Ltd. is an integrated trading company serving international markets, specializing in bulk chemical commodities including MEG and PTA.',
      aboutDesc2: 'The company also holds exclusive authorization for renowned Japanese seasoning brands in China, introducing premium Japanese food products to the market.',
      aboutDesc3: 'Guided by craftsmanship, integrity, and long-term partnership, we create lasting value through stable supply chains and global collaboration.',
      productsTitle: 'Main Business Areas',
      chemical: 'Bulk Chemical Trading',
      food: 'Japanese Seasoning Brand Authorization',
      brandMore: 'View brand and product details',
      back: 'Back to Home',
      chairmanTitle: 'Building Long-Term\nInternational Partnerships',
      contactTitle: 'Get in Touch',
    },
  }[lang]

  const Header = () => (
    <header className="header animate-fade-down">
      <button onClick={() => go('home')} className="brand">
        <span className="brand-cn">海南宝晶利科技有限公司</span>
        <span className="brand-en">HAINAN BAOJINGLI TECHNOLOGY CO., LTD.</span>
      </button>

      <nav>
        <button onClick={() => go('home')} className="nav-link">{t.home}</button>
        <a href="#about" className="nav-link">{t.about}</a>
        <a href="#products" className="nav-link">{t.products}</a>
        <button onClick={() => go('chairman')} className="nav-link">{t.chairman}</button>
        <button onClick={() => go('contact')} className="nav-link">{t.contact}</button>
        <button onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} className="lang-btn">
          {lang === 'zh' ? 'English' : '中文'}
        </button>
      </nav>
    </header>
  )

  const BackButton = () => (
    <button onClick={() => go('home')} className="back-btn">{t.back}</button>
  )

  const ProductGrid = ({ items }) => (
    <section className="product-grid animate-page-in">
      <h3>产品展示</h3>
      <div className="cards three">
        {items.map(([src, title]) => (
          <div key={title} className="product-card">
            <img src={src} alt={title} />
            <p>{title}</p>
          </div>
        ))}
      </div>
    </section>
  )

  if (page === 'chairman') {
    return (
      <Page>
        <SubHeader title="董事长致辞" subtitle="CHAIRMAN MESSAGE" back={<BackButton />} />
        <main className="section beige">
          <div className="two-col animate-page-in">
            <img src={A + 'chairman.jpg'} alt="董事长赵力宾" className="portrait" />
            <div>
              <p className="eyebrow dark">Chairman Message</p>
              <h2>{t.chairmanTitle}</h2>
              <p>“贸易，不仅是商品的流通，更是文化、信任与价值的传递。”</p>
              <p>多年来，我们始终深耕国际贸易领域，一方面专注于乙二醇（MEG）、精对苯二甲酸（PTA）等大宗商品贸易业务，以专业、高效、稳健的供应链服务连接全球市场；另一方面，我们也不断探索东方饮食文化中蕴含的匠心精神与长期价值。</p>
              <p>在食品进出口领域，我们有幸获得ニビシ与金芳的独家授权合作。跨越百年传承的，不只是酿造工艺，更是一种对于时间、自然与品质的敬畏。</p>
              <p>未来，我们将继续以开放的国际化视野，连接产业与市场，融合商业与文化，在稳健发展的同时，持续探索东方饮食文化在全球市场中的更多可能。</p>
              <div className="signature">董事长 赵力宾</div>
            </div>
          </div>
        </main>
      </Page>
    )
  }

  if (page === 'contact') {
    return (
      <Page>
        <SubHeader title="联系我们" subtitle="CONTACT US" back={<BackButton />} />
        <main className="section white">
          <div className="two-col animate-page-in">
            <div>
              <p className="eyebrow dark">Contact Us</p>
              <h2>{t.contactTitle}</h2>
              <p>欢迎全球贸易伙伴、日本品牌合作方及渠道客户与我们建立长期合作。</p>
              <p><strong>Company</strong><br />海南宝晶利科技有限公司</p>
              <p><strong>Email</strong><br />待补充</p>
              <p><strong>Address</strong><br />待补充</p>
            </div>
            <form className="form">
              <input placeholder="Your Name" />
              <input placeholder="Your Email" />
              <textarea rows="6" placeholder="Your Message"></textarea>
              <button type="button">Send Message</button>
            </form>
          </div>
        </main>
      </Page>
    )
  }

  if (page === 'nibishi') {
    return (
      <Page>
        <SubHeader title="ニビシ醤油株式会社" subtitle="EXCLUSIVE DISTRIBUTION BRAND" back={<BackButton />} />
        <main className="section beige">
          <div className="two-col animate-page-in">
            <div>
              <img src={A + 'nibishi-logo.png'} alt="Nibishi Logo" className="logo-large" />
              <h2>伝統を、日々の食卓へ。</h2>
              <p>ニビシ酱油于1919年在日本九州福冈创立，是日本百年酱油企业之一。品牌始终坚持九州、福冈地区传统风味的传承，并荣获国际食品安全标准“FSSC22000”认证。</p>
              <p>海南宝晶利科技有限公司作为其授权合作方，致力于将具有日本传统酿造文化与稳定品质的调味产品引入中国市场。</p>
            </div>
            <div className="feature-product">
              <img src={A + 'nibishi-200ml.jpg'} alt="Nibishi Soy Sauce" />
            </div>
          </div>
          <ProductGrid items={[
            [A + 'nibishi-200ml.jpg', '200ml Premium Soy Sauce'],
            [A + 'nibishi-1l.jpg', '1L Traditional Soy Sauce'],
            [A + 'nibishi-low-salt.jpg', 'Low Sodium Soy Sauce'],
          ]} />
        </main>
      </Page>
    )
  }

  if (page === 'kaneyoshi') {
    return (
      <Page>
        <SubHeader title="金芳酱油酿造元" subtitle="JAPANESE TRADITIONAL BREWING BRAND" back={<BackButton />} />
        <main className="section beige">
          <div className="two-col animate-page-in">
            <div>
              <img src={A + 'kaneyoshi-logo.webp'} alt="Kaneyoshi Logo" className="logo-wide" />
              <h2>百年酿造，东方风味。</h2>
              <p>金芳酱油设立于日本大正后期，于日本九州福冈创立，是日本百年酱油企业之一。产品符合日本农业标准（JAS）认证及HACCP标准，坚持采用纯天然酿造工艺。</p>
              <p>用于制作酱油的曲霉在盐水中缓慢发酵，并经过长达两年的自然熟成。漫长的陈酿过程，使酱油逐渐形成天然鲜味与浓郁香气。</p>
            </div>
            <div className="feature-product">
              <img src={A + 'kaneyoshi-traditional.jpg'} alt="Kaneyoshi Products" />
            </div>
          </div>

          <section className="video-placeholder animate-page-in">
            <p className="eyebrow dark">Brand Video</p>
            <h2>金芳酱油产品宣传视频</h2>
            <div>视频区域已预留。当前预览版暂不包含视频文件，后续可上传至视频平台后嵌入。</div>
          </section>

          <ProductGrid items={[
            [A + 'kaneyoshi-premium.webp', 'Kaneyoshi Premium Series'],
            [A + 'kaneyoshi-traditional.jpg', 'Traditional Soy Sauce Series'],
            [A + 'kaneyoshi-akatsuki.webp', 'Akatsuki Premium Series'],
          ]} />
        </main>
      </Page>
    )
  }

  return (
    <Page>
      <Header />

      <section className="hero">
        <img className="hero-img" src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=1800&auto=format&fit=crop" alt="International City" />
        <div className="hero-mask" />
        <div className="hero-content animate-page-in">
          <p className="eyebrow">International Trading & Japanese Food Partnership</p>
          <h1>{t.heroTitle}</h1>
          <div className="hero-desc">
            <p>{t.heroDesc}</p>
          </div>
        </div>
      </section>

      <section id="about" className="section beige">
        <div className="two-col animate-page-in">
          <div>
            <p className="eyebrow dark">About Us</p>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutDesc1}</p>
            <p>{t.aboutDesc2}</p>
            <p>{t.aboutDesc3}</p>
          </div>
          <img src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop" alt="Trade" className="round-img" />
        </div>
      </section>

      <section id="products" className="section white">
        <div className="center animate-page-in">
          <p className="eyebrow dark">Products & Services</p>
          <h2>{t.productsTitle}</h2>
        </div>

        <div className="cards two">
          <div className="card">
            <img className="card-img" src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=1200&auto=format&fit=crop" alt="Chemical Trade" />
            <div className="card-body">
              <h3>{t.chemical}</h3>
              <p>• 乙二醇（MEG）</p>
              <p>• 精对苯二甲酸（PTA）</p>
              <p>• 国际供应链合作</p>
              <p>• 亚洲市场贸易服务</p>
            </div>
          </div>

          <div className="card">
            <img className="card-img" src="https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?q=80&w=1200&auto=format&fit=crop" alt="Japanese Soy Sauce" />
            <div className="card-body">
              <h3>{t.food}</h3>

              <button onClick={() => go('nibishi')} className="brand-button">
                <img src={A + 'nibishi-logo.png'} alt="Nibishi Logo" />
                <div>
                  <strong>ニビシ醤油株式会社</strong>
                  <span>{t.brandMore}</span>
                </div>
              </button>

              <button onClick={() => go('kaneyoshi')} className="brand-button">
                <img src={A + 'kaneyoshi-logo.webp'} alt="Kaneyoshi Logo" />
                <div>
                  <strong>金芳酱油酿造元</strong>
                  <span>{t.brandMore}</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      <footer>© 2026 HAINAN BAOJINGLI TECHNOLOGY CO., LTD. All Rights Reserved.</footer>
    </Page>
  )
}

function Page({ children }) {
  return <div className="page animate-page-in">{children}</div>
}

function SubHeader({ title, subtitle, back }) {
  return (
    <header className="sub-header">
      <div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      {back}
    </header>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
