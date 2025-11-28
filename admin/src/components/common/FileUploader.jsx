import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import {
  Box,
  Button,
  LinearProgress,
  Alert,
  Grid,
  Card,
  CardMedia,
  IconButton,
  Typography,
} from '@mui/material'
import { Close as CloseIcon, CloudUpload as CloudUploadIcon } from '@mui/icons-material'
import apiClient from '../../services/apiClient'
import { FILE_UPLOAD } from '../../utils/constants'

function FileUploader({
  value = [],
  onChange,
  onUploaded,
  label = 'Upload Images',
  accept = 'image/*',
  multiple = false,
  disabled = false,
  maxSize = FILE_UPLOAD.MAX_SIZE,
}) {
  const [previews, setPreviews] = useState([])
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')

  const onDrop = useCallback(
    async (acceptedFiles) => {
      setError('')

      // Validate files
      for (const file of acceptedFiles) {
        if (file.size > maxSize) {
          setError(
            `File ${file.name} exceeds maximum size of ${maxSize / 1024 / 1024}MB`
          )
          return
        }
        if (!file.type.startsWith('image/')) {
          setError(`File ${file.name} is not an image`)
          return
        }
      }

      // Create previews
      const newPreviews = acceptedFiles.map((file) => ({
        file,
        url: URL.createObjectURL(file),
        uploading: false,
      }))
      setPreviews([...previews, ...newPreviews])

      // Upload files
      await uploadFiles(acceptedFiles)
    },
    [previews, maxSize]
  )

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: accept ? { [accept]: [] } : undefined,
    multiple,
    disabled: disabled || uploading,
  })

  const uploadFiles = async (files) => {
    if (files.length === 0) return

    setUploading(true)
    setUploadProgress(0)
    const uploadedUrls = []

    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData()
        formData.append('image', files[i])

        const result = await apiClient.post('/upload/image', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              ((i * 100 + (progressEvent.loaded * 100) / progressEvent.total) /
                files.length)
            )
            setUploadProgress(percentCompleted)
          },
        })

        uploadedUrls.push(result.data.data.imageURL)
      }

      const allUrls = [...value, ...uploadedUrls]
      if (onChange) {
        onChange(allUrls)
      }
      if (onUploaded) {
        onUploaded(uploadedUrls)
      }
    } catch (err) {
      setError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }

  const removePreview = (index) => {
    const newPreviews = previews.filter((_, i) => i !== index)
    setPreviews(newPreviews)
    const urls = newPreviews.map((p) => p.url)
    if (onChange) {
      onChange(urls)
    }
  }

  return (
    <Box>
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed',
          borderColor: isDragActive ? 'primary.main' : 'grey.300',
          borderRadius: 2,
          p: 3,
          textAlign: 'center',
          cursor: disabled || uploading ? 'not-allowed' : 'pointer',
          bgcolor: isDragActive ? 'action.hover' : 'background.paper',
          opacity: disabled || uploading ? 0.6 : 1,
        }}
      >
        <input {...getInputProps()} />
        <CloudUploadIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
        <Typography variant="body1" gutterBottom>
          {isDragActive
            ? 'Drop the files here...'
            : `Drag & drop files here, or click to select`}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {accept} (max {maxSize / 1024 / 1024}MB)
        </Typography>
      </Box>

      {uploading && (
        <Box sx={{ mt: 2 }}>
          <LinearProgress variant="determinate" value={uploadProgress} />
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
            Uploading... {uploadProgress}%
          </Typography>
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {previews.length > 0 && (
        <Grid container spacing={2} sx={{ mt: 2 }}>
          {previews.map((preview, index) => (
            <Grid item key={index}>
              <Card sx={{ position: 'relative', width: 120, height: 120 }}>
                <CardMedia
                  component="img"
                  image={preview.url}
                  alt={`Preview ${index + 1}`}
                  sx={{ height: '100%', objectFit: 'cover' }}
                />
                <IconButton
                  size="small"
                  color="error"
                  sx={{
                    position: 'absolute',
                    top: 4,
                    right: 4,
                    bgcolor: 'background.paper',
                  }}
                  onClick={() => removePreview(index)}
                >
                  <CloseIcon fontSize="small" />
                </IconButton>
                {preview.uploading && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      bottom: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: 'rgba(0,0,0,0.5)',
                    }}
                  >
                    <CircularProgress size={24} />
                  </Box>
                )}
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}

export default FileUploader

