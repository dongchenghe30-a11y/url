import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const ARTICLES: Record<string, {
  title: string
  meta: string
  date: string
  category: string
  toc: string[]
  content: JSX.Element
}> = {
  'compress-images-web': {
    title: 'How to Compress Images for Web Without Losing Quality — Complete Guide 2026',
    meta: 'Learn proven techniques to compress images for web performance. Reduce file size by 70% while maintaining visual quality. Free tools included.',
    date: 'April 1, 2026',
    category: 'Optimization',
    toc: [
      'Why Image Compression Matters',
      'Lossy vs Lossless Compression',
      'Best Compression Settings',
      'Free Tools to Compress Images',
      'Before & After Examples',
      'Conclusion',
    ],
    content: (
      <div className="prose-content">
        <h2 id="why">Why Image Compression Matters</h2>
        <p>Images typically account for 50–75% of a webpage's total file size. Unoptimized images directly cause slow page load times, which leads to higher bounce rates and lower search rankings. Google's Core Web Vitals explicitly measure loading performance, making image optimization an essential SEO practice.</p>
        <p>A single high-resolution photo can be 5–8 MB straight from a camera. The same image, properly compressed for web, can be under 200 KB with no visible difference to users.</p>

        <h2 id="lossy">Lossy vs Lossless Compression</h2>
        <p><strong>Lossy compression</strong> permanently removes some image data to achieve smaller files. JPEG compression is the classic example. At 80% quality, most images look identical to the original but are 60–70% smaller.</p>
        <p><strong>Lossless compression</strong> reduces file size without removing any data. PNG with lossless compression produces larger files but preserves every pixel. Use lossless for logos, icons, and images with transparency.</p>
        <table className="w-full text-sm border-collapse mt-4 mb-4">
          <thead><tr className="bg-gray-50"><th className="border border-gray-200 p-2 text-left">Format</th><th className="border border-gray-200 p-2 text-left">Type</th><th className="border border-gray-200 p-2 text-left">Best For</th></tr></thead>
          <tbody>
            <tr><td className="border border-gray-200 p-2">JPEG/JPG</td><td className="border border-gray-200 p-2">Lossy</td><td className="border border-gray-200 p-2">Photos, complex images</td></tr>
            <tr><td className="border border-gray-200 p-2">PNG</td><td className="border border-gray-200 p-2">Lossless</td><td className="border border-gray-200 p-2">Logos, screenshots, transparency</td></tr>
            <tr><td className="border border-gray-200 p-2">WebP</td><td className="border border-gray-200 p-2">Both</td><td className="border border-gray-200 p-2">All web images (modern browsers)</td></tr>
            <tr><td className="border border-gray-200 p-2">GIF</td><td className="border border-gray-200 p-2">Lossless</td><td className="border border-gray-200 p-2">Simple animations</td></tr>
          </tbody>
        </table>

        <h2 id="settings">Best Compression Settings</h2>
        <p>For most web images, these settings hit the sweet spot between quality and file size:</p>
        <ul>
          <li><strong>JPEG quality: 75–85%</strong> — provides excellent visual results with typically 60–70% smaller files</li>
          <li><strong>WebP quality: 75–80%</strong> — WebP achieves 25–35% better compression than JPEG at the same quality level</li>
          <li><strong>PNG</strong> — use compression level 6–8 for balanced speed and size</li>
          <li><strong>Maximum dimensions</strong> — resize images to the actual display size before compressing</li>
        </ul>

        <h2 id="tools">Free Tools to Compress Images</h2>
        <p>Our built-in <strong>Image Compressor</strong> tool lets you compress images directly in your browser without uploading them to any server. Drag your image, adjust the quality slider, and download the compressed result instantly.</p>
        <p>Key advantages of browser-based compression:</p>
        <ul>
          <li>Your images stay on your device — complete privacy</li>
          <li>No file size limits imposed by servers</li>
          <li>Instant processing with no wait time</li>
          <li>Works offline after page loads</li>
        </ul>

        <h2 id="examples">Before & After Examples</h2>
        <p>Here are typical results when compressing a 3 MB product photo:</p>
        <ul>
          <li>100% quality JPEG: 3.0 MB (original)</li>
          <li>85% quality JPEG: 890 KB (70% reduction)</li>
          <li>75% quality JPEG: 420 KB (86% reduction)</li>
          <li>WebP 80% quality: 310 KB (90% reduction)</li>
        </ul>
        <p>The 75% JPEG and 80% WebP versions are virtually indistinguishable from the original when viewed on screen.</p>

        <h2 id="conclusion">Conclusion</h2>
        <p>Image compression is one of the highest-impact, lowest-effort performance optimizations available. By compressing your images before uploading them to your website, you can dramatically improve page load times, user experience, and search engine rankings.</p>
        <p>Use our free <a href="/#tools" className="text-sky-500 hover:underline">Image Compressor tool</a> to get started right now — no registration required.</p>
      </div>
    )
  },
  'image-formats-guide': {
    title: 'JPG vs PNG vs WebP vs GIF: The Complete Image Format Guide for 2026',
    meta: 'Confused about which image format to use? This definitive guide explains when to use JPG, PNG, WebP, GIF, SVG, and AVIF for maximum quality and performance.',
    date: 'March 20, 2026',
    category: 'Guide',
    toc: ['JPG/JPEG', 'PNG', 'WebP', 'GIF', 'SVG', 'When to Use Which Format', 'Format Comparison Table'],
    content: (
      <div className="prose-content">
        <p className="text-gray-600">Choosing the right image format is one of the most impactful decisions you can make for website performance. The wrong choice can double or triple your image file sizes unnecessarily.</p>
        <h2 id="jpg">JPG/JPEG — The Workhorse</h2>
        <p>JPEG (Joint Photographic Experts Group) has been the dominant format for photos since the 1990s. Its lossy compression algorithm is specifically designed for photographic images with continuous tones and gradients.</p>
        <p><strong>Best for:</strong> Photos, complex images with many colors, product images, blog post images</p>
        <p><strong>Not ideal for:</strong> Text, logos, sharp edges (creates visible artifacts), transparency</p>
        <p><strong>Typical compression:</strong> 60–80% smaller than raw images at 80% quality</p>

        <h2 id="png">PNG — The Precision Format</h2>
        <p>PNG (Portable Network Graphics) uses lossless compression, meaning no image data is discarded. This makes it perfect for images that need to look pixel-perfect, especially those containing text or sharp geometric shapes.</p>
        <p><strong>Best for:</strong> Logos, icons, screenshots, images with transparency, UI elements</p>
        <p><strong>Not ideal for:</strong> Large photos (files become very large)</p>
        <p>PNG supports alpha channel transparency, making it the only choice when you need semi-transparent elements.</p>

        <h2 id="webp">WebP — The Modern Choice</h2>
        <p>Developed by Google and now supported by all major browsers, WebP offers both lossy and lossless compression that outperforms both JPEG and PNG:</p>
        <ul>
          <li>25–34% smaller than JPEG at equivalent quality</li>
          <li>26% smaller than PNG for lossless images</li>
          <li>Supports transparency (like PNG)</li>
          <li>Supports animation (like GIF)</li>
        </ul>
        <p><strong>Browser support:</strong> Chrome, Firefox, Safari (14+), Edge — covering 95%+ of users</p>

        <h2 id="gif">GIF — For Simple Animations</h2>
        <p>GIF (Graphics Interchange Format) is limited to 256 colors and produces large file sizes, but it remains useful for simple looping animations where video would be overkill.</p>
        <p><strong>For most animations,</strong> consider WebP (animated) or CSS/SVG animations instead — they provide better quality at smaller file sizes.</p>

        <h2 id="svg">SVG — Vector Graphics</h2>
        <p>SVG (Scalable Vector Graphics) is not a raster format — it stores drawing instructions rather than pixels. SVGs scale to any size without quality loss, making them perfect for logos, icons, and illustrations.</p>

        <h2 id="when">When to Use Which Format</h2>
        <ul>
          <li>📸 <strong>Photos → WebP first, JPEG fallback</strong></li>
          <li>🖼️ <strong>Logos/Icons → SVG (if vector) or PNG</strong></li>
          <li>💻 <strong>Screenshots → WebP or PNG</strong></li>
          <li>🎞️ <strong>Animations → WebP animated or video</strong></li>
          <li>🎨 <strong>Transparency → WebP or PNG</strong></li>
        </ul>

        <h2 id="comparison">Format Comparison Table</h2>
        <table className="w-full text-sm border-collapse">
          <thead><tr className="bg-gray-50"><th className="border border-gray-200 p-2">Format</th><th className="border border-gray-200 p-2">Compression</th><th className="border border-gray-200 p-2">Transparency</th><th className="border border-gray-200 p-2">Animation</th></tr></thead>
          <tbody>
            <tr><td className="border border-gray-200 p-2">JPEG</td><td className="border border-gray-200 p-2">Lossy</td><td className="border border-gray-200 p-2">❌</td><td className="border border-gray-200 p-2">❌</td></tr>
            <tr><td className="border border-gray-200 p-2">PNG</td><td className="border border-gray-200 p-2">Lossless</td><td className="border border-gray-200 p-2">✅</td><td className="border border-gray-200 p-2">❌</td></tr>
            <tr><td className="border border-gray-200 p-2">WebP</td><td className="border border-gray-200 p-2">Both</td><td className="border border-gray-200 p-2">✅</td><td className="border border-gray-200 p-2">✅</td></tr>
            <tr><td className="border border-gray-200 p-2">GIF</td><td className="border border-gray-200 p-2">Lossless</td><td className="border border-gray-200 p-2">✅ (1-bit)</td><td className="border border-gray-200 p-2">✅</td></tr>
            <tr><td className="border border-gray-200 p-2">SVG</td><td className="border border-gray-200 p-2">Vector</td><td className="border border-gray-200 p-2">✅</td><td className="border border-gray-200 p-2">✅</td></tr>
          </tbody>
        </table>
        <p className="mt-4">Use our free <a href="/#tools" className="text-sky-500 hover:underline">Format Converter tool</a> to convert between any of these formats instantly.</p>
      </div>
    )
  },
  'seo-image-optimization': {
    title: 'Image SEO Optimization in 2026: File Names, Alt Text, URLs & Structured Data',
    meta: 'Master image SEO with this complete guide. Learn how to optimize image file names, alt text, URLs, structured data, and lazy loading for better Google rankings.',
    date: 'March 10, 2026',
    category: 'SEO',
    toc: ['Why Image SEO Matters', 'Descriptive File Names', 'Alt Text Best Practices', 'Image URL Structure', 'Structured Data', 'Lazy Loading', 'Core Web Vitals'],
    content: (
      <div className="prose-content">
        <p className="text-gray-600">Google's image search drives billions of visits every month. Proper image SEO not only helps your images rank in Google Images but also improves your page's overall search performance through better Core Web Vitals scores.</p>
        <h2 id="why">Why Image SEO Matters</h2>
        <p>Images impact SEO in multiple ways: they consume bandwidth (affecting page speed scores), carry semantic meaning through alt text and file names, and can independently rank in Google Image Search, driving additional organic traffic.</p>

        <h2 id="filenames">Descriptive File Names</h2>
        <p>Never upload images with names like <code>IMG_4821.jpg</code> or <code>photo1.png</code>. Use descriptive, keyword-rich file names that describe the image content:</p>
        <ul>
          <li>❌ <code>IMG_4821.jpg</code></li>
          <li>✅ <code>blue-running-shoes-nike-air-max.jpg</code></li>
          <li>❌ <code>screenshot.png</code></li>
          <li>✅ <code>react-component-lifecycle-diagram.png</code></li>
        </ul>
        <p>Use hyphens to separate words (not underscores). Keep names concise but descriptive — 3–5 words is typically ideal.</p>

        <h2 id="alt">Alt Text Best Practices</h2>
        <p>Alt text serves two purposes: it helps screen readers describe images to visually impaired users, and it tells search engines what an image shows.</p>
        <p><strong>Good alt text:</strong></p>
        <ul>
          <li>Describes the image accurately and concisely</li>
          <li>Includes relevant keywords naturally (no stuffing)</li>
          <li>Is under 125 characters</li>
          <li>Does not start with "Image of..." or "Picture of..."</li>
        </ul>
        <p>Example: <code>alt="Woman running in Nike Air Max shoes on a mountain trail"</code></p>

        <h2 id="url">Image URL Structure</h2>
        <p>Clean, organized image URLs help search engines understand content hierarchy. Use descriptive folder structures:</p>
        <ul>
          <li>✅ <code>/images/products/running-shoes/nike-air-max-blue.jpg</code></li>
          <li>✅ <code>/blog/2026/react-hooks-tutorial/lifecycle-diagram.png</code></li>
        </ul>
        <p>Our <a href="/#tools" className="text-sky-500 hover:underline">Image URL Generator</a> helps you quickly get shareable links for your images.</p>

        <h2 id="structured-data">Structured Data for Images</h2>
        <p>Use Schema.org markup to provide explicit context about your images. For e-commerce, the <code>Product</code> schema with <code>image</code> property is essential. For articles, use <code>Article</code> schema with <code>image</code> pointing to the main image.</p>

        <h2 id="lazy">Lazy Loading</h2>
        <p>Implement lazy loading on all images below the fold using the native <code>loading="lazy"</code> attribute:</p>
        <pre className="bg-gray-50 rounded-xl p-4 text-xs font-mono overflow-auto">{`<img src="product.jpg" alt="Product name" loading="lazy" />`}</pre>
        <p>This dramatically improves initial page load time, which directly impacts Core Web Vitals scores.</p>

        <h2 id="cwv">Core Web Vitals & Images</h2>
        <p>Images are often the <strong>Largest Contentful Paint (LCP)</strong> element on a page. To optimize LCP:</p>
        <ul>
          <li>Preload hero images with <code>&lt;link rel="preload"&gt;</code></li>
          <li>Specify width and height attributes to prevent layout shift (CLS)</li>
          <li>Serve images in WebP format</li>
          <li>Use a CDN for faster global delivery</li>
        </ul>
      </div>
    )
  },
  'base64-images': {
    title: 'Base64 Image Encoding: When to Use It, How It Works, and Performance Impact',
    meta: 'Complete guide to Base64 image encoding for web development. Learn when inlining images as Base64 helps performance and when it hurts, with practical examples.',
    date: 'February 28, 2026',
    category: 'Development',
    toc: ['What is Base64?', 'How Base64 Encoding Works', 'Pros of Base64 Images', 'Cons of Base64 Images', 'When to Use Base64', 'How to Encode Images', 'CSS & HTML Examples'],
    content: (
      <div className="prose-content">
        <p className="text-gray-600">Base64 encoding allows you to embed binary data (like images) directly into text-based formats like HTML, CSS, and JSON. Understanding when this technique helps versus hurts performance is key to using it effectively.</p>
        <h2 id="what">What is Base64?</h2>
        <p>Base64 is an encoding scheme that represents binary data using 64 ASCII characters (A-Z, a-z, 0-9, +, /). An image encoded as Base64 becomes a long string of text that can be used anywhere text is expected.</p>

        <h2 id="how">How Base64 Encoding Works</h2>
        <p>Every 3 bytes of binary data are converted into 4 Base64 characters. This means Base64-encoded data is approximately 33% larger than the original binary file. A 100 KB image becomes roughly 133 KB as Base64 text.</p>

        <h2 id="pros">Pros of Base64 Images</h2>
        <ul>
          <li><strong>No separate HTTP request</strong> — the image loads with the HTML/CSS, reducing round trips</li>
          <li><strong>Useful for critical above-the-fold images</strong> — eliminates render-blocking resource fetches</li>
          <li><strong>Self-contained files</strong> — HTML files with embedded images work offline and can be shared as single files</li>
          <li><strong>No CORS issues</strong> — no cross-origin request needed for inline images</li>
          <li><strong>Data URIs in emails</strong> — embed images in HTML emails without hosting them externally</li>
        </ul>

        <h2 id="cons">Cons of Base64 Images</h2>
        <ul>
          <li><strong>33% larger file size</strong> — increases HTML/CSS payload</li>
          <li><strong>Not cacheable separately</strong> — when the image changes, the entire HTML file cache is invalidated</li>
          <li><strong>Blocks CSS parsing</strong> — large Base64 images in CSS files delay rendering</li>
          <li><strong>Poor for large images</strong> — anything over 5–10 KB usually performs better as a regular resource</li>
        </ul>

        <h2 id="when">When to Use Base64</h2>
        <p><strong>✅ Good candidates for Base64 encoding:</strong></p>
        <ul>
          <li>Tiny icons and UI elements (under 5 KB)</li>
          <li>Placeholder images and loading spinners</li>
          <li>Images in HTML email templates</li>
          <li>Offline-capable Progressive Web Apps (PWA)</li>
          <li>Single-file HTML documents</li>
        </ul>
        <p><strong>❌ Avoid Base64 for:</strong></p>
        <ul>
          <li>Photos and large images (use a CDN instead)</li>
          <li>Images used across multiple pages (caching is more efficient)</li>
          <li>Critical rendering path optimization for large images</li>
        </ul>

        <h2 id="encode">How to Encode Images</h2>
        <p>Use our free <a href="/#tools" className="text-sky-500 hover:underline">Base64 Encoder tool</a> to instantly convert any image to Base64. Simply upload your image and copy the resulting data URI string.</p>

        <h2 id="examples">CSS & HTML Examples</h2>
        <p>Using Base64 in CSS:</p>
        <pre className="bg-gray-50 rounded-xl p-4 text-xs font-mono overflow-auto">{`.icon-check {
  background-image: url('data:image/svg+xml;base64,PHN2ZyB3aWR0aC...');
  width: 20px;
  height: 20px;
}`}</pre>
        <p>Using Base64 in HTML:</p>
        <pre className="bg-gray-50 rounded-xl p-4 text-xs font-mono overflow-auto">{`<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUg..." alt="Icon" />`}</pre>
        <p>The data URI format is: <code>data:[MIME type];base64,[encoded data]</code></p>
      </div>
    )
  }
}

