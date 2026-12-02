import { supabase } from '../lib/supabaseClient'

export const createSubmission = async (submissionData) => {
    const {
        title,
        description,
        email,
        artworkIds,
    } = submissionData
    
    const { data: collectionSubmissionId, error: submissionError } = await supabase.rpc(
        'create_collection_submission',
        {
            p_title: title,
            p_description: description,
            p_email: email,
            p_artwork_ids: artworkIds,
        }
    )

    if (submissionData) {
        throw submissionData
    }

    return { collectionSubmissionId }
}
