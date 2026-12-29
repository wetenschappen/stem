import assert from 'node:assert/strict'
import { runBrowser } from '../lib/browser-harness.mjs'
import { createBoardHelpers, isMainModule } from './helpers.mjs'

export async function run() {
  await runBrowser('stem-demo-start-overview', async ctx => {
    const {
      origin, evaluate, action, click, waitFor, screenshot,
      boardUrl, listUrl, resize, text, hit, key, press,
      open, at, paperTabStyle, reviewImages, navLayout, checkFrameCorners, visiblePicker, exceptions,
    } = createBoardHelpers(ctx)

    // Start en leskeuze.
    await resize(1280, 720)
    await open('')
    await at(origin, '.choice-fields')
    const paperStyle = selector => evaluate(`(() => {
      const style = getComputedStyle(document.querySelector(${JSON.stringify(selector)}))
      return { color: style.backgroundColor, fibres: style.backgroundImage }
    })()`)
    const startPaper = await paperStyle('.navigation-page')
    assert.equal(await text('.navigation-sheet h1'), 'Kies je klas en vak')
    assert.equal(await evaluate(`document.querySelector('[name=klas]:checked').value`), 'demoklas')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('[name=vak]')].map(input => input.closest('label').innerText.trim())`), ['Fysica', 'Wiskunde'])
    assert.equal(await evaluate(`!!document.querySelector('[name=vak]:checked')`), false)
    await action(`document.querySelector('[name=vak][value="fysica"]').click()`)
    await evaluate(`document.querySelector('[name=vak]:checked').focus()`)
    await press('ArrowRight', 39)
    assert.equal(await evaluate(`document.querySelector('[name=vak]:checked').value`), 'wiskunde')
    await press('ArrowLeft', 37)
    assert.equal(await evaluate(`document.querySelector('[name=vak]:checked').value`), 'fysica')
    await evaluate('document.fonts.ready.then(() => true)')
    await navLayout('00a-Klas-en-vak')
    await visiblePicker()
    await key('Escape')
    await click('Bekijk lessen')
    await at(listUrl, '.lesson-list')
    assert.deepEqual(await paperStyle('.navigation-page'), startPaper, 'De leskeuze gebruikt het papier van de startpagina')
    assert.equal(await text('.navigation-sheet h1'), 'Kies een les')
    assert.equal(await text('.selection-context'), 'Demoklas · Fysica')
    assert.ok(await evaluate(`[...document.querySelectorAll('.lesson-card')]
      .some(card => card.href === ${JSON.stringify(boardUrl)})`), 'De les Druk en volume is vindbaar in de leskeuze')
    await evaluate('document.fonts.ready.then(() => true)')
    await navLayout('00b-Leskeuze')
    await hit('.navigation-tab')
    await at(origin + '?klas=demoklas&vak=fysica', '.choice-fields')
    await action(`document.querySelector('[name=vak][value="wiskunde"]').click()`)
    await click('Bekijk lessen')
    await at(origin + 'lessen/?klas=demoklas&vak=wiskunde', '.lesson-list')
    assert.equal(await text('.selection-context'), 'Demoklas · Wiskunde')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.lesson-card')].map(card => card.href)`),
      [
        'eerstegraadsfuncties', 'gemiddelde-en-mediaan', 'transformaties',
        'eerstegraadsvergelijkingen', 'getallenas', 'kwadratische-functies',
        'stelsels-van-vergelijkingen', 'rekenen-met-negatieve-getallen', 'rekenen-met-breuken',
        'intervallen-op-de-getallenas', 'lineaire-ongelijkheden', 'omgekeerd-evenredig-verband',
        'snelheid-en-tijd', 'hoeken-bij-snijdende-rechten', 'bissectrice',
        'hyperbool-c-over-x', 'symmetrie-hyperbool', 'histogram-en-klassen',
        'metingen-op-een-klassengrens', 'draaien-om-een-centrum', 'puntspiegeling',
        'goniometrische-cirkel', 'verwante-hoeken', 'grafen-als-model',
        'grafen-om-problemen-op-te-lossen', 'letters-in-formules', 'patronen-en-formules',
        'rekenen-met-uitdrukkingen', 'eerstegraadsvergelijkingen-in-r', 'formules-omvormen',
        'stelsels-algebraisch', 'deelbaarheid-bij-veeltermen', 'gelijkvormigheid-bij-driehoeken',
        'stelling-van-pythagoras', 'sinusregel-en-cosinusregel', 'afstand-en-hoek-tussen-rechten',
        'richtingscoefficient', 'voorschrift-vanuit-een-grafiek', 'tweedegraadsvergelijkingen-oplossen',
        'verzamelingen-en-venndiagrammen', 'telproblemen', 'getalwaarde-berekenen',
        'fenomenen-beschrijven-2e-graad', 'vraagstukken-oplossen-2e-graad', 'ict-berekenen-en-tekenen-2e-graad',
        'reele-getallen-ordenen', 'rekenen-met-reele-getallen', 'schaalverandering',
        'tabellen-en-diagrammen', 'centrum-en-spreidingsmaten', 'statistische-gegevens-analyseren',
        'spreidingsdiagrammen', 'fenomenen-beschrijven', 'vraagstukken-oplossen',
        'ict-berekenen-en-tekenen', 'grootheden-en-eenheden', 'breuk-decimaal-procent',
        'ggd-en-kgv', 'handig-rekenen', 'coordinaten-in-het-vlak',
        'vectoren-tekenen', 'rekenen-met-vectoren', 'inproduct',
        'vergelijkingen-van-rechten', 'ligging-van-twee-rechten', 'grafisch-oplossen-eerstegraads',
        'procentberekeningen', 'machten-en-vierkantswortels', 'rekenregels-van-machten',
        'volgorde-van-bewerkingen', 'afronden-en-schatten', 'omtrek-en-oppervlakte',
        'oppervlakte-en-volume', 'als-dan-en-als-en-slechts-als', 'algoritme-ontwerpen-en-debuggen',
        'beargumenteren-en-tegenvoorbeelden', 'invoering-reele-getallen', 'waarheidstabellen',
        'wiskundige-uitspraken-bewijzen', 'meetinstrumenten', 'driehoeken-en-vierhoeken-classificeren',
        'evenwijdig-loodrecht-en-symmetrie', 'construeren-met-passers-en-liniaal', 'congruentiekenmerken',
        'onderlinge-ligging-in-de-ruimte', 'eigenschappen-van-de-cirkel', 'sinus-cosinus-tangens',
        'hoekensom-in-driehoeken-en-vierhoeken', 'wat-is-een-functie', 'voorschrift-grafiek-tabel',
        'grafiek-van-een-tweedegraadsfunctie', 'tweedegraadsvergelijkingen-en-ongelijkheden-grafisch', 'tweedegraadsongelijkheden',
        'ruimtefiguren',
      ].map(id => `${origin}lessen/${id}/`))
    await hit('.navigation-tab')
    await at(origin + '?klas=demoklas&vak=wiskunde', '.choice-fields')
    await action(`document.querySelector('[name=vak][value="fysica"]').click()`)
    await click('Bekijk lessen')
    await at(listUrl, '.lesson-list')
    await action(`(() => {
      const card = [...document.querySelectorAll('.lesson-card')]
        .find(card => card.href === ${JSON.stringify(boardUrl)})
      if (!card) throw Error('Leskaart niet gevonden: ' + ${JSON.stringify(boardUrl)})
      card.click()
    })()`)
    await at(boardUrl, '.agenda h1')
    assert.deepEqual(await paperStyle('.abc-board'), startPaper, 'De keuzepagina’s en ABC gebruiken hetzelfde groene papier')
    await action('history.back()')
    await at(listUrl, '.lesson-list')
    await open('lessen/?klas=bestaat-niet&vak=fysica')
    await at(origin + 'lessen/?klas=bestaat-niet&vak=fysica', '.navigation-content')
    assert.equal(await text('.navigation-sheet h1'), 'Kies eerst je klas en vak')
    assert.equal(await evaluate(`!!document.querySelector('.lesson-card')`), false)
    await hit('.navigation-tab')
    await at(origin + '?vak=fysica', '.choice-fields')

    // ABC-overzicht.
    await open('lessen/druk-en-volume/')
    await at(boardUrl, '.agenda h1')
    assert.deepEqual(await evaluate('[...document.querySelectorAll(".phase h2")].map(e => e.textContent.trim().replace(/\\s+/g, " "))'), ['A Instap', 'B Verwerken', 'C Afsluiting'])
    assert.ok(await evaluate(`document.fonts.load('700 36px Kalam').then(fonts => fonts.some(font => font.status === 'loaded'))`), 'Kalam is lokaal geladen')
    const paperContrast = await evaluate(`(async () => {
      const style = getComputedStyle(document.querySelector('.abc-overview'))
      const image = new Image()
      image.src = style.backgroundImage.slice(5, -2)
      await image.decode()
      const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d')
      ctx.fillStyle = style.backgroundColor
      ctx.fillRect(0, 0, image.width, image.height)
      ctx.drawImage(image, 0, 0)
      const pixels = ctx.getImageData(0, 0, image.width, image.height).data
      const linear = Array.from({ length: 256 }, (_, i) => {
        const c = i / 255
        return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4
      })
      const luminance = (r, g, b) => .2126 * linear[r] + .7152 * linear[g] + .0722 * linear[b]
      let darkest = 1
      for (let i = 0; i < pixels.length; i += 4) {
        darkest = Math.min(darkest, luminance(pixels[i], pixels[i + 1], pixels[i + 2]))
      }
      const ink = style.color.match(/\\d+/g).map(Number)
      return (darkest + .05) / (luminance(...ink) + .05)
    })()`)
    assert.ok(paperContrast >= 4.5, `Tekstcontrast ook op de donkerste papiervezels: ${paperContrast.toFixed(1)}:1`)
    assert.ok(await evaluate(`(() => {
      const style = getComputedStyle(document.querySelector('.abc-board'))
      const [red, green, blue] = style.backgroundColor.match(/[\\d.]+/g).map(Number)
      return green > red && green > blue && Math.min(red, green, blue) > 220
    })()`), 'De matte papierbasis is lichtgroen')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.phase-time [aria-hidden]')].map(e => e.textContent.trim())`), ['± 15 min', '± 30 min', '± 5 min'])
    assert.ok(await evaluate(`[...document.querySelectorAll('.phasehead')].every(head =>
      getComputedStyle(head.querySelector('.phase-time')).fontFamily.includes('Kalam') && getComputedStyle(head).borderBottomWidth === '0px'
    )`), 'Richttijd blijft een stiftnotitie, zonder scheidingslijn')
    assert.equal(await evaluate(`document.querySelector('.agenda footer') === null`), true, 'De kaarten hebben geen extra legenda nodig')
    assert.deepEqual(await evaluate(`[...new Set([...document.querySelectorAll('.tile')].map(tile =>
      getComputedStyle(tile).borderInlineStartWidth))]`), ['10px'], 'Alle kaarttypes hebben dezelfde dikke kleurstrook')
    assert.ok(await evaluate(`[...document.querySelectorAll('.tile')].every(tile => {
      const style = getComputedStyle(tile)
      const frame = getComputedStyle(tile, '::before')
      const grain = getComputedStyle(tile, '::after')
      const icon = tile.querySelector('.tile-symbol').getBoundingClientRect()
      return style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.borderInlineEndWidth === '0px'
        && [frame, grain].every(layer => layer.pointerEvents === 'none'
          && ['top', 'right', 'bottom', 'left'].every(side => layer[side] === '0px'))
        && frame.borderLeftWidth === '0px' && parseFloat(frame.borderRightWidth) >= 3
        && frame.borderTopWidth === frame.borderRightWidth && frame.borderBottomWidth === frame.borderRightWidth
        && grain.backgroundImage !== 'none' && grain.maskImage !== 'none'
        && icon.width >= 44 && icon.height >= 44 && tile.querySelector('.tile-copy').children.length === 1
    })`), 'De kaderlijnen sluiten exact aan op de mediumstrook en laten het volledige klikvlak vrij')
    assert.doesNotMatch(await text('.agenda-heading'), /Fysica|Voorbeeldles/)
    assert.equal(await text('.subject-title'), 'Fysica')
    assert.equal(await text('.board-current[aria-current=page]'), 'Lesbord')
    assert.equal(await evaluate(`!!document.querySelector('.board-phase, .board-back')`), false)
    const normalPaperTab = await paperTabStyle()
    assert.notEqual(normalPaperTab.shape, 'none', 'De papiertab heeft een afgesneden hoek')
    assert.equal(await evaluate(`document.querySelector('.board-subject').contains(document.querySelector('.board-context'))`), false, 'De tab staat los van de vaknaam')
    assert.ok(await evaluate(`!!document.querySelector('.toolbar .subject-icon[aria-hidden=true]')`), 'Fysica heeft een decoratief vakicoon')
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.toolbar button')].map(b => b.getAttribute('aria-label') || b.innerText.trim())`), ['Doelen', 'Toolbox', 'Schermvullend'])
    await hit('.toolbar [aria-label="Schermvullend"]')
    await waitFor(() => evaluate(`document.querySelector('.full-toggle')?.getAttribute('aria-pressed') === 'true'`), 'schermvullende modus of CSS-fallback')
    await hit('.toolbar [aria-label="Schermvullend"]')
    for (const [width, height] of [[901, 600], [1024, 768], [1280, 720], [1449, 900], [1920, 1080]]) {
      await resize(width, height)
      assert.equal(await evaluate('document.documentElement.scrollWidth <= document.documentElement.clientWidth'), true, `Bord past bij ${width} px`)
      assert.ok(await evaluate(`(() => {
        const toolbar = document.querySelector('.toolbar').getBoundingClientRect()
        const tab = document.querySelector('.board-current').getBoundingClientRect()
        return toolbar.height <= 62
          && tab.top - toolbar.top >= 6 && toolbar.bottom - tab.bottom >= 6
      })()`), `Compacte kopbalk met donkere ruimte rond de papiertab bij ${width} px`)
      assert.ok(await evaluate(`[...document.querySelectorAll(".toolbar button")].every(b => {
        const r = b.getBoundingClientRect()
        return r.width >= 44 && r.height >= 44 && r.left >= 0 && r.right <= innerWidth
      })`), `Bediening past bij ${width} px`)
      assert.ok(await evaluate(`(() => {
        const tab = document.querySelector('.board-current')
        const buttons = [...document.querySelectorAll('.toolbar button')]
        const types = ['fontFamily','fontSize','fontWeight','lineHeight','letterSpacing']
        const tabStyle = getComputedStyle(tab)
        const tabBox = tab.getBoundingClientRect()
        return types.every(prop => buttons.every(button => getComputedStyle(button)[prop] === tabStyle[prop]))
          && buttons.every(button => {
            const box = button.getBoundingClientRect()
            return box.height === tabBox.height && box.top === tabBox.top && box.bottom === tabBox.bottom
          })
      })()`), `Lesbord heeft dezelfde letters en kaderhoogte als de bediening bij ${width} px`)
      assert.ok(await evaluate(`(() => {
        const [a, b, c] = [...document.querySelectorAll('.phase')].map(p => p.getBoundingClientRect())
        return a.right <= b.left && b.right <= c.left && a.top === b.top && b.top === c.top
      })()`), `Volgorde A–B–C bij ${width} px`)
      assert.ok(await evaluate(`[...document.querySelectorAll('.phase')].every(phase => {
        const title = phase.querySelector('h2').getBoundingClientRect()
        const note = phase.querySelector('.phase-time').getBoundingClientRect()
        const card = phase.querySelector('.tile').getBoundingClientRect()
        return note.left >= title.right && note.top < title.bottom && Math.abs(note.right - card.right) < 1
      })`), `Richttijd markeert de rechterrand van elke kolom bij ${width} px`)
      assert.ok(await evaluate(`(() => {
        const rows = [...document.querySelectorAll('.phase')].map(phase => [...phase.querySelectorAll('.tile')].map(tile => tile.getBoundingClientRect().top))
        return rows.every(row => row.every((top, index) => Math.abs(top - rows[0][index]) < 1))
      })()`), `Kaarten blijven per rij uitgelijnd bij ${width} px`)
      if (width === 1449) await checkFrameCorners()
      if ([1024, 1280, 1449, 1920].includes(width)) await screenshot(`01-ABC-overzicht-${width}`)
    }
    assert.deepEqual(await evaluate(`[...document.querySelectorAll('.tile')].map(el => el.innerText.trim())`),
      ['Wat weet je nog?', 'Presentatie', 'Leerlab', 'Oefeningen', 'Exitticket', 'Doelen bereikt?'])
    assert.equal(await evaluate(`!!document.querySelector('.agenda .marker-rule')`), false)
    assert.ok(await evaluate(`!!document.querySelector('#abc-card-lab') && !document.querySelector('#abc-card-leerpad')`))
    assert.equal(await text('#abc-card-voorspel .tile-copy strong'), 'Wat weet je nog?')
    assert.deepEqual(exceptions, [])
  })
}

if (isMainModule(import.meta.url)) await run()
