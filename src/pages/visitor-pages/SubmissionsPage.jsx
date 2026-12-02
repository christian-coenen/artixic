import { useEffect, useRef, useState } from 'react'
import { getYearOptions } from '../../utils/getYearOptions'
import { createSubmission as createArtworkSubmission } from '../../services/artworkSubmissions'
import { createSubmission as createCollectionSubmission } from '../../services/collectionSubmissions'
import VisitorLayout from '../../components/layout/VisitorLayout'
import SubmissionsIntroSection from '../../components/page-sections/submissions/SubmissionsIntroSection'
import SubmissionsFormsSection from '../../components/page-sections/submissions/SubmissionsFormsSection'
import SubmissionsConfirmationSection from '../../components/page-sections/submissions/SubmissionsConfirmationSection'
import SubmissionsNextStepsSection from '../../components/page-sections/submissions/SubmissionsNextStepsSection'

const MAX_IMAGE_SIZE = 20 * 1024 * 1024

const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i

const SubmissionsPage = () => {
    const [submissionType, setSubmissionType] = useState('artwork')
    const [imageFile, setImageFile] = useState(null)

    const [artworkForm, setArtworkForm] = useState({
        title: '',
        description: '',
        creationYear: '',
        authors: [''],
    })

    const [collectionForm, setCollectionForm] = useState({
        title: '',
        description: '',
        artworkIds: [],
    })

    const [email, setEmail] = useState('')
    const [validationErrors, setValidationErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submissionSuccess, setSubmissionSuccess] = useState(false)
    const [submissionError, setSubmissionError] = useState('')

    const yearOptions = getYearOptions()

    const formRef = useRef(null)
    const shouldFocusError = useRef(false)

    useEffect(() => {
        if (!shouldFocusError.current) return

        try {
            const firstInvalidElement = formRef.current?.querySelector(
                '[aria-invalid="true"]',
            )

            if (firstInvalidElement) {
                firstInvalidElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'center',
                })

                firstInvalidElement.focus({ preventScroll: true })
            }
        } finally {
            shouldFocusError.current = false
        }
    }, [validationErrors])

    const handleArtworkFormChange = (field, value) => {
        setArtworkForm((previous) => ({
            ...previous,
            [field]: value,
        }))
    }

    const handleCollectionFormChange = (field, value) => {
        setCollectionForm((previous) => ({
            ...previous,
            [field]: value,
        }))
    }

    const validateImage = (file) => {
        if (!file) {
            return 'Please upload an image.'
        }

        const hasValidType = ALLOWED_IMAGE_TYPES.has(file.type.toLowerCase())
        const hasValidExtension = ALLOWED_IMAGE_EXTENSIONS.test(file.name)

        if (!hasValidType && !(file.type === '' && hasValidExtension)) {
            return 'File must be a JPEG, PNG, or WebP image.'
        }

        if (file.size > MAX_IMAGE_SIZE) {
            return 'File must not exceed 20 MB.'
        }

        return ''
    }

    const handleImageChange = (file) => {
        const error = file ? validateImage(file) : ''

        setImageFile(error ? null : file)
        setValidationErrors((previous) => ({
            ...previous,
            image: error,
        }))
    }

    const validateEmail = () => {
        const normalizedEmail = email.trim()

        if (!normalizedEmail) {
            return 'Please enter your email address.'
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return 'Please enter a valid email address.'
        }

        return ''
    }

    const validateArtworkForm = () => {
        const errors = {}

        const imageError = validateImage(imageFile)

        if (imageError) {
            errors.image = imageError
        }

        if (!artworkForm.title.trim()) {
            errors.title = 'Please enter a title.'
        }

        if (
            !yearOptions.some(
                (option) => option.value === artworkForm.creationYear,
            )
        ) {
            errors.creationYear = 'Please select a creation year.'
        }

        if (
            artworkForm.authors.length === 0 ||
            artworkForm.authors.length > 5 ||
            artworkForm.authors.some((author) => !author.trim())
        ) {
            errors.authors = 'Please provide between 1 and 5 valid authors.'
        }

        return errors
    }

    const validateCollectionForm = () => {
        const errors = {}

        if (!collectionForm.title.trim()) {
            errors.title = 'Please enter a title.'
        }

        if (collectionForm.artworkIds.length === 0) {
            errors.artworkIds = 'Please select at least one artwork.'
        }

        return errors
    }

    const validateForm = () => {
        const errors =
            submissionType === 'artwork'
                ? validateArtworkForm()
                : validateCollectionForm()

        const emailError = validateEmail()

        if (emailError) {
            errors.email = emailError
        }

        setValidationErrors(errors)

        return Object.keys(errors).length === 0
    }

    const handleSubmit = async (submitEvent) => {
        submitEvent.preventDefault()

        if (isSubmitting) return

        if (!validateForm()) {
            shouldFocusError.current = true
            return
        }

        setIsSubmitting(true)
        setSubmissionError('')
        setSubmissionSuccess(false)

        try {
            if (submissionType === 'artwork') {
                await createArtworkSubmission({
                    imageFile,
                    title: artworkForm.title.trim(),
                    description: artworkForm.description.trim() || null,
                    year: Number(artworkForm.creationYear),
                    authors: artworkForm.authors.map((author) => author.trim()),
                    email: email.trim(),
                })
            } else {
                await createCollectionSubmission({
                    title: collectionForm.title.trim(),
                    description: collectionForm.description.trim() || null,
                    email: email.trim(),
                    artworkIds: collectionForm.artworkIds,
                })
            }

            setSubmissionSuccess(true)
        } catch (error) {
            console.error(`${submissionType} submission failed:`, error)

            setSubmissionError(
                'Your submission could not be completed. Please try again.',
            )
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleSubmitAnother = () => {
        setSubmissionSuccess(false)
        setSubmissionError('')
        setValidationErrors({})
        setSubmissionType('artwork')

        setImageFile(null)

        setArtworkForm({
            title: '',
            description: '',
            creationYear: '',
            authors: [''],
        })

        setCollectionForm({
            title: '',
            description: '',
            artworkIds: [],
        })

        setEmail('')
    }

    return (
        <VisitorLayout>
            {!submissionSuccess ? (
                <>
                    <SubmissionsIntroSection />
                    <SubmissionsFormsSection
                        submissionType={submissionType}
                        onSubmissionTypeChange={setSubmissionType}
                        imageFile={imageFile}
                        onImageChange={handleImageChange}
                        artworkForm={artworkForm}
                        onArtworkFormChange={handleArtworkFormChange}
                        yearOptions={yearOptions}
                        collectionForm={collectionForm}
                        onCollectionFormChange={handleCollectionFormChange}
                        email={email}
                        onEmailChange={setEmail}
                        validationErrors={validationErrors}
                        formRef={formRef}
                        onSubmit={handleSubmit}
                        submissionError={submissionError}
                    />
                </>
            ) : (
                <>
                    <SubmissionsConfirmationSection />
                    <SubmissionsNextStepsSection
                        onSubmitAnother={handleSubmitAnother}
                    />
                </>
            )}
        </VisitorLayout>
    )
}

export default SubmissionsPage
