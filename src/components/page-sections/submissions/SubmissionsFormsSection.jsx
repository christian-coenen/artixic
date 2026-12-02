import SegmentedControl from '../../ui/SegmentedControl'
import ImageUpload from '../../ui/inputs/ImageUpload'
import TextField from '../../ui/inputs/TextField'
import SearchableDropdown from '../../ui/inputs/SearchableDropdown'
import RepeatableField from '../../ui/inputs/RepeatableField'
import Button from '../../ui/Button'
import FormError from '../../ui/feedback/FormError'
import './SubmissionsFormsSection.css'

const SUBMISSION_OPTIONS = [
    { label: 'Artwork', value: 'artwork' },
    { label: 'Collection', value: 'collection' },
]

const SubmissionsFormsSection = ({
    submissionType,
    onSubmissionTypeChange,
    imageFile,
    onImageChange,
    artworkForm,
    onArtworkFormChange,
    yearOptions,
    collectionForm,
    onCollectionFormChange,
    email,
    onEmailChange,
    validationErrors,
    formRef,
    onSubmit,
    submissionError,
}) => {
    const isArtworkSubmission = submissionType === 'artwork'
    const isCollectionSubmission = submissionType === 'collection'

    return (
        <section className="submissions-forms-section">
            <div className="submissions-forms-inner">
                <form
                    ref={formRef}
                    className="submissions-forms-form"
                    onSubmit={onSubmit}
                    noValidate
                >
                    <section className="submissions-forms-subsection">
                        <h2 className="submissions-forms-header">
                            What would you like to submit?
                        </h2>

                        <div className="submissions-forms-control">
                            <SegmentedControl
                                options={SUBMISSION_OPTIONS}
                                value={submissionType}
                                onChange={onSubmissionTypeChange}
                                label="Submission type"
                            />
                        </div>
                    </section>

                    {isArtworkSubmission && (
                        <>
                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Upload artwork
                                </h2>

                                <div className="submissions-forms-control">
                                    <ImageUpload
                                        file={imageFile}
                                        onFileChange={onImageChange}
                                        error={validationErrors.image}
                                        required
                                    />
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Title
                                </h2>

                                <div className="submissions-forms-control">
                                    <TextField
                                        value={artworkForm.title}
                                        onChange={(value) => onArtworkFormChange('title', value)}
                                        maxLength={200}
                                        showCharacterCount
                                        error={validationErrors.title}
                                        size="large"
                                        placeholder="Enter the title of the artwork"
                                        required
                                    />
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Description (optional)
                                </h2>

                                <div className="submissions-forms-control">
                                    <TextField
                                        value={artworkForm.description}
                                        onChange={(value) => onArtworkFormChange('description', value)}
                                        maxLength={2000}
                                        showCharacterCount
                                        size="large"
                                        multiline
                                        rows={8}
                                        placeholder="Enter the description of the artwork"
                                    />
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Creation year
                                </h2>

                                <p className="submissions-forms-body">
                                    Enter the year the artwork was created, not the year it was submitted to ARTIXIC.
                                </p>

                                <div className="submissions-forms-control">
                                    <SearchableDropdown
                                        options={yearOptions}
                                        value={artworkForm.creationYear}
                                        onChange={(value) => onArtworkFormChange('creationYear', value)}
                                        error={validationErrors.creationYear}
                                        placeholder="Select a year"
                                        searchPlaceholder="Search years..."
                                        emptyMessage="No years found"
                                        required
                                    />
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Authors
                                </h2>

                                <p className="submissions-forms-body">
                                    Add up to 5 authors.
                                </p>

                                <div className="submissions-forms-control">
                                    <RepeatableField
                                        FieldComponent={TextField}
                                        values={artworkForm.authors}
                                        onChange={(value) => onArtworkFormChange('authors', value)}
                                        maxFields={5}
                                        minFields={1}
                                        error={validationErrors.authors}
                                        addLabel="Add additional author"
                                        removeLabel="Remove author"
                                        getFieldProps={(index) => ({
                                            required: true,
                                            placeholder: `Author ${index + 1}`,
                                            'aria-label': `Author ${index + 1}`,
                                        })}
                                    />
                                </div>
                            </section>
                        </>
                    )}

                    {isCollectionSubmission && (
                        <>
                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Select artworks
                                </h2>

                                <p className="submissions-forms-body">
                                    Select the published artworks you want to include in your collection.
                                </p>

                                <div className="submissions-forms-control">
                                    {/* Artwork selection component will be implemented here. */}
                                    {validationErrors.artworkIds && (
                                        <FormError>
                                            {validationErrors.artworkIds}
                                        </FormError>
                                    )}
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Title
                                </h2>

                                <div className="submissions-forms-control">
                                    <TextField
                                        value={collectionForm.title}
                                        onChange={(value) => onCollectionFormChange('title', value)}
                                        maxLength={200}
                                        showCharacterCount
                                        error={validationErrors.title}
                                        size="large"
                                        placeholder="Enter the title of the collection"
                                        required
                                    />
                                </div>
                            </section>

                            <section className="submissions-forms-subsection">
                                <h2 className="submissions-forms-header">
                                    Description (optional)
                                </h2>

                                <div className="submissions-forms-control">
                                    <TextField
                                        value={collectionForm.description}
                                        onChange={(value) => onCollectionFormChange('description', value)}
                                        maxLength={2000}
                                        showCharacterCount
                                        size="large"
                                        multiline
                                        rows={8}
                                        placeholder="Enter the description of the collection"
                                    />
                                </div>
                            </section>
                        </>
                    )}

                    <section className="submissions-forms-subsection">
                        <h2 className="submissions-forms-header">
                            Email
                        </h2>

                        <p className="submissions-forms-body">
                            Provide your email address so that we can contact you about your submission.
                        </p>

                        <div className="submissions-forms-control">
                            <TextField
                                type="email"
                                value={email}
                                onChange={onEmailChange}
                                error={validationErrors.email}
                                size="large"
                                placeholder="Enter your email address"
                                required
                                maxLength={254}
                                autoComplete="email"
                            />
                        </div>
                    </section>

                    <div className="submissions-forms-submit">
                        <Button
                            type="submit"
                            variant="filled"
                        >
                            {isArtworkSubmission
                                ? 'Submit artwork'
                                : 'Submit collection'}
                        </Button>

                        {submissionError && (
                            <div className="submissions-forms-submit-error">
                                <FormError>
                                    {submissionError}
                                </FormError>
                            </div>
                        )}
                    </div>
                </form>
            </div>
        </section>
    )
}

export default SubmissionsFormsSection
