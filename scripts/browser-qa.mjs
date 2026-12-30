import { spawn } from 'node:child_process'
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const chromePath = '/Applications/Google Chrome Dev.app/Contents/MacOS/Google Chrome Dev'
const port = 9231
const qaDirectory = resolve('.codex/qa')
const profileDirectory = await mkdtemp(join(tmpdir(), 'portfolio-browser-qa-'))

await mkdir(qaDirectory, { recursive: true })

const chrome = spawn(
  chromePath,
  [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profileDirectory}`,
    '--window-size=1280,800',
    'about:blank',
  ],
  { stdio: ['ignore', 'ignore', 'ignore'] },
)

const waitForDebugger = async () => {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/version`)
      if (response.ok) return
    } catch {
      // Chrome is still starting.
    }
    await new Promise((resolvePromise) => setTimeout(resolvePromise, 100))
  }
  throw new Error('Chrome DevTools did not become available.')
}

await waitForDebugger()

const targetResponse = await fetch(
  `http://127.0.0.1:${port}/json/new?${encodeURIComponent('http://localhost:4173/')}`,
  { method: 'PUT' },
)
const target = await targetResponse.json()
const socket = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((resolvePromise, rejectPromise) => {
  socket.addEventListener('open', resolvePromise, { once: true })
  socket.addEventListener('error', rejectPromise, { once: true })
})

let nextId = 0
const pending = new Map()
const consoleErrors = []

socket.addEventListener('message', (event) => {
  const message = JSON.parse(event.data)
  if (message.id && pending.has(message.id)) {
    const { resolve: resolvePending, reject } = pending.get(message.id)
    pending.delete(message.id)
    if (message.error) reject(new Error(message.error.message))
    else resolvePending(message.result)
  }

  if (message.method === 'Runtime.exceptionThrown') {
    consoleErrors.push({
      source: 'runtime',
      message: message.params.exceptionDetails.text,
      url: message.params.exceptionDetails.url,
    })
  }

  if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') {
    consoleErrors.push({
      source: message.params.entry.source,
      message: message.params.entry.text,
      url: message.params.entry.url,
    })
  }
})

const send = (method, params = {}) =>
  new Promise((resolvePromise, rejectPromise) => {
    const id = ++nextId
    pending.set(id, { resolve: resolvePromise, reject: rejectPromise })
    socket.send(JSON.stringify({ id, method, params }))
  })

const evaluate = async (expression) => {
  const result = await send('Runtime.evaluate', {
    expression,
    awaitPromise: true,
    returnByValue: true,
  })
  return result.result.value
}

