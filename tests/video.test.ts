import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseVideo } from '../src/lib/video.ts'

const src = (value: string) => parseVideo(value)?.src

test('YouTube, en todas sus formas', () => {
  const expected = 'https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ'
  assert.equal(src('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3s'), expected)
  assert.equal(src('https://youtu.be/dQw4w9WgXcQ?si=abc'), expected)
  assert.equal(src('https://youtube.com/shorts/dQw4w9WgXcQ'), expected)
  assert.equal(src('https://www.youtube.com/embed/dQw4w9WgXcQ'), expected)
})

test('Google Drive y TikTok', () => {
  assert.equal(src('https://drive.google.com/file/d/1AbC_d-9/view?usp=sharing'), 'https://drive.google.com/file/d/1AbC_d-9/preview')
  assert.equal(src('https://www.tiktok.com/@usuario/video/7710742500239150357'), 'https://www.tiktok.com/player/v1/7710742500239150357')
})

test('archivo propio', () => {
  assert.deepEqual(parseVideo('videos/demo.mp4'), { kind: 'file', src: '/videos/demo.mp4' })
})

test('lo vacío, desconocido o inseguro no se muestra', () => {
  for (const value of ['', '   ', 'hola', 'http://youtu.be/dQw4w9WgXcQ', 'https://ejemplo.com/pagina', 'javascript:alert(1)', 'https://youtube.com/', 'https://vm.tiktok.com/ZM123/']) {
    assert.equal(parseVideo(value), null, value)
  }
})
