'use client'
import React, { useMemo, useRef, useState } from 'react'
import { lighten, slugify } from '@/lib/utils'

export default function StorefrontOnboardingMock() {
  type StepKey = 'logo' | 'branding' | 'product' | 'payments' | 'link' | 'share'

  const steps: { key: StepKey; label: string }[] = [
    { key: 'logo', label: 'Subí tu logo' },
    { key: 'branding', label: 'Elegí colores y tipografía' },
    { key: 'product', label: 'Agregá tu primer producto' },
    { key: 'payments', label: 'Activá tu medio de pago' },
    { key: 'link', label: 'Personalizá tu link' },
    { key: 'share', label: 'Compartí / probala' },
  ]

  const [current, setCurrent] = useState<StepKey>('logo')
  const [done, setDone] = useState<Set<StepKey>>(new Set())

  const [logoSrc, setLogoSrc] = useState<string | null>(null)
  const [primaryColor, setPrimaryColor] = useState<string>('#111111')
  const [fontChoice, setFontChoice] = useState<string>('Inter')

  const [productName, setProductName] = useState('')
  const [productPrice, setProductPrice] = useState('')
  const [productImage, setProductImage] = useState<string | null>(null)

  const [provider, setProvider] = useState<'MercadoPago' | 'Stripe' | ''>('')

  const [slug, setSlug] = useState('mi-tienda')
  const shareUrl = useMemo(() => `https://storefront.uy/${slug}`, [slug])

  const total = steps.length
  const progress = Math.round((done.size / total) * 100)

  const markCompleteAndNext = (key: StepKey) => {
    const n = new Set(done)
    n.add(key)
    setDone(n)
    const idx = steps.findIndex((s) => s.key === key)
    const next = steps[Math.min(idx + 1, steps.length - 1)].key
    setCurrent(next)
  }

  const goTo = (key: StepKey) => setCurrent(key)

  return (
    <div className="min-h-screen w-full bg-white text-[#111]" style={{ fontFamily: fontChoice }}>
      <header className="sticky top-0 z-10 border-b border-gray-100/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl border border-gray-200 bg-white shadow-sm"
                 style={{ backgroundImage: logoSrc ? `url(${logoSrc})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <span className="text-sm text-gray-500">Onboarding</span>
          </div>
          <div className="flex items-center gap-4">
            <HelpButton />
            <button className="rounded-xl bg-black px-4 py-2 text-sm text-white transition-transform hover:scale-[1.02]"
                    style={{ backgroundColor: primaryColor }}
                    onClick={() => alert('Este es un mock de vista previa.')}>Vista previa</button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-10 md:grid-cols-[300px,1fr]">
        <aside className="rounded-3xl border border-gray-100 p-6">
          <h2 className="mb-3 text-sm font-semibold tracking-wide text-gray-700">Configuración inicial</h2>
          <div className="mb-4 flex items-center gap-3">
            <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
              <div className="h-full rounded-full transition-all" style={{ width: `${progress}%`, backgroundColor: lighten(primaryColor, 0.15) }} />
            </div>
            <span className="text-sm text-gray-500">{progress}%</span>
          </div>
          <nav className="flex flex-col">
            {steps.map((s, i) => {
              const active = s.key === current
              const completed = done.has(s.key)
              return (
                <button key={s.key} onClick={() => goTo(s.key)}
                        className={`group mb-1 flex items-center justify-between rounded-2xl px-3 py-2 text-left transition-colors ${active ? 'bg-gray-50' : 'hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <span className={`grid h-5 w-5 place-items-center rounded-full border text-[10px] ${completed ? 'border-transparent bg-green-500 text-white' : 'border-gray-300 text-gray-400'}`}>
                      {completed ? '✓' : i + 1}
                    </span>
                    <span className={`text-sm ${active ? 'font-semibold text-gray-900' : 'text-gray-700'}`}>{s.label}</span>
                  </div>
                </button>
              )
            })}
          </nav>
        </aside>

        <section className="rounded-3xl border border-gray-100 p-6">
          {current === 'logo' && (
            <StepLogo logoSrc={logoSrc} setLogoSrc={setLogoSrc} onContinue={() => markCompleteAndNext('logo')} />
          )}

          {current === 'branding' && (
            <StepBranding primaryColor={primaryColor} setPrimaryColor={setPrimaryColor} fontChoice={fontChoice} setFontChoice={setFontChoice} onContinue={() => markCompleteAndNext('branding')} />
          )}

          {current === 'product' && (
            <StepProduct productName={productName} setProductName={setProductName}
                         productPrice={productPrice} setProductPrice={setProductPrice}
                         productImage={productImage} setProductImage={setProductImage}
                         primaryColor={primaryColor} onContinue={() => markCompleteAndNext('product')} />
          )}

          {current === 'payments' && (
            <StepPayments provider={provider} setProvider={setProvider} onContinue={() => markCompleteAndNext('payments')} />
          )}

          {current === 'link' && (
            <StepLink slug={slug} setSlug={(v: string) => setSlug(slugify(v))} shareUrl={shareUrl} onContinue={() => markCompleteAndNext('link')} />
          )}

          {current === 'share' && <StepShare shareUrl={shareUrl} />}
        </section>
      </main>
    </div>
  )
}

function StepTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-6">
      <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
    </div>
  )
}

function HelpButton() {
  return (
    <button onClick={() => alert('Abrimos chat con Manuela en el producto real. 💬')}
            className="rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-700 transition hover:bg-gray-50">
      ¿Necesitás ayuda?
    </button>
  )
}

function PrimaryButton({ children, onClick, style }: any) {
  return <button onClick={onClick} className="rounded-xl bg-black px-4 py-2 text-sm text-white transition-transform hover:scale-[1.02]" style={style}>{children}</button>
}
function SecondaryButton({ children, onClick }: any) {
  return <button onClick={onClick} className="rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-800 transition hover:bg-gray-50">{children}</button>
}

function StepLogo({ logoSrc, setLogoSrc, onContinue }: { logoSrc: string | null; setLogoSrc: (v: string | null) => void; onContinue: () => void; }) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const handleSelect = (file: File) => { const url = URL.createObjectURL(file); setLogoSrc(url) }
  return (
    <div>
      <StepTitle title="Subí tu logo" subtitle="Cualquier imagen sirve para arrancar. Después la podés reemplazar." />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <div className="flex h-48 w-full cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 hover:bg-gray-50"
               onClick={() => inputRef.current?.click()}>
            {logoSrc ? <img src={logoSrc} alt="logo" className="h-24 w-24 rounded-xl object-cover shadow-sm" /> :
              (<><span className="text-sm text-gray-600">Arrastrá y soltá tu logo</span><span className="text-xs text-gray-400">o hacé click</span></>)}
          </div>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleSelect(f) }} />
        </div>
        <div className="rounded-2xl border border-gray-100 p-4">
          <p className="mb-2 text-sm text-gray-500">Preview mínimo</p>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl border border-gray-200 bg-white shadow-sm"
                 style={{ backgroundImage: logoSrc ? `url(${logoSrc})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div className="h-3 w-24 rounded-full bg-gray-200" />
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <SecondaryButton onClick={() => setLogoSrc(null)}>Quitar logo</SecondaryButton>
        <PrimaryButton onClick={onContinue}>Continuar →</PrimaryButton>
      </div>
    </div>
  )
}

function StepBranding({ primaryColor, setPrimaryColor, fontChoice, setFontChoice, onContinue }:
  { primaryColor: string; setPrimaryColor: (v: string) => void; fontChoice: string; setFontChoice: (v: string) => void; onContinue: () => void; }) {
  const fonts = ['Inter', 'System UI', 'SF Pro Display', 'Roboto', 'Plus Jakarta Sans']
  return (
    <div>
      <StepTitle title="Elegí colores y tipografía" subtitle="Esto define el look de tu tienda." />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 p-4">
          <label className="mb-2 block text-sm text-gray-700">Color principal</label>
          <input type="color" value={primaryColor} onChange={(e) => setPrimaryColor(e.target.value)} className="h-12 w-24 cursor-pointer rounded-xl border border-gray-200" />
          <p className="mt-2 text-xs text-gray-500">Usamos este color para botones y detalles.</p>
          <label className="mb-2 mt-6 block text-sm text-gray-700">Tipografía</label>
          <select value={fontChoice} onChange={(e) => setFontChoice(e.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm text-gray-800">
            {fonts.map((f) => (<option key={f} value={f}>{f}</option>))}
          </select>
        </div>
        <div className="rounded-2xl border border-gray-100 p-4">
          <p className="mb-2 text-sm text-gray-500">Preview</p>
          <button className="rounded-xl px-4 py-2 text-sm text-white shadow-sm" style={{ backgroundColor: primaryColor }}>Botón principal</button>
          <div className="mt-3 text-sm text-gray-600" style={{ fontFamily: fontChoice }}>Así se ve tu texto con la tipografía seleccionada.</div>
        </div>
      </div>
      <div className="mt-6 flex items-center gap-3">
        <PrimaryButton onClick={onContinue} style={{ backgroundColor: primaryColor }}>Continuar →</PrimaryButton>
      </div>
    </div>
  )
}

function StepProduct({ productName, setProductName, productPrice, setProductPrice, productImage, setProductImage, primaryColor, onContinue }: any) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  return (
    <div>
      <StepTitle title="Agregá tu primer producto" subtitle="Con uno solo ya podés ver tu tienda." />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-100 p-4">
          <label className="mb-2 block text-sm text-gray-700">Nombre</label>
          <input value={productName} onChange={(e) => setProductName(e.target.value)} placeholder="Ej: Remera básica" className="mb-4 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <label className="mb-2 block text-sm text-gray-700">Precio</label>
          <input value={productPrice} onChange={(e) => setProductPrice(e.target.value)} placeholder="Ej: 990" className="mb-4 w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
          <label className="mb-2 block text-sm text-gray-700">Imagen</label>
          <div className="mb-4 flex h-40 cursor-pointer items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-gray-50/50 hover:bg-gray-50" onClick={() => inputRef.current?.click()}>
            {productImage ? <img src={productImage} alt="producto" className="h-36 w-36 rounded-xl object-cover shadow-sm" /> : <span className="text-sm text-gray-600">Arrastrá o hacé click para subir</span>}
          </div>
          <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) setProductImage(URL.createObjectURL(f)) }} />
          <PrimaryButton onClick={onContinue} style={{ backgroundColor: primaryColor }}>Guardar y continuar →</PrimaryButton>
        </div>
        <div className="rounded-2xl border border-gray-100 p-4">
          <p className="mb-2 text-sm text-gray-500">Preview móvil</p>
          <div className="rounded-3xl border border-gray-200 p-4">
            <div className="mb-3 h-3 w-24 rounded-full bg-gray-200" />
            <div className="aspect-square w-full overflow-hidden rounded-2xl bg-gray-100">
              {productImage ? <img src={productImage} className="h-full w-full object-cover" /> : <div className="flex h-full w-full items-center justify-center text-xs text-gray-400">Imagen</div>}
            </div>
            <div className="mt-3">
              {productName ? <div className="text-sm font-medium text-gray-900">{productName}</div> : <div className="h-3 w-40 rounded-full bg-gray-200" />}
              {productPrice ? <div className="text-sm text-gray-600">${productPrice}</div> : <div className="mt-2 h-3 w-24 rounded-full bg-gray-200" />}
            </div>
            <button className="mt-3 w-full rounded-xl px-4 py-2 text-sm text-white" style={{ backgroundColor: primaryColor }}>Agregar al carrito</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function StepPayments({ provider, setProvider, onContinue }: { provider: 'MercadoPago' | 'Stripe' | ''; setProvider: (v: any) => void; onContinue: () => void; }) {
  return (
    <div>
      <StepTitle title="Activá tu medio de pago" subtitle="Conectá tu cuenta en 1 minuto." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {['MercadoPago', 'Stripe'].map((p) => {
          const active = provider === p
          return (
            <button key={p} onClick={() => setProvider(p as any)} className={`flex items-center justify-between rounded-2xl border px-4 py-4 text-left transition ${active ? 'border-gray-900 bg-gray-50' : 'border-gray-200 hover:bg-gray-50'}`}>
              <div>
                <div className="text-sm font-semibold text-gray-900">{p}</div>
                <div className="text-xs text-gray-500">OAuth simulado</div>
              </div>
              <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${active ? 'bg-black text-white' : 'bg-gray-100 text-gray-400'}`}>{active ? '✓' : ''}</span>
            </button>
          )
        })}
      </div>
      <div className="mt-6 flex items-center gap-3">
        <SecondaryButton onClick={() => alert('En el producto real abrimos el OAuth del proveedor.')}>Conectar</SecondaryButton>
        <PrimaryButton onClick={onContinue}>Continuar →</PrimaryButton>
      </div>
    </div>
  )
}

