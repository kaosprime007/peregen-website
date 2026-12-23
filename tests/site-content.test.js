import test from 'node:test'
import assert from 'node:assert/strict'
import { siteContent } from '../src/siteContent.js'

test('Peregen AI landing page keeps its core product positioning and Cyclon 1 / Pixan sections', () => {
  assert.equal(siteContent.hero.eyebrow, 'Cyclon 1 Memory API · Pixan Persona SDK · Embodied Agent Runtime')
  assert.match(siteContent.hero.title, /memory/i)
  assert.equal(siteContent.hero.backgroundVideo, '/hero-background.mp4')
  assert.equal(siteContent.hero.backgroundVideoMobile, '/hero-background-mobile.mp4')
  assert.equal(siteContent.hero.logoVideo, '/animate_logo.mp4')
  assert.equal(siteContent.hero.logoVideoMobile, '/animate_logo-mobile.mp4')
  assert.equal(siteContent.hero.logoPoster, '/peregen-orbital-logo.webp')
  assert.match(siteContent.manifesto, /Cyclon 1/i)
  assert.deepEqual(siteContent.principles.map((principle) => principle.title), [
    'Cyclon 1 Memory Engine',
    'Pixan Persona & Safety SDK',
    'Embodied Robotics SDK',
  ])
  assert.deepEqual(siteContent.portfolio.map((project) => [project.name, project.href]), [
    ['Cyclon 1 Memory API', '#contact'],
    ['Pixan Guardrail SDK', '#contact'],
    ['AIPlayWorld.io', 'https://aiplayworld.io'],
    ['AIPlaymate.io', 'https://aiplaymate.io'],
  ])
  assert.equal(siteContent.investors.facts[0].value, 'Austin, Texas')
  assert.match(siteContent.investors.facts[2].value, /AIPlayWorld\.io/i)
  assert.match(siteContent.investors.facts[2].value, /AIPlaymate\.io/i)
  assert.deepEqual(siteContent.interactions, {
    soundOn: 'Sound on',
    soundOff: 'Sound off',
    cursorLabel: 'Peregen AI orbital cursor',
    cursorTrail: 'Orbital spark trail',
    cometAsset: '/shooting-star-galaxy.gif',
  })
  assert.deepEqual(siteContent.contact, {
    email: 'support@peregenai.com',
    address: 'Austin, TX',
    signupSubject: 'Peregen AI API & early access request',
  })
  assert.deepEqual(siteContent.social, {
    facebook: 'https://www.facebook.com/peregenai',
    linkedin: 'https://www.linkedin.com/company/peregen-ai',
  })
})