try {
  await send('Page.enable')
  await send('Runtime.enable')
  await send('Log.enable')
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1280,
    height: 800,
    deviceScaleFactor: 1,
    mobile: false,
  })
  // El tema sigue al dispositivo: se fija en claro para que la prueba no dependa del equipo.
  await send('Emulation.setEmulatedMedia', {
    features: [
      { name: 'prefers-reduced-motion', value: 'reduce' },
      { name: 'prefers-color-scheme', value: 'light' },
    ],
  })
  await send('Page.navigate', { url: 'http://localhost:4173/' })
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 650))
  await evaluate('document.fonts.ready')

  const desktopInitial = await evaluate(`({
    language: document.documentElement.lang,
    darkMode: document.documentElement.classList.contains('dark'),
    heading: document.querySelector('h1')?.textContent?.trim(),
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    projectCount: document.querySelectorAll('#projects [role="tab"]').length,
    contactTargets: [...document.querySelectorAll('#contact a')].map((link) => link.getAttribute('href')),
    contactIconCount: document.querySelectorAll('#contact a').length,
    updatedEmailPresent: Boolean(document.querySelector('#contact a[href="mailto:hello@jeancarlosortiz.com"]')),
    phoneLinkPresent: Boolean(document.querySelector('#contact a[href^="tel:"]')),
    heroContactButtonPresent: Boolean(document.querySelector('#home a[href^="https://wa.me/"]')),
    experienceEntries: document.querySelectorAll('#experience ol h3').length,
    courseCount: document.querySelectorAll('#experience ul.flex li').length,
    brokenImages: [...document.images].filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src),
    portrait: {
      source: document.querySelector('#home img:not([alt=""])')?.getAttribute('src'),
      loaded: document.querySelector('#home img:not([alt=""])')?.complete,
      naturalWidth: document.querySelector('#home img:not([alt=""])')?.naturalWidth,
      alt: document.querySelector('#home img:not([alt=""])')?.getAttribute('alt'),
    },
    backendIncludesEntityFramework: document.querySelector('#skills')?.textContent?.includes('Entity Framework Core'),
    skillGroups: document.querySelectorAll('#skills button[aria-expanded]').length,
    skillsClosedByDefault: [...document.querySelectorAll('#skills button[aria-expanded]')].every((button) => button.getAttribute('aria-expanded') === 'false'),
    removedFooterCopyVisible: document.body.innerText.includes('Diseñado y construido con intención.'),
    heroDescription: document.querySelector('#home p.mt-6')?.textContent?.trim(),
    cvControl: {
      found: Boolean(document.querySelector('[data-cv-control]')),
      element: document.querySelector('[data-cv-control]')?.tagName,
      label: document.querySelector('[data-cv-control]')?.textContent?.trim(),
      disabled: document.querySelector('[data-cv-control]')?.hasAttribute('disabled'),
      href: document.querySelector('[data-cv-control]')?.getAttribute('href'),
    },
  })`)

  await new Promise((resolvePromise) => setTimeout(resolvePromise, 350))

  const initialScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true,
  })
  const initialPath = join(qaDirectory, 'implementation-desktop-light-full.png')
  await writeFile(initialPath, Buffer.from(initialScreenshot.data, 'base64'))

  await evaluate(`document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#skills')?.scrollIntoView({ block: 'center' })`)
  const initialSkillsScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
    fromSurface: true,
  })
  const initialSkillsPath = join(qaDirectory, 'implementation-desktop-light-skills.png')
  await writeFile(initialSkillsPath, Buffer.from(initialSkillsScreenshot.data, 'base64'))
  await evaluate(`window.scrollTo(0, 0)`)

  await evaluate(`document.querySelector('#skills button[aria-expanded]')?.click()`)
  const skillToggle = await evaluate(`document.querySelector('#skills button[aria-expanded]')?.getAttribute('aria-expanded')`)

  await evaluate(`document.querySelectorAll('#skills button[aria-expanded]')[1]?.click()`)
  const openSkills = await evaluate(`document.querySelectorAll('#skills button[aria-expanded="true"]').length`)

  await evaluate(`document.querySelectorAll('#projects [role="tab"]')[1]?.click()`)
  const projectSwitch = await evaluate(`document.querySelector('#projects h3')?.textContent`)

  await evaluate(`document.querySelector('[aria-label="Switch to English"]')?.click()`)
  const languageToggle = await evaluate(`({
    language: document.documentElement.lang,
    projectsHeading: document.querySelector('#projects h2')?.textContent,
    heroDescription: document.querySelector('#home p.mt-6')?.textContent?.trim(),
    cvLabel: document.querySelector('[data-cv-control]')?.textContent?.trim(),
  })`)

  await evaluate(`document.querySelector('[aria-label="Switch to dark mode"]')?.click()`)
  const darkModeToggle = await evaluate(`({
    darkMode: document.documentElement.classList.contains('dark'),
    savedTheme: localStorage.getItem('portfolio-theme-choice'),
  })`)

  await new Promise((resolvePromise) => setTimeout(resolvePromise, 350))

  const desktopScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true,
  })
  const desktopPath = join(qaDirectory, 'implementation-desktop-dark-full.png')
  await writeFile(desktopPath, Buffer.from(desktopScreenshot.data, 'base64'))

  await send('Emulation.setDeviceMetricsOverride', {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send('Page.reload', { ignoreCache: true })
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 500))
  await evaluate('document.fonts.ready')

  const mobileInitial = await evaluate(`({
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
    desktopNavDisplay: getComputedStyle(document.querySelector('header nav:not(#mobile-navigation)')).display,
    menuButtonVisible: getComputedStyle(document.querySelector('[aria-controls="mobile-navigation"]')).display !== 'none',
  })`)

  const mobileTopScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
    fromSurface: true,
  })
  const mobileTopPath = join(qaDirectory, 'implementation-mobile-dark-top.png')
  await writeFile(mobileTopPath, Buffer.from(mobileTopScreenshot.data, 'base64'))

  await evaluate(`document.documentElement.style.scrollBehavior = 'auto'; document.querySelector('#skills')?.scrollIntoView({ block: 'start' })`)
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 50))
  const mobileSkillsScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: false,
    fromSurface: true,
  })
  const mobileSkillsPath = join(qaDirectory, 'implementation-mobile-dark-skills.png')
  await writeFile(mobileSkillsPath, Buffer.from(mobileSkillsScreenshot.data, 'base64'))

  await evaluate(`window.scrollTo(0, 0)`)
  await evaluate(`document.querySelector('[aria-controls="mobile-navigation"]')?.click()`)
  const mobileMenu = await evaluate(`({
    expanded: document.querySelector('[aria-controls="mobile-navigation"]')?.getAttribute('aria-expanded'),
    menuVisible: Boolean(document.querySelector('#mobile-navigation')),
    links: document.querySelectorAll('#mobile-navigation a').length,
  })`)

  const mobileScreenshot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: true,
    fromSurface: true,
  })
  const mobilePath = join(qaDirectory, 'implementation-mobile-dark-menu.png')
  await writeFile(mobilePath, Buffer.from(mobileScreenshot.data, 'base64'))

  await send('Page.navigate', { url: 'http://localhost:4173/sobre-mi/' })
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 650))
  // Las fotos cargan en diferido: se fuerzan para comprobar que ninguna está rota.
  const aboutPage = await evaluate(`Promise.all([...document.querySelectorAll('main img')].map((image) => {
    image.loading = 'eager'
    return image.decode().then(() => true, () => false)
  })).then((loaded) => ({
    heading: document.querySelector('h1')?.textContent,
    images: loaded.length,
    brokenImages: loaded.filter((ok) => !ok).length,
    horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
  }))`)

  const results = {
    aboutPage,
    viewport: { desktop: '1280x800', mobile: '390x844', deviceScaleFactor: 1 },
    desktopInitial,
    skillToggle,
    openSkills,
    projectSwitch,
    languageToggle,
    darkModeToggle,
    mobileInitial,
    mobileMenu,
    consoleErrors,
    screenshots: { desktopPath, initialPath, initialSkillsPath, mobileTopPath, mobileSkillsPath, mobilePath },
  }

  await writeFile(join(qaDirectory, 'browser-qa.json'), `${JSON.stringify(results, null, 2)}\n`)
  console.log(JSON.stringify(results, null, 2))
} finally {
  socket.close()
  chrome.kill('SIGTERM')
  await new Promise((resolvePromise) => chrome.once('exit', resolvePromise))
  await rm(profileDirectory, { recursive: true, force: true })
}
