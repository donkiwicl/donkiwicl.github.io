import { expect, test } from '@playwright/test'

test('la portada carga como hub de donkiwi.cl con enlaces a GitHub y YouTube', async ({ page }) => {
  await page.goto('./')
  await expect(page).toHaveTitle(/DonKiwi/)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('DonKiwi')
  await expect(page.getByRole('link', { name: 'GitHub ↗' }).first()).toHaveAttribute(
    'href',
    'https://github.com/donkiwicl',
  )
  await expect(page.getByRole('link', { name: /YouTube @DonKiwiKawaii/i })).toHaveAttribute(
    'href',
    'https://www.youtube.com/@DonKiwiKawaii',
  )
  await expect(page.getByRole('link', { name: /Instagram @donkiwikawaii/i })).toHaveAttribute(
    'href',
    'https://instagram.com/donkiwikawaii',
  )
})

test('el menú navega entre Proyectos, Material, Videos y un Curso', async ({ page }) => {
  await page.goto('./')
  const nav = page.getByRole('navigation', { name: 'Principal' })

  await nav.getByRole('link', { name: 'Proyectos' }).click()
  await expect(page).toHaveURL(/#\/proyectos$/)
  await expect(page.getByRole('heading', { name: 'Proyectos y repositorios' })).toBeVisible()

  await nav.getByRole('link', { name: 'Material' }).click()
  await expect(page).toHaveURL(/#\/material$/)
  await expect(page.getByRole('heading', { name: 'Material de apoyo' })).toBeVisible()

  await nav.getByRole('link', { name: 'Videos' }).click()
  await expect(page).toHaveURL(/#\/videos$/)
  await expect(page.getByRole('heading', { name: 'Clases y talleres en video' })).toBeVisible()

  await nav.getByRole('link', { name: 'Inicio' }).click()
  await expect(page).toHaveURL(/#\/$/)
  await page.getByRole('link', { name: /DSY1102/i }).first().click()
  await expect(page).toHaveURL(/#\/cursos\/dsy1102$/)
  await expect(page.getByRole('heading', { name: 'Desarrollo Orientado a Objetos' })).toBeVisible()
})

test('una ruta inexistente muestra 404', async ({ page }) => {
  await page.goto('./#/esta-ruta-no-existe')
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible()
})