export default function ArticlePage() {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const article = id ? ARTICLES[id] : null

  if (!article) {
    return (
      <main className="max-w-4xl mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">{t('article.notFound')}</h1>
        <Link to="/blog" className="text-sky-500 hover:underline">{t('article.backToBlog')}</Link>
      </main>
    )
  }

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Link to="/blog" className="text-sm text-gray-500 hover:text-gray-900 transition-colors inline-block mb-8">
        {t('article.backToBlog')}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main content */}
        <article className="lg:col-span-3">
          <div className="mb-6">
            <span className="inline-block bg-sky-50 text-sky-600 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 leading-tight mb-3">
              {article.title}
            </h1>
            <p className="text-sm text-gray-400">{article.date}</p>
          </div>

          <div className="article-body text-gray-700 text-sm leading-relaxed">
            {article.content}
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <div className="tool-card sticky top-20">
            <h3 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-3">
              {t('article.tableOfContents')}
            </h3>
            <ul className="space-y-2">
              {article.toc.map((item, i) => (
                <li key={i}>
                  <span className="text-xs text-gray-500 leading-relaxed block">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 pt-5 border-t border-gray-100">
              <p className="text-xs font-semibold text-gray-900 mb-3">{t('article.relatedTools')}</p>
              <a href="/#tools" className="btn-primary block text-center text-xs">
                {t('article.tryTool')} →
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
