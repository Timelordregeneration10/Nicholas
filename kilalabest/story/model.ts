import { FileLoader } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { withLocal } from './cdn'
import { unpackModel } from './model-data'

// Fall and sketchbook modify the same rig in different ways. Share only
// the small download, never a mutable scene, skeleton or decoded buffer.
const downloads = new Map<string, Promise<ArrayBuffer>>()

async function download(url: string, onProgress?: (event: ProgressEvent) => void) {
  const data = await new FileLoader().setResponseType('arraybuffer').loadAsync(url, onProgress)
  if (!(data instanceof ArrayBuffer)) {
    throw new Error('Expected a binary model')
  }
  return data
}

export async function loadModel(url: string, onProgress?: (event: ProgressEvent) => void) {
  if (!url.endsWith('.bin')) {
    return new GLTFLoader().loadAsync(url, onProgress)
  }
  return withLocal(url, source => packedModel(source, onProgress))
}

async function packedModel(url: string, onProgress?: (event: ProgressEvent) => void) {
  const request = downloads.get(url) ?? download(url, onProgress)
  downloads.set(url, request)
  try {
    const data = await unpackModel(await request)
    return await new GLTFLoader().parseAsync(data, '')
  } catch (error) {
    if (downloads.get(url) === request) {
      downloads.delete(url)
    }
    throw error instanceof Error ? error : new Error(String(error))
  }
}
