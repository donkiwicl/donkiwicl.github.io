import { describe, expect, it } from 'vitest'
import { classifyRepo, classifyVideo, getCourseById, getCourseLabel } from './courses.js'

describe('courses classifier', () => {
  it('clasifica repositorios en sus asignaturas según nombre y descripción', () => {
    expect(classifyRepo({ name: 'poo_vivero_bd' })).toBe('dsy1102')
    expect(classifyRepo({ name: 'curso-git-github-dsy1102' })).toBe('dsy1102')
    expect(classifyRepo({ name: 'fullstack1-301V-202601' })).toBe('dsy1103')
    expect(classifyRepo({ name: 'ejemplo_microservicios' })).toBe('dsy1103')
    expect(classifyRepo({ name: 'fs2_jwt_frontend' })).toBe('dsy1104')
    expect(classifyRepo({ name: 'donkiwicl_dsy1104_ea1' })).toBe('dsy1104')
    expect(classifyRepo({ name: 'rqy1101-material' })).toBe('rqy1101')
    expect(classifyRepo({ name: 'protoisw' })).toBe('rqy1101')
    expect(classifyRepo({ name: 'donkiwicl', description: null })).toBe('general')
  })

  it('clasifica videos según título, descripción y repo asociado', () => {
    expect(
      classifyVideo({
        title: 'Taller POO - Examen',
        description: 'Repo https://github.com/donkiwicl/poo_vivero_bd',
        repoName: 'poo_vivero_bd',
      }),
    ).toBe('dsy1102')
    expect(classifyVideo({ title: 'Taller Docker AWS', description: 'DSY1104' })).toBe('dsy1104')
    expect(classifyVideo({ title: 'Intro', description: 'Bienvenida' })).toBe('general')
  })

  it('devuelve metadatos y etiquetas legibles de cursos', () => {
    expect(getCourseById('dsy1104')?.code).toBe('DSY1104')
    expect(getCourseById('no-existe')).toBeNull()
    expect(getCourseLabel('dsy1102')).toBe('DSY1102 · POO')
    expect(getCourseLabel('general')).toBe('General')
  })
})
