import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { AppWorkerResponse } from '@shared-types/app'

export const useAppWorkerStore = defineStore('app-worker', () => {
  const requestText = ref('把这段文本送进 utility process 再回显回来')
  const isRunning = ref(false)
  const response = ref<AppWorkerResponse | null>(null)
  const lastError = ref('')

  function startRequest(nextRequestText: string) {
    requestText.value = nextRequestText
    isRunning.value = true
    lastError.value = ''
  }

  function finishRequest(nextResponse: AppWorkerResponse) {
    response.value = nextResponse
    isRunning.value = false
  }

  function failRequest(errorMessage: string) {
    isRunning.value = false
    lastError.value = errorMessage
  }

  return {
    requestText,
    isRunning,
    response,
    lastError,
    startRequest,
    finishRequest,
    failRequest,
  }
})
