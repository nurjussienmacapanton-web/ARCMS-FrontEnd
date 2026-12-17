<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'

const MAX_FILE_SIZE = 25 * 1024 * 1024

const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/jpeg',
  'image/png',
]

const DEFAULT_INDICATOR = 'Area I · 1.A.6'

const fileInputRef = ref(null)
const cameraInputRef = ref(null)

const file = ref(null)
const title = ref('')
const indicator = ref(DEFAULT_INDICATOR)
const validUntil = ref('')
const dragging = ref(false)
const loading = ref(false)
const message = ref(null)
const previewUrl = ref(null)

watch(previewUrl, (_newUrl, oldUrl) => {
  if (oldUrl) {
    URL.revokeObjectURL(oldUrl)
  }
})

onBeforeUnmount(() => {
  if (previewUrl.value) {
    URL.revokeObjectURL(previewUrl.value)
  }
})

const clearSelectedFile = () => {
  file.value = null
  previewUrl.value = null
}

const validateFile = (selectedFile) => {
  message.value = null

  if (!selectedFile) return

  if (!ALLOWED_TYPES.includes(selectedFile.type)) {
    message.value = {
      type: 'error',
      text: 'Unsupported file. Please select PDF, DOCX, JPG, or PNG.',
    }
    return
  }

  if (selectedFile.size > MAX_FILE_SIZE) {
    message.value = {
      type: 'error',
      text: 'File exceeds the maximum allowed size of 25 MB.',
    }
    return
  }

  const newPreviewUrl =
    selectedFile.type === 'application/pdf' ||
    selectedFile.type.startsWith('image/')
      ? URL.createObjectURL(selectedFile)
      : null

  previewUrl.value = newPreviewUrl
  file.value = selectedFile

  if (!title.value) {
    title.value = selectedFile.name.replace(/\.[^/.]+$/, '')
  }
}

const handleFileChange = (event) => {
  validateFile(event.target.files?.[0])
  event.target.value = ''
}

const handleDrop = (event) => {
  dragging.value = false
  validateFile(event.dataTransfer.files?.[0])
}

const handleDropzoneKeyDown = (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    fileInputRef.value?.click()
  }
}

const resetForm = () => {
  clearSelectedFile()
  title.value = ''
  indicator.value = DEFAULT_INDICATOR
  validUntil.value = ''
  message.value = null

  if (fileInputRef.value) {
    fileInputRef.value.value = ''
  }

  if (cameraInputRef.value) {
    cameraInputRef.value.value = ''
  }
}

