-- Brochures may now be a single PNG or JPEG flyer image as well as a PDF.
UPDATE storage.buckets
SET allowed_mime_types = ARRAY[
  'application/pdf',
  'application/x-pdf',
  'application/acrobat',
  'application/octet-stream',
  'image/png',
  'image/jpeg',
  'image/jpg'
]
WHERE id = 'brochures';
