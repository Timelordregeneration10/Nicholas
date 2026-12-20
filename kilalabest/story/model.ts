import { FileLoader } from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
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
  const loader = new GLTFLoader()
  if (!url.endsWith('.bin')) {
    return loader.loadAsync(url, onProgress)
  }
  const request = downloads.get(url) ?? download(url, onProgress)
  downloads.set(url, request)
  try {
    const data = await unpackModel(await request)
    return await loader.parseAsync(data, '')
  } catch (error) {
    if (downloads.get(url) === request) {
      downloads.delete(url)
    }
    throw error instanceof Error ? error : new Error(String(error))
  }
}