function StepLink({ slug, setSlug, shareUrl, onContinue }: { slug: string; setSlug: (v: string) => void; shareUrl: string; onContinue: () => void; }) {
  return (
    <div>
      <StepTitle title="Personalizá tu link" subtitle="Tu tienda necesita una dirección." />
      <label className="mb-2 block text-sm text-gray-700">Tu URL</label>
      <div className="flex items-center gap-2">
        <span className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-500">https://storefront.uy/</span>
        <input value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm" />
      </div>
      <p className="mt-2 text-xs text-gray-500">Vista previa: {shareUrl}</p>
      <div className="mt-6 flex items-center gap-3">
        <PrimaryButton onClick={onContinue}>Continuar →</PrimaryButton>
      </div>
    </div>
  )
}

function StepShare({ shareUrl }: { shareUrl: string }) {
  const copy = async () => {
    try { await navigator.clipboard.writeText(shareUrl); alert('Link copiado 👌') }
    catch { alert('No se pudo copiar. Copiá manualmente.') }
  }
  return (
    <div>
      <StepTitle title="¡Tu tienda está lista! 🎉" subtitle="Compartila o hacé una compra de prueba." />
      <div className="rounded-2xl border border-gray-100 p-4">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <code className="rounded-xl bg-gray-50 px-3 py-2 text-sm text-gray-800">{shareUrl}</code>
          <div className="flex gap-2">
            <PrimaryButton onClick={copy}>Copiar link</PrimaryButton>
            <SecondaryButton onClick={() => alert('Abrir WhatsApp Web en el producto real.')}>Compartir por WhatsApp</SecondaryButton>
          </div>
        </div>
      </div>
    </div>
  )
}