const handleSubmit = async () => {
  message.value = null

  if (!file.value) {
    message.value = {
      type: 'error',
      text: 'Please select an evidence file first.',
    }
    return
  }

  if (!title.value.trim() || !indicator.value.trim()) {
    message.value = {
      type: 'error',
      text: 'Document title and area/indicator are required.',
    }
    return
  }

  try {
    loading.value = true

    const uploadedRecord = {
      id: Date.now(),
      title: title.value.trim(),
      filename: file.value.name,
      area: indicator.value.includes('·')
        ? indicator.value.split('·')[0].trim()
        : 'Unassigned Area',
      indicator: indicator.value.trim(),
      type: file.value.name.split('.').pop().toUpperCase(),
      date: new Date().toISOString().slice(0, 10),
      status: 'Submitted',
      description: 'Evidence uploaded by CBIT faculty.',
    }

    const existingRecords = JSON.parse(
      localStorage.getItem('arcmsFacultyEvidence') || '[]'
    )

    localStorage.setItem(
      'arcmsFacultyEvidence',
      JSON.stringify([...existingRecords, uploadedRecord])
    )

    resetForm()

    message.value = {
      type: 'success',
      text: 'Evidence uploaded successfully to your Evidence Library!',
    }
  } catch (error) {
    console.error('Evidence upload failed:', error)

    message.value = {
      type: 'error',
      text: 'Unable to save evidence details. Please try again.',
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="evidence-upload-page">
    <div class="evidence-page-heading">
      <div>
        <span>BSIT-DS / UPLOAD &amp; CAPTURE</span>
        <h2>Upload &amp; Capture Evidence</h2>
        <p>
          BSIT-DS · Area I · Upload accreditation supporting documents.
        </p>
      </div>
    </div>

    <div class="evidence-upload-tabs">
      <button type="button" class="selected">
        Digital file upload
      </button>

      <button
        type="button"
        @click="cameraInputRef?.click()"
      >
        Live camera capture
      </button>

      <input
        ref="cameraInputRef"
        type="file"
        accept="image/jpeg,image/png"
        capture="environment"
        hidden
        @change="handleFileChange"
      />
    </div>

    <form @submit.prevent="handleSubmit">
      <div class="evidence-upload-grid">
        <section class="evidence-upload-card">
          <h3>Choose evidence file</h3>

          <div class="evidence-file-note">
            PDF, DOCX, JPG, or PNG · Maximum 25 MB
          </div>

          <div
            :class="`evidence-dropzone ${dragging ? 'dragging' : ''}`"
            @dragover.prevent="dragging = true"
            @dragleave="dragging = false"
            @drop.prevent="handleDrop"
            @click="fileInputRef?.click()"
            role="button"
            tabindex="0"
            @keydown="handleDropzoneKeyDown"
          >
            <span class="evidence-upload-icon">↑</span>
            <strong>Click to browse or drag and drop</strong>
            <span>
              Choose your accreditation evidence document.
            </span>

            <input
              ref="fileInputRef"
              type="file"
              accept=".pdf,.docx,.jpg,.jpeg,.png"
              hidden
              @change="handleFileChange"
            />
          </div>

          <div v-if="file" class="evidence-selected-file">
            <div>
              <strong>{{ file.name }}</strong>
              <span>
                {{ (file.size / (1024 * 1024)).toFixed(2) }} MB
              </span>
            </div>

            <button
              type="button"
              @click="clearSelectedFile"
              aria-label="Remove selected file"
            >
              Remove
            </button>
          </div>

          <div class="evidence-form-fields">
            <label for="evidence-indicator">
              Area &amp; indicator
            </label>

            <input
              id="evidence-indicator"
              v-model="indicator"
              required
            />

            <label for="evidence-title">
              Document title
            </label>

            <input
              id="evidence-title"
              v-model="title"
              placeholder="Enter document title"
              required
            />

            <label for="evidence-valid-until">
              Valid until
            </label>

            <input
              id="evidence-valid-until"
              type="date"
              v-model="validUntil"
            />
          </div>

          <div
            v-if="message"
            :class="`evidence-message ${message.type}`"
            role="status"
          >
            {{ message.text }}
          </div>

          <div class="evidence-upload-actions">
            <button type="submit" :disabled="loading">
              {{ loading ? 'Uploading...' : 'Upload evidence' }}
            </button>

            <button
              type="button"
              @click="resetForm"
              :disabled="loading"
            >
              Clear
            </button>
          </div>
        </section>

        <section class="evidence-preview-card">
          <h3>Evidence preview</h3>

          <template v-if="file">
            <iframe
              v-if="file.type === 'application/pdf'"
              :src="previewUrl"
              title="PDF evidence preview"
              class="evidence-preview-frame"
            />
            <img
              v-else-if="file.type.startsWith('image/')"
              :src="previewUrl"
              alt="Selected evidence preview"
              class="evidence-preview-image"
            />
            <div v-else class="evidence-preview-empty">
              <strong>DOCX document selected</strong>
              <p>
                Document preview requires a document preview
                service or backend conversion.
              </p>
              <span>{{ file.name }}</span>
            </div>
          </template>

          <div v-else class="evidence-preview-empty">
            <strong>No document selected</strong>
            <p>
              Your selected evidence will appear here before upload.
            </p>
          </div>
        </section>
      </div>
    </form>
  </div>
</template>
